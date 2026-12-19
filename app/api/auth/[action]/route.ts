import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { count, describeDbError, exec, queryOne } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";
import { sendLeadNotificationEmail } from "@/lib/mailer";
import {
  createStudentSession,
  destroyStudentSession,
} from "@/lib/studentSession";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+()\d\s.-]{7,40}$/;
const MAX_BODY_BYTES = 16_000;
const MAX_LOGIN_FAILS_PER_EMAIL = 5;
const MAX_LOGIN_FAILS_PER_IP = 20;
const MAX_REGISTRATIONS_PER_IP = 8;

const DUMMY_PASSWORD_HASH =
  "scrypt$16384$8$1$AAAAAAAAAAAAAAAAAAAAAA==$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getClientIp(request: Request): string {
  const forwardedIp = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return (request.headers.get("x-real-ip") ?? forwardedIp ?? "unknown").slice(0, 64);
}

function databaseError(error: unknown, action: string) {
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? error.code
      : undefined;
  console.error(`[api/auth/${action}] Student authentication request failed.`, error);

  if (code === "ER_NO_SUCH_TABLE") {
    return NextResponse.json(
      {
        error:
          "Student account tables are not installed. Run database/mindlyft_student_auth.sql against the configured database.",
      },
      { status: 503 }
    );
  }

  if (code === "ECONNREFUSED" && process.env.NODE_ENV !== "production") {
    return NextResponse.json(
      {
        error:
          "Cannot reach the local database. Start MySQL/MariaDB and verify DB_HOST and DB_PORT in .env.local.",
      },
      { status: 503 }
    );
  }

  const message = ["ECONNREFUSED", "ENOTFOUND", "ETIMEDOUT", "EHOSTUNREACH", "ER_ACCESS_DENIED_ERROR", "ER_BAD_DB_ERROR"].includes(
    typeof code === "string" ? code : ""
  )
    ? describeDbError(error)
    : "We couldn't access student accounts. Please try again shortly.";
  return NextResponse.json({ error: message }, { status: 503 });
}

async function readJson(request: Request): Promise<
  | { body: Record<string, unknown> }
  | { response: NextResponse }
> {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return {
      response: NextResponse.json({ error: "Request is too large." }, { status: 413 }),
    };
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return {
      response: NextResponse.json({ error: "Invalid request data." }, { status: 400 }),
    };
  }
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return {
      response: NextResponse.json({ error: "Request is too large." }, { status: 413 }),
    };
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return {
      response: NextResponse.json({ error: "Invalid request data." }, { status: 400 }),
    };
  }
  if (!isRecord(body)) {
    return {
      response: NextResponse.json({ error: "Invalid request data." }, { status: 400 }),
    };
  }
  return { body };
}

