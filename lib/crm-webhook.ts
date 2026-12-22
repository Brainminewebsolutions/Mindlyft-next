import "server-only";
import { createHmac } from "node:crypto";

export type IMSLead = {
  name?: string;
  email?: string;
  phone?: string;
  course?: string;
  message?: string;
  formName?: string;
  pageUrl?: string;
};

const clean = (value: unknown, max: number): string | undefined =>
  String(value ?? "").trim().slice(0, max) || undefined;

/**
 * Forwards a validated lead to the IMS CRM webhook signed with HMAC-SHA256.
 */
export async function sendToIMS(lead: IMSLead) {
  const url = process.env.IMS_WEBHOOK_URL?.trim();
  const secret = process.env.IMS_WEBHOOK_SECRET?.trim();
  if (!url || !secret) throw new Error("IMS settings are missing");

  const body = JSON.stringify({
    name: clean(lead.name, 255),
    email: clean(lead.email, 255),
    phone: clean(lead.phone, 50),
    course_interest: clean(lead.course, 255),
    message: clean(
      [lead.formName, lead.message, lead.pageUrl].filter(Boolean).join(" | "),
      2000,
    ),
    source: "website",
  });

  const signature = createHmac("sha256", secret).update(body, "utf8").digest("hex");

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-RH-Signature": signature,
    },
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    throw new Error(`IMS returned ${res.status}: ${await res.text()}`);
  }

  const result = (await res.json()) as {
    ok?: boolean;
    stored?: boolean;
    deduped?: boolean;
    lead_id?: string;
  };
  if (!result.stored) throw new Error("IMS did not store the lead");
  return result;
}
