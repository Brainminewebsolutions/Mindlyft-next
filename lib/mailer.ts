import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import nodemailer, { type Transporter } from "nodemailer";

const DEFAULT_TO = "education@mindlyftai.com";
const DEFAULT_CC = [
  "sairaj.m@brainminetech.com",
  "pushkaraj.a@brainminetech.com",
  "suraj.pol@brainminetech.com",
  "gourang.d@brainminetech.in",
  "veerbhadra.l@brainminetech.in",
];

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

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000").replace(/\/+$/, "");
  const logoPath = path.join(process.cwd(), "public", "images", "logo-header.png");
  const hasLogoFile = existsSync(logoPath);

  const subject = `[MindLyft AI Lead] ${lead.formName} - ${lead.name}`;
  const submittedAt = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const rows: Array<[string, string]> = [
    ["Form Source", lead.formName],
    ["Full Name", lead.name],
    ["Email Address", lead.email || "-"],
    ["Phone Number", lead.phone || "-"],
    ["Message / Details", lead.message || "-"],
    ["Page Title", lead.pageTitle || "-"],
    ["Page URL", lead.pageUrl || "-"],
    ["Submitted (IST)", submittedAt],
    ["CRM Lead ID", lead.id],
  ];

  const textBody = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  const renderFieldValue = (label: string, val: string) => {
    const safe = escapeHtml(val).replace(/\n/g, "<br/>");
    if (label === "Email Address" && val !== "-") {
      return `<a href="mailto:${escapeHtml(val)}" style="color:#534C9F;text-decoration:none;font-weight:600;">${safe}</a>`;
    }
    if (label === "Phone Number" && val !== "-") {
      return `<a href="tel:${escapeHtml(val.replace(/[^0-9+]/g, ""))}" style="color:#534C9F;text-decoration:none;font-weight:600;">${safe}</a>`;
    }
    if (label === "Page URL" && val !== "-") {
      return `<a href="${escapeHtml(val)}" style="color:#534C9F;text-decoration:underline;word-break:break-all;">${safe}</a>`;
    }
    return safe;
  };

  const htmlRows = rows
    .map(
      ([k, v], idx) => `
        <tr>
          <td style="padding:12px 16px;border-bottom:1px solid #E7E4F6;background:${idx % 2 === 0 ? "#F8F7FB" : "#FFFFFF"};font-size:13px;font-weight:700;color:#312D63;width:160px;vertical-align:top;">
            ${escapeHtml(k)}
          </td>
          <td style="padding:12px 16px;border-bottom:1px solid #E7E4F6;background:#FFFFFF;font-size:14px;line-height:1.55;color:#1E293B;vertical-align:top;">
            ${renderFieldValue(k, v)}
          </td>
        </tr>`
    )
    .join("");

  const logoBlock = hasLogoFile
    ? `<img src="cid:mindlyft-logo" alt="MindLyft AI" width="168" style="display:block;height:auto;max-width:168px;border:0;" />`
    : `<span style="font-size:22px;font-weight:800;color:#312D63;letter-spacing:-0.02em;">MindLyft AI</span>`;

  const htmlBody = `
<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background-color:#F8F7FB;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0F172A;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#F8F7FB;padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background-color:#FFFFFF;border-radius:20px;overflow:hidden;border:1px solid #E7E4F6;box-shadow:0 12px 32px rgba(49,45,99,0.08);">
            <!-- Top White Logo Strip -->
            <tr>
              <td style="padding:20px 28px;background-color:#FFFFFF;border-bottom:1px solid #E7E4F6;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td align="left" style="vertical-align:middle;">
                      ${logoBlock}
                    </td>
                    <td align="right" style="vertical-align:middle;">
                      <span style="display:inline-block;padding:6px 12px;border-radius:999px;background-color:#E7E4F6;color:#312D63;font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">
                        CRM Lead Alert
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Cosmic Purple Hero Banner -->
            <tr>
              <td style="padding:26px 28px;background:linear-gradient(135deg,#121033 0%,#312D63 55%,#534C9F 100%);background-color:#312D63;color:#FFFFFF;">
                <p style="margin:0 0 6px 0;font-size:11.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:#C7D2FE;">
                  ${escapeHtml(lead.formName)}
                </p>
                <h1 style="margin:0;font-size:24px;line-height:1.25;font-weight:800;color:#FFFFFF;">
                  New Enquiry from ${escapeHtml(lead.name)}
                </h1>
                <p style="margin:8px 0 0 0;font-size:14px;line-height:1.5;color:#E7E4F6;">
                  Saved automatically in your MindLyft AI CRM Admin (/admin/leads).
                </p>
              </td>
            </tr>

            <!-- Structured Details Table -->
            <tr>
              <td style="padding:24px 28px 12px 28px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #E7E4F6;border-radius:14px;overflow:hidden;border-collapse:separate;">
                  ${htmlRows}
                </table>
              </td>
            </tr>

            <!-- Quick Action Buttons -->
            <tr>
              <td style="padding:14px 28px 28px 28px;">
                <table role="presentation" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="padding-right:10px;">
                      <a href="${escapeHtml(siteUrl)}/admin/leads/${escapeHtml(lead.id)}" style="display:inline-block;padding:11px 18px;border-radius:10px;background-color:#534C9F;color:#FFFFFF;font-size:13.5px;font-weight:700;text-decoration:none;">
                        View in CRM Admin &rarr;
                      </a>
                    </td>
                    ${
                      lead.email
                        ? `<td style="padding-right:10px;">
                            <a href="mailto:${escapeHtml(lead.email)}" style="display:inline-block;padding:11px 18px;border-radius:10px;border:1px solid #534C9F;background-color:#F8F7FB;color:#312D63;font-size:13.5px;font-weight:700;text-decoration:none;">
                              Reply via Email
                            </a>
                          </td>`
                        : ""
                    }
                    ${
                      lead.phone
                        ? `<td>
                            <a href="tel:${escapeHtml(lead.phone.replace(/[^0-9+]/g, ""))}" style="display:inline-block;padding:11px 18px;border-radius:10px;border:1px solid #CBD5E1;background-color:#FFFFFF;color:#312D63;font-size:13.5px;font-weight:700;text-decoration:none;">
                              Call Lead
                            </a>
                          </td>`
                        : ""
                    }
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Brand Footer -->
            <tr>
              <td style="padding:18px 28px;background-color:#121033;color:#E7E4F6;font-size:12px;line-height:1.6;">
                <strong style="color:#FFFFFF;">MindLyft AI</strong> &middot; 2nd Floor, ABC Tiara, Opposite Akurdi Railway Station Road, Pune 411035<br/>
                Phone: +91 99608 20303 &middot; Email: info@mindlyftai.com
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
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
      ...(hasLogoFile
        ? {
            attachments: [
              {
                filename: "mindlyft-logo.png",
                path: logoPath,
                cid: "mindlyft-logo",
              },
            ],
          }
        : {}),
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
