import { NextResponse, type NextRequest } from "next/server";
import { COUNTRY_COOKIE, defaultCountry, isCountryCode } from "@/i18n/config";
import { isGiftsSeason } from "@/lib/site";

/**
 * Language and market routing (no automatic redirect by browser language):
 * - "/es/..." is Spanish; any other page is English (the root has no prefix).
 * - "/en/..." redirects to the same page without the prefix (one URL per page).
 * - /gifts redirects (307) to /collections once the Christmas season is over (GIFTS_SEASON).
 * - Pages are rewritten internally to /[lang]/[country]/..., with the country from the
 *   currency selector cookie, so prices come from that Shopify market.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 301);
  }

  const cookie = request.cookies.get(COUNTRY_COOKIE)?.value;
  const country = (isCountryCode(cookie) ? cookie : defaultCountry).toLowerCase();

  const spanish = pathname === "/es" || pathname.startsWith("/es/");
  const rest = spanish ? pathname.slice(3) : pathname;

  // Christmas Gifts: out of season the page sends visitors to the full catalog (307, temporary).
  if ((rest === "/gifts" || rest === "/gifts/") && !isGiftsSeason()) {
    const url = request.nextUrl.clone();
    url.pathname = spanish ? "/es/collections" : "/collections";
    return NextResponse.redirect(url, 307);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${spanish ? "es" : "en"}/${country}${rest === "/" ? "" : rest}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Pages only: skip Next internals, API routes and any file with an extension (images, video, icons, sitemap, robots).
  matcher: ["/((?!_next/|api/|.*\\.[^/]+$).*)"],
};
