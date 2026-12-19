import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { count, exec } from "@/lib/db";
import { sendLeadNotificationEmail } from "@/lib/mailer";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+()\d\s.-]{7,40}$/;
const MAX_BODY_BYTES = 16_000;
const MAX_SUBMISSIONS_PER_IP = 8;

function text(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function safeWebUrl(value: string): string {
  if (!value || value.length > 500) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : "";
  } catch {
    return "";
  }
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Enquiry is too large." }, { status: 413 });
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json({ error: "Invalid enquiry data." }, { status: 400 });
  }
  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Enquiry is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid enquiry data." }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid enquiry data." }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  if (text(data.website, 200)) return NextResponse.json({ ok: true });

  const name = text(data.name, 150);
  const email = text(data.email, 190).toLowerCase();
  const phone = text(data.phone, 40);
  const message = text(data.message, 2000);
  const formName = text(data.formName, 100) || "Website enquiry";
  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (email && !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (phone && (!PHONE_PATTERN.test(phone) || phone.replace(/\D/g, "").length < 7)) {
    return NextResponse.json({ error: "Enter a valid phone number." }, { status: 400 });
  }
  if (!email && !phone) {
    return NextResponse.json({ error: "Add an email address or phone number so we can contact you." }, { status: 400 });
  }

  const requestHeaders = await headers();
  const ip = (requestHeaders.get("x-real-ip") ?? requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown").slice(0, 64);
  const leadId = randomUUID();
  const pageTitle = text(data.pageTitle, 200);
  const pageUrl = safeWebUrl(text(data.pageUrl, 500));
  const referrer = safeWebUrl(text(data.referrer, 500));

  try {
    if (ip !== "unknown") {
      const recent = await count(
        "SELECT COUNT(*) AS n FROM leads WHERE ip = ? AND created_at >= DATE_SUB(UTC_TIMESTAMP(), INTERVAL 10 MINUTE)",
        [ip],
      );
      if (recent >= MAX_SUBMISSIONS_PER_IP) {
        return NextResponse.json({ error: "Too many enquiries from this connection. Please try again later." }, { status: 429 });
      }
    }
    await exec(
      `INSERT INTO leads (id, created_at, form_name, name, email, phone, message, page_title, page_url, referrer, device, ip)
       VALUES (?, UTC_TIMESTAMP(), ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        leadId,
        formName,
        name,
        email,
        phone,
        message,
        pageTitle,
        pageUrl,
        referrer,
        (requestHeaders.get("user-agent") ?? "").slice(0, 255),
        ip,
      ],
    );
  } catch (error) {
    console.error("[api/leads] Failed to save website enquiry.", error);
    return NextResponse.json({ error: "We couldn't save your enquiry. Please try again shortly." }, { status: 503 });
  }

  await sendLeadNotificationEmail({
    id: leadId,
    formName,
    name,
    email,
    phone,
    message,
    pageTitle,
    pageUrl,
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
