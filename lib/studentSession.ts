import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { exec, queryOne } from "@/lib/db";

export type StudentUser = {
  id: string;
  name: string;
};

const STUDENT_SESSION_COOKIE = "mindlyft_student_session";
const SESSION_DAYS = 7;
const COOKIE_BASE = {
  path: "/",
  httpOnly: true,
  sameSite: "lax" as const,
};

async function isHttpsRequest(): Promise<boolean> {
  const h = await headers();
  const proto = h.get("x-forwarded-proto");
  if (proto) return proto.split(",")[0].trim() === "https";
  return Boolean(process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://"));
}

const sha256 = (value: string) =>
  createHash("sha256").update(value).digest("hex");

export async function createStudentSession(
  studentId: string,
  ip: string,
  userAgent: string
) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86_400_000);

  await exec(
    `INSERT INTO student_sessions
       (id, student_id, expires_at, created_at, ip, user_agent)
     VALUES (?, ?, ?, UTC_TIMESTAMP(), ?, ?)`,
    [sha256(token), studentId, expiresAt, ip.slice(0, 64), userAgent.slice(0, 255)]
  );
  const secure = await isHttpsRequest();
  (await cookies()).set(STUDENT_SESSION_COOKIE, token, {
    ...COOKIE_BASE,
    secure,
    expires: expiresAt,
  });
}

export async function destroyStudentSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(STUDENT_SESSION_COOKIE)?.value;
  if (token && token.length <= 100) {
    await exec("DELETE FROM student_sessions WHERE id = ?", [sha256(token)]);
  }
  const secure = await isHttpsRequest();
  cookieStore.set(STUDENT_SESSION_COOKIE, "", {
    ...COOKIE_BASE,
    secure,
    maxAge: 0,
  });
}

export const getCurrentStudent = cache(async (): Promise<StudentUser | null> => {
  const token = (await cookies()).get(STUDENT_SESSION_COOKIE)?.value;
  if (!token || token.length > 100) return null;

  const row = await queryOne<{ id: string; full_name: string }>(
    `SELECT u.id, u.full_name
       FROM student_sessions s
       JOIN student_users u ON u.id = s.student_id
      WHERE s.id = ? AND s.expires_at > UTC_TIMESTAMP()
      LIMIT 1`,
    [sha256(token)]
  );
  return row ? { id: row.id, name: row.full_name } : null;
});
