import "server-only";
import { createHmac } from "node:crypto";

const AD_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "campaign_id",
  "adset_id",
  "ad_id",
  "placement",
  "fbclid",
] as const;

export type IMSLead = {
  name?: string;
  email?: string;
  phone?: string;
  course?: string;
  message?: string;
  formName?: string;
  pageUrl?: string;
  ad?: Record<string, unknown>;
};

const clean = (value: unknown, max: number): string | undefined =>
  String(value ?? "").trim().slice(0, max) || undefined;

/**
 * Forwards a validated lead to the IMS CRM webhook signed with HMAC-SHA256.
 * Uses the Website webhook for `/api/leads` and the Landing Page webhook for `/api/lead-notify`.
 */
export async function sendToIMS(
  lead: IMSLead,
  options: { isLandingPage?: boolean } = {},
) {
  const isLP = Boolean(options.isLandingPage);
  const url = (isLP ? process.env.IMS_LP_WEBHOOK_URL : process.env.IMS_WEBHOOK_URL)?.trim();
  const secret = (isLP ? process.env.IMS_LP_WEBHOOK_SECRET : process.env.IMS_WEBHOOK_SECRET)?.trim();

  if (!url || !secret) {
    throw new Error(isLP ? "IMS LP settings are missing" : "IMS settings are missing");
  }

  const basePayload = {
    name: clean(lead.name, 255),
    email: clean(lead.email, 255),
    phone: clean(lead.phone, 50),
    course_interest: clean(lead.course, 255),
    message: clean(
      [lead.formName, lead.message, lead.pageUrl].filter(Boolean).join(" | "),
      2000,
    ),
  };

  const payload = isLP
    ? {
        ...basePayload,
        page_url: clean(lead.pageUrl, 2000),
        ...Object.fromEntries(
          AD_KEYS.map((key) => [key, clean(lead.ad?.[key], 255)]),
        ),
      }
    : {
        ...basePayload,
        source: "website" as const,
      };

  const body = JSON.stringify(payload);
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

export type MindlyftCRMLead = {
  name?: string;
  phone?: string;
  email?: string;
  course?: string;
  city?: string;
  qualification?: string;
  passingYear?: string;
  category?: string;
  collegeName?: string;
  message?: string;
  pageUrl?: string;
};

/**
 * Forwards a validated lead to the MindLyft AI Edu Institute CRM API (`crm.mindlyftai.com`).
 * Leaves all existing IMS / email / DB flows untouched.
 */
export async function sendToMindlyftCRM(lead: MindlyftCRMLead) {
  const url = process.env.MINDLYFT_CRM_URL?.trim();
  const apiKey = process.env.MINDLYFT_CRM_API_KEY?.trim();
  if (!url || !apiKey) {
    throw new Error("MindLyft CRM settings are missing");
  }

  const digits = String(lead.phone ?? "").replace(/\D/g, "");
  const phone10 = digits.length >= 10 ? digits.slice(-10) : "";
  if (!phone10) {
    return { skipped: true, reason: "Missing 10-digit phone" };
  }

  const body = JSON.stringify({
    name: clean(lead.name, 255),
    phone: phone10,
    email: clean(lead.email, 255),
    course: clean(lead.course, 255),
    city: clean(lead.city, 120),
    qualification: clean(lead.qualification, 120),
    passingYear: clean(lead.passingYear, 20),
    category: clean(lead.category, 120),
    collegeName: clean(lead.collegeName, 200),
    message: clean(lead.message, 2000),
    pageUrl: clean(lead.pageUrl, 500),
  });

  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body,
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    throw new Error(`MindLyft CRM returned ${res.status}: ${await res.text()}`);
  }

  return res.json().catch(() => ({ ok: true }));
}
