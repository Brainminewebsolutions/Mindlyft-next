import { handleLeadSubmission } from "@/lib/leads-server";

export async function POST(request: Request) {
  return handleLeadSubmission(request, { isLegacyNotify: true });
}
