export type LeadSubmission = {
  formName: string;
  name: string;
  email?: string;
  phone?: string;
  message?: string;
};

export async function submitLead(lead: LeadSubmission): Promise<void> {
  const response = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...lead,
      pageTitle: document.title,
      pageUrl: window.location.href,
      referrer: document.referrer,
      website: "",
    }),
  });
  const result = (await response.json()) as { error?: string };
  if (!response.ok) throw new Error(result.error || "We couldn't send your enquiry. Please try again.");
}

export function buildThankYouUrl(
  formName: string,
  name?: string,
  pdfUrl?: string
): string {
  const params = new URLSearchParams();
  if (formName.trim()) params.set("form", formName.trim());
  if (name?.trim()) params.set("name", name.trim());
  if (pdfUrl?.trim()) params.set("pdf", pdfUrl.trim());
  const qs = params.toString();
  return qs ? `/thank-you?${qs}` : "/thank-you";
}
