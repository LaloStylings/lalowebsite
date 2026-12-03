"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { localizePath, pagePath, type Locale } from "./config";
import type { ClientDictionary } from "./dictionaries";

type I18nValue = { locale: Locale; dict: ClientDictionary; currencies: { currency: string; country: string }[]; country: string };

const I18nContext = createContext<I18nValue | null>(null);

/** Language, client texts and markets for Client Components. Mounted once in the root layout. */
export function I18nProvider({ children, ...value }: I18nValue & { children: ReactNode }) {
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue & { localize: (href: string) => string } {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside <I18nProvider>");
  return { ...value, localize: (href: string) => localizePath(value.locale, href) };
}

/** Current page path without language or market prefix ("/about"), whatever URL form the router reports. */
export function usePagePath(): string {
  return pagePath(usePathname());
}

/** next/link that keeps the visitor's language: "/about" points to "/es/about" in Spanish. */
export function Link({ href, ...props }: ComponentProps<typeof NextLink>) {
  const { locale } = useI18n();
  return <NextLink href={typeof href === "string" ? localizePath(locale, href) : href} {...props} />;
}
