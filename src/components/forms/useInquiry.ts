"use client";

import { useState } from "react";
import { sendInquiry, validateInquiry, type InquiryErrors, type InquiryPayload } from "@/lib/inquiry";

export type InquiryStatus = "idle" | "submitting" | "success" | "error";

/** Submission state for inquiry forms: validates, posts to /api/inquiry and exposes status and errors. */
export function useInquiry() {
  const [status, setStatus] = useState<InquiryStatus>("idle");
  const [errors, setErrors] = useState<InquiryErrors>({});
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
    setMessage(result.message ?? null);
    setStatus("error");
    return false;
  }

  const reset = () => {
    setStatus("idle");
    setErrors({});
    setMessage(null);
  };

  return { status, errors, message, submit, reset, submitting: status === "submitting" };
}

/** Reads a string field from a form. */
export const field = (data: FormData, name: string) => {
  const value = data.get(name);
  return typeof value === "string" ? value : undefined;
};
