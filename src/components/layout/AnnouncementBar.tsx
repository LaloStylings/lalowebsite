"use client";

import { Icon } from "@/components/ui";
import { useI18n } from "@/i18n/client";
import { ANNOUNCEMENT_KEY } from "./announcement";

/** Thin brand bar above the header. Dismissible; the choice is remembered on this device. */
export function AnnouncementBar() {
  const { dict } = useI18n();
  const dismiss = () => {
    try {
      localStorage.setItem(ANNOUNCEMENT_KEY, "1");
    } catch {}
    document.documentElement.dataset.announcement = "hidden";
  };

  return (
    <div data-tone="brand" className="relative bg-brand text-cream in-data-[announcement=hidden]:hidden">
      <p className="truncate py-2 pr-10 pl-5 text-center text-eyebrow uppercase tracking-button md:px-16 md:tracking-eyebrow">
        {dict.header.announcement}
        <span className="hidden md:inline"> · {dict.header.announcementMore}</span>
      </p>
      <button
        type="button"
        onClick={dismiss}
        className="absolute top-1/2 right-3 inline-flex size-8 -translate-y-1/2 md:right-8 items-center justify-center text-cream transition-colors hover:text-taupe focus-visible:outline-2 focus-visible:outline-taupe"
      >
        <Icon name="close" label={dict.header.dismissAnnouncement} className="size-4" />
      </button>
    </div>
  );
}
