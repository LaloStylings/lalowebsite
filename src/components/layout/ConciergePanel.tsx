"use client";

import type { ReactNode } from "react";
import { Dialog, Icon } from "@/components/ui";
import { Link, useI18n } from "@/i18n/client";
import { fmt } from "@/i18n/format";
import { consultationHref, contact, STUDIO_HOURS } from "@/lib/site";

/** "09:00" -> "9 AM", "18:30" -> "6:30 PM". */
function hourLabel(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours < 12 ? "AM" : "PM";
  return `${hours % 12 || 12}${minutes ? `:${String(minutes).padStart(2, "0")}` : ""} ${suffix}`;
}

// min-h-6: every link keeps a click area of at least 24px, whatever the icon size.
const linkClass =
  "inline-flex min-h-6 items-center gap-2 text-small font-medium text-ink underline decoration-1 underline-offset-4 transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-taupe";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-8">
      <h3 className="text-button font-medium uppercase tracking-button text-ink">{title}</h3>
      <div className="mt-3 text-small text-ink-muted">{children}</div>
    </section>
  );
}

/**
 * Client care panel (Chaumet style): a side panel from the right with consultation, contact,
 * studio and orders blocks separated by thin rules. Phone, email and address come from site.ts.
 * Native dialog: focus moves into the panel, Escape closes it (focus goes back to the opener).
 */
export function ConciergePanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { dict } = useI18n();
  const t = dict.concierge;
  const { address } = contact;

  return (
    <Dialog open={open} onClose={onClose} label={t.title} size="right">
      <div className="flex min-h-dvh flex-col px-8 pb-10">
        <h2 className="flex h-20 items-center pr-12 text-menu font-medium uppercase tracking-button text-brand">{t.title}</h2>

        <Block title={t.consultation.title}>
          <p>{t.consultation.text}</p>
          <Link href={consultationHref} onClick={onClose} className={`mt-4 ${linkClass}`}>
            {t.consultation.link}
            <Icon name="chevron-right" className="size-4" />
          </Link>
        </Block>

        <Block title={t.contact.title}>
          <p>{t.contact.text}</p>
          <ul className="mt-6 space-y-5">
            <li>
              <a href={contact.phoneHref} className={linkClass}>
                <Icon name="phone" className="size-4" />
                {contact.phoneDisplay}
              </a>
              <p className="mt-1.5 pl-6">{fmt(t.contact.hours, { opens: hourLabel(STUDIO_HOURS.opens), closes: hourLabel(STUDIO_HOURS.closes) })}</p>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className={linkClass}>
                <Icon name="mail" className="size-4" />
                {contact.email}
              </a>
            </li>
            <li>
              <Link href="/contact" onClick={onClose} className={linkClass}>
                <Icon name="chat" className="size-4" />
                {t.contact.message}
              </Link>
            </li>
          </ul>
        </Block>

        <Block title={t.studio.title}>
          <address className="not-italic">
            <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className={`items-start ${linkClass}`}>
              <Icon name="pin" className="mt-0.5 size-4" />
              <span>
                {address.street}
                <br />
                {address.city}, {address.region} {address.postalCode}
                <span className="sr-only"> {t.studio.newTab}</span>
              </span>
            </a>
          </address>
          <p className="mt-3 pl-6">{t.studio.appointment}</p>
        </Block>

        <Block title={t.orders.title}>
          <ul className="space-y-3">
            {(
              [
                ["/legals#shipping", t.orders.shipping],
                ["/legals#returns", t.orders.returns],
                ["/legals#repairs", t.orders.repairs],
              ] as const
            ).map(([href, label]) => (
              <li key={href}>
                <Link href={href} onClick={onClose} className={linkClass}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </Dialog>
  );
}
