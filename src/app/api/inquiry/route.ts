import { hasLocale, localizePath, type Locale } from "@/i18n/config";
import { dictionaryFor } from "@/i18n/dictionaries";
import { inquiryTypes, validateInquiry, type InquiryFields, type InquiryPayload, type InquiryType } from "@/lib/inquiry";
import { collectionHandles, collectionHref, contact, siteUrl, WELCOME_CODE } from "@/lib/site";

/*
 * POST /api/inquiry: custom design quote, consultation, contact form, newsletter, ring size and
 * the welcome pop-up ("welcome-offer", which also emails the discount code to the client).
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
  "welcome-offer": "New welcome offer subscriber",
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
  if (typeof body.locale === "string" && hasLocale(body.locale)) payload.locale = body.locale;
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

/** Escapes text for the HTML email. */
const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * Email to the client with the welcome code, in the language of the page.
 * Emails cannot use the site's CSS, so the brand tokens are repeated here as inline hex values
 * (brand #10271e, cream #faf7f2, ink #1e1e1c, line #e3ded7). The header image is the brand
 * Open Graph image (cream logo on green): email clients do not show SVG.
 */
async function sendWelcomeEmail(email: string, locale: Locale) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM_EMAIL;
  const replyTo = process.env.INQUIRY_TO_EMAIL;
  if (!apiKey || !from || !replyTo) throw new Error("RESEND_API_KEY, INQUIRY_FROM_EMAIL or INQUIRY_TO_EMAIL is not set");
  const t = dictionaryFor(locale).welcome.email;
  const shopUrl = `${siteUrl}${localizePath(locale, collectionHref(collectionHandles.newArrivals))}`;
  const address = `${contact.address.street}, ${contact.address.city}, ${contact.address.region} ${contact.address.postalCode}`;
  const html = `<!doctype html>
<html lang="${locale}">
<body style="margin:0;padding:0;background:#faf7f2;">
<span style="display:none;max-height:0;overflow:hidden;">${escapeHtml(t.preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#faf7f2;padding:32px 12px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e3ded7;">
<tr><td><a href="${siteUrl}${localizePath(locale, "/")}"><img src="${siteUrl}/images/brand/og-default.png" width="560" alt="Lalo Stylings" style="display:block;width:100%;height:auto;border:0;"></a></td></tr>
<tr><td style="padding:40px 32px 8px;text-align:center;font-family:Georgia,'Times New Roman',serif;font-size:28px;letter-spacing:0.02em;text-transform:uppercase;color:#10271e;">${escapeHtml(t.title)}</td></tr>
<tr><td style="padding:8px 32px 24px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#1e1e1c;">${escapeHtml(t.text)}</td></tr>
<tr><td align="center" style="padding:0 32px;"><div style="display:inline-block;border:1px solid #10271e;padding:16px 32px;font-family:Arial,Helvetica,sans-serif;font-size:28px;letter-spacing:0.18em;color:#10271e;">${WELCOME_CODE}</div></td></tr>
<tr><td align="center" style="padding:32px 32px 8px;"><a href="${shopUrl}" style="display:inline-block;background:#10271e;color:#faf7f2;padding:14px 32px;font-family:Arial,Helvetica,sans-serif;font-size:13px;letter-spacing:0.14em;text-transform:uppercase;text-decoration:none;">${escapeHtml(t.cta)}</a></td></tr>
<tr><td style="padding:16px 32px 32px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#1e1e1c;opacity:0.7;">${escapeHtml(t.terms)}</td></tr>
<tr><td style="border-top:1px solid #e3ded7;padding:24px 32px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#1e1e1c;">Lalo Stylings · ${escapeHtml(t.studio)}<br>${escapeHtml(address)}<br>${contact.phoneDisplay} · <a href="mailto:${contact.email}" style="color:#10271e;">${contact.email}</a></td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
  const text = `${t.title}\n\n${t.text}\n\n${WELCOME_CODE}\n\n${t.cta}: ${shopUrl}\n\n${t.terms}\n\nLalo Stylings, ${address}, ${contact.phoneDisplay}`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [email], reply_to: replyTo, subject: t.subject, html, text }),
  });
  if (!response.ok) throw new Error(`Resend responded ${response.status}: ${await response.text().catch(() => "")}`);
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

  const { website: _honeypot, locale, ...lead } = payload;
  void _honeypot;
  const welcome = lead.type === "welcome-offer" && lead.email ? sendWelcomeEmail(lead.email, hasLocale(locale) ? locale : "en") : null;
  const [crm, email, client] = await Promise.allSettled([sendToCrm(lead), sendEmail(lead), welcome]);
  if (crm.status === "rejected") console.error(`[inquiry] CRM delivery failed (${lead.type}):`, crm.reason);
  if (email.status === "rejected") console.error(`[inquiry] Email delivery failed (${lead.type}):`, email.reason);
  if (client.status === "rejected") console.error(`[inquiry] Welcome email to the client failed:`, client.reason);

  return Response.json({ ok: true });
}
