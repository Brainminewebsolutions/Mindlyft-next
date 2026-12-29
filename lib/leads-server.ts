import "server-only";
import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { count, exec } from "@/lib/db";
import { sendToIMS, sendToMindlyftCRM } from "@/lib/crm-webhook";
import { sendLeadNotificationEmail } from "@/lib/mailer";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+()\d\s.-]{7,40}$/;
const MAX_BODY_BYTES = 16_000;
const MAX_SUBMISSIONS_PER_IP = 8;

function text(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function safeWebUrl(value: string, maxLength = 500): string {
  if (!value || value.length > maxLength) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : "";
  } catch {
    return "";
  }
}

function buildLandingMessage(data: Record<string, unknown>): string {
  const parts: string[] = [];
  const course = text(data.course_name, 150) || text(data.course_slug, 100);
  const profile = text(data.background, 120) || text(data.profile, 120);
  const intent = text(data.intent, 120) || text(data.source, 120);
  const utmSource = text(data.utm_source, 80);
  const utmCampaign = text(data.utm_campaign, 120);

  if (course) parts.push(`Course: ${course}`);
  if (profile && profile.toLowerCase() !== "not specified") parts.push(`Profile: ${profile}`);
  if (intent) parts.push(`Source: ${intent}`);
  if (utmSource && utmSource !== "direct") parts.push(`UTM Source: ${utmSource}`);
  if (utmCampaign) parts.push(`Campaign: ${utmCampaign}`);
  return parts.join(" | ").slice(0, 2000);
}

/**
 * Validates, rate-limits, persists, and emails an incoming website or landing-page lead.
 */
export async function handleLeadSubmission(
  request: Request,
  options: { isLegacyNotify?: boolean } = {},
): Promise<NextResponse> {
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
  const rawEmail = text(data.email, 190).toLowerCase();
  const email = rawEmail === "not provided" ? "" : rawEmail;
  const phone = text(data.phone_full, 40) || text(data.phone, 40);
  const message = text(data.message, 2000) || (options.isLegacyNotify ? buildLandingMessage(data) : "");
  const formName =
    text(data.formName, 100) ||
    text(data.course_name, 100) ||
    text(data.source, 100) ||
    "Website enquiry";

  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (email && !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (phone && (!PHONE_PATTERN.test(phone) || phone.replace(/\D/g, "").length < 7)) {
    return NextResponse.json({ error: "Enter a valid phone number." }, { status: 400 });
  }
  if (!email && !phone) {
    return NextResponse.json(
      { error: "Add an email address or phone number so we can contact you." },
      { status: 400 },
    );
  }

  const requestHeaders = await headers();
  const ip = (
    requestHeaders.get("x-real-ip") ??
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  ).slice(0, 64);
  const leadId = randomUUID();
  const pageTitle = text(data.pageTitle, 200) || text(data.course_name, 200);
  const fullPageUrl = safeWebUrl(text(data.pageUrl, 2000) || text(data.landingPage, 2000), 2000);
  const pageUrl = fullPageUrl.slice(0, 500);
  const referrer = safeWebUrl(text(data.referrer, 500));

  try {
    if (ip !== "unknown") {
      const recent = await count(
        "SELECT COUNT(*) AS n FROM leads WHERE ip = ? AND created_at >= DATE_SUB(UTC_TIMESTAMP(), INTERVAL 10 MINUTE)",
        [ip],
      );
      if (recent >= MAX_SUBMISSIONS_PER_IP) {
        return NextResponse.json(
          { error: "Too many enquiries from this connection. Please try again later." },
          { status: 429 },
        );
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
    console.error("[leads] Failed to save website enquiry.", error);
    return NextResponse.json(
      { error: "We couldn't save your enquiry. Please try again shortly." },
      { status: 503 },
    );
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

  try {
    const imsResult = await sendToIMS(
      {
        name,
        email,
        phone,
        course: text(data.course_name, 255) || text(data.course_slug, 255),
        message,
        formName,
        pageUrl: fullPageUrl || pageUrl,
        ad: {
          utm_source: data.utm_source === "direct" ? undefined : data.utm_source,
          utm_medium: data.utm_medium === "none" ? undefined : data.utm_medium,
          utm_campaign: data.utm_campaign,
          utm_term: data.utm_term,
          utm_content: data.utm_content,
          campaign_id: data.campaign_id,
          adset_id: data.adset_id,
          ad_id: data.ad_id,
          placement: data.placement,
          fbclid: data.fbclid,
        },
      },
      { isLandingPage: Boolean(options.isLegacyNotify) },
    );
    console.info("[leads] IMS stored lead:", {
      target: options.isLegacyNotify ? "landing-page" : "website",
      stored: imsResult.stored,
      deduped: imsResult.deduped ?? false,
      lead_id: imsResult.lead_id,
    });
  } catch (error) {
    console.error(
      "[leads] IMS webhook failed:",
      error instanceof Error ? error.message : String(error),
    );
  }

  try {
    const crmResult = await sendToMindlyftCRM({
      name,
      phone,
      email,
      course: text(data.course_name, 255) || text(data.course_slug, 255) || formName,
      city: text(data.city, 120),
      qualification: text(data.qualification, 120),
      passingYear: text(data.passingYear, 20),
      category: text(data.category, 120),
      collegeName: text(data.collegeName, 200),
      message: [formName, message].filter(Boolean).join(" | "),
      pageUrl: pageUrl || fullPageUrl,
    });
    console.info("[leads] MindLyft CRM response:", crmResult);
  } catch (error) {
    console.error(
      "[leads] MindLyft CRM failed:",
      error instanceof Error ? error.message : String(error),
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
