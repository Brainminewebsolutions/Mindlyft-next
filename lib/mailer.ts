import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

const DEFAULT_TO = "info@mindlyftai.com";
const DEFAULT_CC = ["info@mindlyftai.com", "sohel.s@brainminetech.com"];

declare global {
  var __mindlyftMailer: Transporter | undefined;
}

function parseAddressList(value: string | undefined, fallback: string[]): string[] {
  if (!value) return fallback;
  const items = value
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  return items.length > 0 ? items : fallback;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getTransporter(): Transporter | null {
  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!host || !user || !pass) {
    return null;
  }

  if (!globalThis.__mindlyftMailer) {
    const port = Number(process.env.SMTP_PORT) || 587;
    const secure =
      process.env.SMTP_SECURE === "true" ||
      (process.env.SMTP_SECURE !== "false" && port === 465);

    globalThis.__mindlyftMailer = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });
  }

  return globalThis.__mindlyftMailer;
}

export interface LeadEmailPayload {
  id: string;
  formName: string;
  name: string;
  email?: string;
  phone?: string;
  message?: string;
  pageTitle?: string;
  pageUrl?: string;
}

export async function sendLeadNotificationEmail(
  lead: LeadEmailPayload
): Promise<{ sent: boolean; skipped?: boolean; error?: string }> {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn(
      "[mailer] SMTP_HOST / SMTP_USER / SMTP_PASS not configured. Lead saved in CRM, email skipped."
    );
    return { sent: false, skipped: true };
  }

  const to = process.env.LEAD_TO_EMAIL?.trim() || DEFAULT_TO;
  const cc = parseAddressList(process.env.LEAD_CC_EMAILS, DEFAULT_CC);
  const from =
    process.env.SMTP_FROM?.trim() ||
    `"MindLyft AI Website" <${process.env.SMTP_USER?.trim() || DEFAULT_TO}>`;

  const subject = `[MindLyft AI Lead] ${lead.formName} - ${lead.name}`;
  const rows: Array<[string, string]> = [
    ["Form", lead.formName],
    ["Name", lead.name],
    ["Email", lead.email || "-"],
    ["Phone", lead.phone || "-"],
    ["Message", lead.message || "-"],
    ["Page", lead.pageTitle || "-"],
    ["Page URL", lead.pageUrl || "-"],
    ["Lead ID", lead.id],
  ];

  const textBody = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const htmlRows = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600;color:#312D63;background:#f8f7fb;width:140px;">${escapeHtml(k)}</td><td style="padding:8px 12px;border:1px solid #e2e8f0;color:#0f172a;">${escapeHtml(v).replace(/\n/g, "<br/>")}</td></tr>`
    )
    .join("");

  const htmlBody = `
    <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#0f172a;">
      <h2 style="color:#312D63;margin-bottom:12px;">New Website Enquiry (${escapeHtml(lead.formName)})</h2>
      <p style="font-size:14px;color:#475569;margin-bottom:16px;">
        This enquiry has been saved to the MindLyft AI CRM Admin (/admin/leads).
      </p>
      <table style="border-collapse:collapse;width:100%;font-size:14px;">
        ${htmlRows}
      </table>
    </div>
  `;

  try {
    await transporter.sendMail({
      from,
      to,
      cc,
      ...(lead.email ? { replyTo: lead.email } : {}),
      subject,
      text: textBody,
      html: htmlBody,
    });
    return { sent: true };
  } catch (error) {
    console.error("[mailer] Failed to send lead notification email:", error);
    return {
      sent: false,
      error: error instanceof Error ? error.message : "Unknown mail error",
    };
  }
}
