import { hasLocale, localizePath, type Locale } from "@/i18n/config";
import { dictionaryFor } from "@/i18n/dictionaries";
import { inquiryTypes, validateInquiry, type InquiryFields, type InquiryPayload, type InquiryType } from "@/lib/inquiry";
import { collectionHandles, collectionHref, contact, siteUrl, WELCOME_CODE } from "@/lib/site";

/*
 * POST /api/inquiry: custom design quote, consultation, contact form, newsletter, ring size and
 * the welcome pop-up ("welcome-offer", which also emails the discount code to the client).
 * Same delivery rules and variable names as the production landing (lalolandings,
 * app/api/contact/route.js):
 * 1. Validates on the server and drops bots (honeypot field "website").
 * 2. The email to the team (Resend) is the critical path: if it fails, the visitor sees an error.
 * 3. The CRM is best-effort: it runs in parallel, failures and timeouts are only logged.
 *
 * Environment (server only, never NEXT_PUBLIC_):
 *   RESEND_API_KEY      required. Resend API key.
 *   CONTACT_EMAIL_TO    required. Team inbox(es), comma-separated.
 *   CONTACT_EMAIL_CC    optional. Copy of the lead email, comma-separated.
 *   CONTACT_EMAIL_FROM  optional. Verified sender (default below).
 *   CRM_ENDPOINT        optional. SCNDAL CRM lead intake URL (default below).
 *   CRM_WEBHOOK_SECRET  bearer token of this webhook source in the CRM.
 */

const DEFAULT_FROM = "Lalo Stylings <noreply@lalostylings.com>";
const CRM_DEFAULT_ENDPOINT = "https://api.scndal.com/leads/lalostylings?source=website";
const CRM_TIMEOUT_MS = 5000;

/** A comma-separated list of addresses: split, trimmed, without empty entries. */
const addressList = (value: string | undefined) =>
  (value || "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

/** Email settings from CONTACT_EMAIL_TO, CONTACT_EMAIL_CC and CONTACT_EMAIL_FROM. */
function emailConfig() {
  const apiKey = process.env.RESEND_API_KEY;
  const to = addressList(process.env.CONTACT_EMAIL_TO);
  const cc = addressList(process.env.CONTACT_EMAIL_CC);
  const from = process.env.CONTACT_EMAIL_FROM || DEFAULT_FROM;
  return { apiKey, to, cc, from };
}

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

/**
 * Mirrors the lead into the SCNDAL CRM. Best-effort: never throws, logs failures and the 5 s
 * timeout. A missing CRM_WEBHOOK_SECRET does not skip the request: it goes out and the CRM
 * answers 401, which stays traceable in the CRM's own logs.
 */
async function sendToCrm(lead: InquiryFields & { type: InquiryType }) {
  const endpoint = process.env.CRM_ENDPOINT || CRM_DEFAULT_ENDPOINT;
  const secret = process.env.CRM_WEBHOOK_SECRET ?? "";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), CRM_TIMEOUT_MS);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: controller.signal,
    });
    if (!response.ok) {
      console.error(`[crm] Lead rejected (${lead.type})`, response.status, await response.text().catch(() => ""));
    }
  } catch (error) {
    // Includes the AbortError raised when the timeout fires.
    const err = error as Error;
    console.error(`[crm] Delivery failed (${lead.type})`, err?.name || "Error", err?.message || err);
  } finally {
    clearTimeout(timer);
  }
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
  const { apiKey, to: replyTo, from } = emailConfig();
  if (!apiKey || !replyTo.length) throw new Error("RESEND_API_KEY or CONTACT_EMAIL_TO is not set");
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

type Lead = InquiryFields & { type: InquiryType };

/*
 * Custom design lead email, ported as is from the old landing (mkt.lalostylings.com,
 * app/api/contact/route.js). Only change: the footer says "Sent from lalostylings.com".
 * escapeHtml above gives the same output as the landing's for every string.
 */

// Plain text fallback. Empty fields show as "Not specified".
function buildEmail(data: Lead): string {
  const val = (name: keyof InquiryFields) => typeof data[name] === "string" && data[name].trim() ? data[name].trim() : "Not specified";
  const brief = ([["occasion","Occasion"],["lookingFor","Looking for"],["vision","Vision"]] as const).map(([k,l]) => `${l}: ${val(k)}`).join("\n");
  const contact = ([["name","Name"],["email","Email"],["phone","Phone"]] as const).map(([k,l]) => `${l}: ${val(k)}`).join("\n");
  return `NEW DESIGN REQUEST\n\n${brief}\n\n${contact}\n`;
}

