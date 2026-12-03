import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cx } from "@/lib/cx";

const control = cx(
  "block w-full rounded-input border border-ink-muted bg-white px-4 text-body text-ink transition-colors",
  "placeholder:text-ink-muted focus-visible:border-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe",
  "aria-invalid:border-brand aria-invalid:border-2",
);

type FieldProps = {
  label: string;
  /** Visually hide the label (it stays available to screen readers). */
  hideLabel?: boolean;
  error?: string;
  id: string;
  /** Label beside the control (from 640px) instead of above it. */
  inline?: boolean;
  className?: string;
  children: ReactNode;
};

/** Label + control + error message. The control must use the same `id`. */
export function Field({ label, hideLabel, error, id, inline, className, children }: FieldProps) {
  return (
    <div className={cx(inline && "sm:grid sm:grid-cols-4 sm:items-center sm:gap-x-6", className)}>
      <label htmlFor={id} className={cx("mb-2 block text-small font-medium", inline && "sm:mb-0", hideLabel && "sr-only")}>
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-2 text-small font-medium">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cx(control, "h-control", className)} {...props} />;
}

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cx(control, "h-control pr-10", className)} {...props} />;
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cx(control, "min-h-40 py-3", className)} {...props} />;
}

/** Props that link a control to its Field error message. */
export function errorProps(id: string, error?: string) {
  return error ? { "aria-invalid": true, "aria-describedby": `${id}-error` } : {};
}

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
