/**
 * Inquiry forms shared by the client and POST /api/inquiry.
 * Field names follow the current Custom Jewelry landing (occasion, lookingFor, vision,
 * name, email, phone) and stay camelCase for the CRM.
 */

export const inquiryTypes = ["custom-design", "consultation", "contact", "newsletter", "ring-size"] as const;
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
  /** Honeypot: hidden from people; bots fill it. */
  website?: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryFields, string>>;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Server-side validation (also used client-side for instant feedback). */
export function validateInquiry(payload: InquiryPayload): InquiryErrors {
  const errors: InquiryErrors = {};
  const has = (value?: string) => Boolean(value && value.trim());
  if (!EMAIL_RE.test(payload.email?.trim() ?? "")) errors.email = "Please enter a valid email.";
  switch (payload.type) {
    case "custom-design":
      if (!has(payload.name)) errors.name = "Please enter your name.";
      break;
    case "consultation":
      if ((payload.phone ?? "").replace(/\D/g, "").length < 7) errors.phone = "Please enter a valid phone number.";
      if (!has(payload.piece)) errors.piece = "Please choose an option.";
      break;
    case "contact":
      if (!has(payload.name)) errors.name = "Please enter your name.";
      if (!has(payload.message)) errors.message = "Please write your message.";
      break;
  }
  return errors;
}

export type InquiryResponse = { ok: true } | { ok: false; errors?: InquiryErrors; message?: string };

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
    return { ok: false, errors: "errors" in body ? body.errors : undefined, message: "Something went wrong sending your request. Please try again." };
  } catch {
    return { ok: false, message: "Something went wrong sending your request. Please try again." };
  }
}