async function registerStudent(body: Record<string, unknown>, request: Request) {
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const phone = body.phone === undefined ? "" : body.phone;
  const courseInterest =
    body.courseInterest === undefined ? "" : body.courseInterest;

  if (!name || name.length > 150) {
    return NextResponse.json({ error: "Enter your name (up to 150 characters)." }, { status: 400 });
  }
  if (email.length > 190 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (password.length < 8 || password.length > 128) {
    return NextResponse.json(
      { error: "Use a password between 8 and 128 characters." },
      { status: 400 }
    );
  }
  if (
    typeof phone !== "string" ||
    phone.length > 40 ||
    (phone.trim() &&
      (!PHONE_PATTERN.test(phone.trim()) || phone.trim().replace(/\D/g, "").length < 7))
  ) {
    return NextResponse.json({ error: "Enter a valid phone number." }, { status: 400 });
  }
  if (typeof courseInterest !== "string" || courseInterest.length > 100) {
    return NextResponse.json({ error: "Choose a valid course interest." }, { status: 400 });
  }

  const ip = getClientIp(request);
  const studentId = randomUUID();
  const userAgent = request.headers.get("user-agent") ?? "";
  try {
    if (ip !== "unknown") {
      const recentRegistrations = await count(
        `SELECT COUNT(*) AS n
           FROM student_users
          WHERE registered_ip = ?
            AND created_at >= DATE_SUB(UTC_TIMESTAMP(), INTERVAL 1 HOUR)`,
        [ip]
      );
      if (recentRegistrations >= MAX_REGISTRATIONS_PER_IP) {
        return NextResponse.json(
          { error: "Too many accounts were created from this connection. Please try again later." },
          { status: 429 }
        );
      }
    }

    await exec(
      `INSERT INTO student_users
         (id, full_name, email, phone, course_interest, password_hash, registered_ip, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP())`,
      [
        studentId,
        name,
        email,
        phone.trim() || null,
        courseInterest.trim() || null,
        await hashPassword(password),
        ip,
      ]
    );

    // Record new student signup in CRM leads & send email notification
    const leadId = randomUUID();
    const interestNote = courseInterest.trim()
      ? `Course interest: ${courseInterest.trim()}`
      : "New student account registration";
    await exec(
      `INSERT INTO leads (id, created_at, form_name, name, email, phone, message, page_title, page_url, referrer, device, ip)
       VALUES (?, UTC_TIMESTAMP(), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        leadId,
        "Student Sign Up",
        name,
        email,
        phone.trim(),
        interestNote,
        "Create Student Account | MindLyft AI",
        request.headers.get("referer")?.slice(0, 500) ?? "",
        "",
        userAgent.slice(0, 255),
        ip,
      ]
    );

    await createStudentSession(studentId, ip, userAgent);

    await sendLeadNotificationEmail({
      id: leadId,
      formName: "Student Sign Up",
      name,
      email,
      phone: phone.trim(),
      message: interestNote,
      pageTitle: "Create Student Account | MindLyft AI",
      pageUrl: request.headers.get("referer") ?? "",
    });
  } catch (error) {
    const code =
      typeof error === "object" && error !== null && "code" in error
        ? error.code
        : undefined;
    if (code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { error: "An account with this email already exists. Sign in instead." },
        { status: 409 }
      );
    }
    return databaseError(error, "register");
  }

  return NextResponse.json({ ok: true, role: "STUDENT", name }, { status: 201 });
}

async function loginStudent(body: Record<string, unknown>, request: Request) {
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (email.length > 190 || !EMAIL_PATTERN.test(email) || !password || password.length > 128) {
    return NextResponse.json({ error: "Enter a valid email address and password." }, { status: 400 });
  }

  const ip = getClientIp(request);
  try {
    const [emailFailures, ipFailures] = await Promise.all([
      count(
        `SELECT COUNT(*) AS n
           FROM student_login_attempts
          WHERE email = ? AND succeeded = 0
            AND created_at >= DATE_SUB(UTC_TIMESTAMP(), INTERVAL 15 MINUTE)`,
        [email]
      ),
      ip === "unknown"
        ? Promise.resolve(0)
        : count(
            `SELECT COUNT(*) AS n
               FROM student_login_attempts
              WHERE ip = ? AND succeeded = 0
                AND created_at >= DATE_SUB(UTC_TIMESTAMP(), INTERVAL 15 MINUTE)`,
            [ip]
          ),
    ]);
    if (
      emailFailures >= MAX_LOGIN_FAILS_PER_EMAIL ||
      ipFailures >= MAX_LOGIN_FAILS_PER_IP
    ) {
      return NextResponse.json(
        { error: "Too many failed sign-in attempts. Try again in 15 minutes." },
        { status: 429 }
      );
    }

    const student = await queryOne<{
      id: string;
      full_name: string;
      password_hash: string;
    }>(
      "SELECT id, full_name, password_hash FROM student_users WHERE email = ? LIMIT 1",
      [email]
    );
    const passwordMatches = await verifyPassword(
      password,
      student?.password_hash ?? DUMMY_PASSWORD_HASH
    );
    const succeeded = Boolean(student) && passwordMatches;

    await exec(
      `INSERT INTO student_login_attempts (email, ip, succeeded, created_at)
       VALUES (?, ?, ?, UTC_TIMESTAMP())`,
      [email, ip, succeeded ? 1 : 0]
    );
    if (!succeeded || !student) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    await exec("UPDATE student_users SET last_login_at = UTC_TIMESTAMP() WHERE id = ?", [
      student.id,
    ]);
    await createStudentSession(
      student.id,
      ip,
      request.headers.get("user-agent") ?? ""
    );
    return NextResponse.json({ role: "STUDENT", name: student.full_name });
  } catch (error) {
    return databaseError(error, "login");
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ action: string }> }
) {
  const { action } = await params;
  if (action === "logout") {
    try {
      await destroyStudentSession();
      return NextResponse.json({ ok: true });
    } catch (error) {
      return databaseError(error, "logout");
    }
  }

  if (action !== "register" && action !== "login") {
    return NextResponse.json({ error: "Authentication action not found." }, { status: 404 });
  }

  const parsed = await readJson(request);
  if ("response" in parsed) return parsed.response;

  return action === "register"
    ? registerStudent(parsed.body, request)
    : loginStudent(parsed.body, request);
}
