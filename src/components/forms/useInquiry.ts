"use client";

import { useState } from "react";
import { useI18n } from "@/i18n/client";
import { sendInquiry, validateInquiry, type InquiryErrors, type InquiryPayload } from "@/lib/inquiry";

export type InquiryStatus = "idle" | "submitting" | "success" | "error";

/** Submission state for inquiry forms: validates, posts to /api/inquiry and exposes status and errors (translated). */
export function useInquiry() {
  const { dict } = useI18n();
  const [status, setStatus] = useState<InquiryStatus>("idle");
  const [codes, setErrors] = useState<InquiryErrors>({});
  const [message, setMessage] = useState<string | null>(null);

  async function submit(payload: InquiryPayload): Promise<boolean> {
    const found = validateInquiry(payload);
    setErrors(found);
    setMessage(null);
    if (Object.keys(found).length) return false;
    setStatus("submitting");
    const result = await sendInquiry(payload);
    if (result.ok) {
      setStatus("success");
      return true;
    }
    setErrors(result.errors ?? {});
    setMessage(result.failed ? dict.forms.errors.generic : null);
    setStatus("error");
    return false;
  }

  const reset = () => {
    setStatus("idle");
    setErrors({});
    setMessage(null);
  };

  const errors = Object.fromEntries(
    Object.entries(codes).map(([key, code]) => [key, code ? dict.forms.errors[code] : undefined]),
  ) as Partial<Record<keyof InquiryErrors, string>>;

  return { status, errors, message, submit, reset, submitting: status === "submitting" };
}

/** Reads a string field from a form. */
export const field = (data: FormData, name: string) => {
  const value = data.get(name);
  return typeof value === "string" ? value : undefined;
};
