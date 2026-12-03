/**
 * Inquiry forms shared by the client and POST /api/inquiry.
 * Field names follow the current Custom Jewelry landing (occasion, lookingFor, vision,
 * name, email, phone) and stay camelCase for the CRM.
 */

export const inquiryTypes = ["custom-design", "consultation", "contact", "newsletter", "ring-size", "welcome-offer"] as const;
export type InquiryType = (typeof inquiryTypes)[number];

export type InquiryFields = {
  name?: string;
  email?: string;
  phone?: string;
  /** Custom design: occasion (e.g. "Quinceañera"), lookingFor (e.g. "Engagement ring") and vision. */
  occasion?: string;
  lookingFor?: string;
  vision?: string;
  /** Schedule a Consultation: piece of interest. */
  piece?: string;
  /** Contact form message. */
  message?: string;
  /** Ring size request. */
  ringSize?: string;
  product?: string;
};

export type InquiryPayload = InquiryFields & {
  type: InquiryType;
  /** Language of the page that sent it ("en" or "es"); picks the language of the email to the client. Not sent to the CRM. */
  locale?: string;
  /** Honeypot: hidden from people; bots fill it. */
  website?: string;
};

/** Validation error codes; forms show them in the visitor's language (dictionary "forms.errors"). */
export type InquiryErrorCode = "email" | "name" | "phone" | "piece" | "message";
export type InquiryErrors = Partial<Record<keyof InquiryFields, InquiryErrorCode>>;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Server-side validation (also used client-side for instant feedback). */
export function validateInquiry(payload: InquiryPayload): InquiryErrors {
  const errors: InquiryErrors = {};
  const has = (value?: string) => Boolean(value && value.trim());
  if (!EMAIL_RE.test(payload.email?.trim() ?? "")) errors.email = "email";
  switch (payload.type) {
    case "custom-design":
      if (!has(payload.name)) errors.name = "name";
      break;
    case "consultation":
      if ((payload.phone ?? "").replace(/\D/g, "").length < 7) errors.phone = "phone";
      if (!has(payload.piece)) errors.piece = "piece";
      break;
    case "contact":
      if (!has(payload.name)) errors.name = "name";
      if (!has(payload.message)) errors.message = "message";
      break;
  }
  return errors;
}

export type InquiryResponse = { ok: true } | { ok: false; errors?: InquiryErrors; failed?: boolean };

/** Client helper: posts an inquiry and returns the parsed response. */
export async function sendInquiry(payload: InquiryPayload): Promise<InquiryResponse> {
  try {
    const response = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = (await response.json().catch(() => ({}))) as InquiryResponse;
    if (response.ok && body.ok) return { ok: true };
    return { ok: false, errors: "errors" in body ? body.errors : undefined, failed: true };
  } catch {
    return { ok: false, failed: true };
  }
}
