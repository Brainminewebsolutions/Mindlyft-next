import "server-only";

// Cloudflare Turnstile checks public enquiries and the admin login.
//   TURNSTILE_SITE_KEY    public key shown in the widget (read at request time)
//   TURNSTILE_SECRET_KEY  private key used here to verify the token. Server only.
//
// - Neither set: the check is off (handy for local development).
// - Either one set: the check is ON and fails closed, so a half-configured
//   production site can never silently skip it.

export const turnstileSiteKey = () => process.env.TURNSTILE_SITE_KEY || "";
export const turnstileEnabled = () => Boolean(process.env.TURNSTILE_SITE_KEY || process.env.TURNSTILE_SECRET_KEY);

export async function verifyTurnstile(token: string, ip: string): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!turnstileEnabled()) return { ok: true };

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !process.env.TURNSTILE_SITE_KEY) {
    console.error("[turnstile] TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY must both be set.");
    return { ok: false, error: "The security check is not configured correctly. Contact the site owner." };
  }
  if (!token || token.length > 2048) return { ok: false, error: "Please complete the security check." };

  try {
    const body = new URLSearchParams({ secret, response: token });
    if (ip && ip !== "unknown") body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (data.success) return { ok: true };
    console.warn("[turnstile] rejected:", data["error-codes"]?.join(", "));
    return { ok: false, error: "Security check failed. Please try again." };
  } catch (err) {
    console.error("[turnstile] verification request failed", err);
    return { ok: false, error: "Could not verify the security check. Please try again." };
  }
}