// HTML: tables and inline styles (Outlook), no webfonts or images. Empty fields are left out.
function buildEmailHtml(data: Lead): string {
  const clean = (name: keyof InquiryFields) => typeof data[name] === "string" ? data[name].trim() : "";
  const nameEsc = escapeHtml(clean("name"));
  const emailEsc = escapeHtml(clean("email"));
  const FIELDS: { key: keyof InquiryFields; label: string; multiline?: boolean; type?: "email" | "tel" }[] = [
    { key: "occasion", label: "Occasion" },
    { key: "lookingFor", label: "Looking for" },
    { key: "vision", label: "Vision", multiline: true },
    { key: "name", label: "Name" },
    { key: "email", label: "Email", type: "email" },
    { key: "phone", label: "Phone", type: "tel" },
  ];
  const cells: { label: string; value: string }[] = [];
  for (const f of FIELDS) {
    const raw = clean(f.key);
    if (!raw) continue;
    let value: string;
    if (f.type === "email") {
      value = `<a href="mailto:${escapeHtml(raw)}" style="color:#10271E;text-decoration:underline;">${escapeHtml(raw)}</a>`;
    } else if (f.type === "tel") {
      const tel = raw.replace(/[^\d+]/g, "");
      value = `<a href="tel:${escapeHtml(tel)}" style="color:#10271E;text-decoration:underline;">${escapeHtml(raw)}</a>`;
    } else if (f.multiline) {
      value = escapeHtml(raw).replace(/\r?\n/g, "<br>");
    } else {
      value = escapeHtml(raw);
    }
    cells.push({ label: f.label, value });
  }
  const rows = cells.map((c, i) => {
    const border = i < cells.length - 1 ? "border-bottom:1px solid #EAE4D9;" : "";
    return `<tr><td style="padding:14px 0;${border}"><div style="color:#A39E92;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;">${c.label}</div><div style="margin-top:5px;color:#2A2A28;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.5;">${c.value}</div></td></tr>`;
  }).join("");
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;padding:0;background:#FAF7F2;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FAF7F2;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#FAF7F2;">
<tr><td style="background:#10271E;padding:24px;text-align:center;"><span style="color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:18px;font-weight:bold;letter-spacing:0.28em;">LALO STYLINGS</span></td></tr>
<tr><td style="padding:32px 28px 8px;"><div style="color:#10271E;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;letter-spacing:0.1em;text-transform:uppercase;">New design request</div><div style="margin-top:6px;color:#10271E;font-family:Arial,Helvetica,sans-serif;font-size:26px;font-weight:bold;">${nameEsc}</div></td></tr>
<tr><td style="padding:8px 28px 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}</table></td></tr>
<tr><td style="padding:24px 28px 32px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td style="background:#10271E;border-radius:6px;"><a href="mailto:${emailEsc}" style="display:inline-block;padding:14px 30px;color:#FFFFFF;font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;text-decoration:none;">Reply to ${nameEsc}</a></td></tr></table></td></tr>
<tr><td style="padding:0 28px 28px;text-align:center;"><div style="color:#A39E92;font-family:Arial,Helvetica,sans-serif;font-size:12px;">Sent from lalostylings.com</div></td></tr>
</table></td></tr></table>
</body></html>`;
}

/** Email to the team (with CC when CONTACT_EMAIL_CC is set). Throws when Resend fails (the critical path). */
async function sendEmail(
  lead: InquiryFields & { type: InquiryType },
  { apiKey, to, cc, from }: { apiKey: string; to: string[]; cc: string[]; from: string },
) {
  const design = lead.type === "custom-design";
  const text = design
    ? buildEmail(lead)
    : FIELDS.filter((field) => lead[field])
        .map((field) => `${LABELS[field]}: ${lead[field]}`)
        .join("\n");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to,
      ...(cc.length ? { cc } : {}),
      reply_to: lead.email,
      subject: design ? `New design request: ${lead.name}` : `${SUBJECTS[lead.type]}${lead.name ? `: ${lead.name}` : ""}`,
      text,
      ...(design ? { html: buildEmailHtml(lead) } : {}),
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

  const { apiKey, to, cc, from } = emailConfig();
  if (!apiKey || !to.length) {
    console.error("[inquiry] Missing RESEND_API_KEY or CONTACT_EMAIL_TO environment variable.");
    return Response.json({ ok: false, failed: true }, { status: 500 });
  }

  const { website: _honeypot, locale, ...lead } = payload;
  void _honeypot;
  const welcome = lead.type === "welcome-offer" && lead.email ? sendWelcomeEmail(lead.email, hasLocale(locale) ? locale : "en") : null;
  // All deliveries start at once so the CRM adds no latency. sendToCrm never throws.
  const [email, , client] = await Promise.allSettled([sendEmail(lead, { apiKey, to, cc, from }), sendToCrm(lead), welcome]);
  if (client.status === "rejected") console.error(`[inquiry] Welcome email to the client failed:`, client.reason);
  if (email.status === "rejected") {
    console.error(`[inquiry] Email delivery failed (${lead.type}):`, email.reason);
    return Response.json({ ok: false, failed: true }, { status: 502 });
  }

  return Response.json({ ok: true });
}
