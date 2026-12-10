"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useI18n } from "@/i18n/client";
import { cx } from "@/lib/cx";
import { Icon } from "./Icon";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  /** Accessible name of the dialog (the visible heading lives in `children`). */
  label: string;
  /** "panel": centered box; "fullscreen": covers the viewport; "left"/"right": side drawer;
   * "top": full screen on mobile, a full-width panel dropping from the top on desktop;
   * "sheet": bottom sheet on mobile (up to 70% of the screen), a centered 640px box on desktop. */
  size?: "panel" | "fullscreen" | "left" | "right" | "top" | "sheet";
  className?: string;
  children: ReactNode;
};

/**
 * Modal dialog on the native <dialog> element: focus trap, Escape to close and
 * an inert page come from the browser. Clicking the backdrop also closes it.
 * Rendered in a portal on <body> so it never inherits a section's tone (e.g. brand).
 */
export function Dialog({ open, onClose, label, size = "panel", className, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const { dict } = useI18n();
  const isClient = useSyncExternalStore(subscribeNoop, () => true, () => false);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open, isClient]);

  if (!isClient) return null;

  return createPortal(
    <dialog
      ref={ref}
      aria-label={label}
      data-lenis-prevent
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={cx(
        "m-auto p-0 text-ink backdrop:bg-ink/80",
        size === "panel" && "w-full max-w-4xl bg-white",
        size === "fullscreen" && "h-full max-h-none w-full max-w-none bg-cream",
        size === "left" && "my-0 mr-auto ml-0 h-dvh max-h-none w-full max-w-md bg-white",
        size === "right" && "my-0 mr-0 ml-auto h-dvh max-h-none w-full max-w-md bg-white",
        size === "top" &&
          "mx-0 mt-0 mb-auto h-dvh max-h-none w-full max-w-none bg-white md:bottom-auto md:h-auto md:max-h-dvh motion-safe:animate-drop-in",
        size === "sheet" &&
          "mx-0 mt-auto mb-0 max-h-sheet w-full max-w-none bg-white motion-safe:animate-sheet-up md:m-auto md:max-h-dvh md:max-w-160 md:motion-safe:animate-fade-in",
        className,
      )}
    >
      <div className={cx("relative", size === "panel" ? "px-6 py-12 md:px-16" : "min-h-full")}>
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex size-control items-center justify-center text-ink transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-taupe"
        >
          <Icon name="close" label={dict.common.close} className="size-6" />
        </button>
        {children}
      </div>
    </dialog>,
    document.body,
  );
}

const subscribeNoop = () => () => {};
