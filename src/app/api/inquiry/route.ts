import { inquiryTypes, validateInquiry, type InquiryFields, type InquiryPayload, type InquiryType } from "@/lib/inquiry";

/*
 * POST /api/inquiry: custom design quote, consultation, contact form, newsletter and ring size.
 * 1. Validates on the server and drops bots (honeypot field "website").
 * 2. Sends the lead to the CRM (SCNDAL_CRM_LEADS_URL) and an email through Resend's REST API,
 *    in parallel with Promise.allSettled: if either fails, the visitor still sees success and
 *    the failure is logged here.
 */

const FIELDS: (keyof InquiryFields)[] = ["name", "email", "phone", "occasion", "lookingFor", "vision", "piece", "message", "ringSize", "product"];
const MAX_LENGTH: Partial<Record<keyof InquiryFields, number>> = { vision: 5000, message: 5000 };

const SUBJECTS: Record<InquiryType, string> = {
  "custom-design": "New custom design request",
  consultation: "New consultation request",
  contact: "New message from the contact form",
  newsletter: "New newsletter subscriber",
  "ring-size": "New ring size request",
};

const LABELS: Record<keyof InquiryFields, string> = {
  name: "Name",
  email: "Email",
  phone: "Phone",
  occasion: "Occasion",
  lookingFor: "Looking for",
  vision: "Vision",
  piece: "Piece of interest",
  message: "Message",
  ringSize: "Ring size",
  product: "Product",
};

function clean(raw: unknown): InquiryPayload | null {
  if (!raw || typeof raw !== "object") return null;
  const body = raw as Record<string, unknown>;
  if (!inquiryTypes.includes(body.type as InquiryType)) return null;
  const payload: InquiryPayload = { type: body.type as InquiryType };
  for (const field of FIELDS) {
    const value = body[field];
    if (typeof value === "string" && value.trim()) payload[field] = value.trim().slice(0, MAX_LENGTH[field] ?? 300);
  }
  if (typeof body.website === "string") payload.website = body.website;
  return payload;
}

async function sendToCrm(lead: InquiryFields & { type: InquiryType }) {
  const url = process.env.SCNDAL_CRM_LEADS_URL;
  if (!url) throw new Error("SCNDAL_CRM_LEADS_URL is not set");
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });
  if (!response.ok) throw new Error(`CRM responded ${response.status}: ${await response.text().catch(() => "")}`);
}

async function sendEmail(lead: InquiryFields & { type: InquiryType }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.INQUIRY_TO_EMAIL;
  const from = process.env.INQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) throw new Error("RESEND_API_KEY, INQUIRY_TO_EMAIL or INQUIRY_FROM_EMAIL is not set");
  const text = FIELDS.filter((field) => lead[field])
    .map((field) => `${LABELS[field]}: ${lead[field]}`)
    .join("\n");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((address) => address.trim()),
      reply_to: lead.email,
      subject: `${SUBJECTS[lead.type]}${lead.name ? `: ${lead.name}` : ""}`,
      text,
    }),
  });
  if (!response.ok) throw new Error(`Resend responded ${response.status}: ${await response.text().catch(() => "")}`);
}

export async function POST(request: Request) {
  const payload = clean(await request.json().catch(() => null));
  if (!payload) return Response.json({ ok: false, message: "Invalid request." }, { status: 400 });

  // Bots fill every field, including the hidden one. Pretend it worked and drop it.
  if (payload.website) return Response.json({ ok: true });

  const errors = validateInquiry(payload);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 400 });

  const { website: _honeypot, ...lead } = payload;
  void _honeypot;
  const [crm, email] = await Promise.allSettled([sendToCrm(lead), sendEmail(lead)]);
  if (crm.status === "rejected") console.error(`[inquiry] CRM delivery failed (${lead.type}):`, crm.reason);
  if (email.status === "rejected") console.error(`[inquiry] Email delivery failed (${lead.type}):`, email.reason);

  return Response.json({ ok: true });
}
