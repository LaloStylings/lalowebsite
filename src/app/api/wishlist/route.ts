import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { COUNTRY_COOKIE, hasLocale } from "@/i18n/config";
import { getProductsByHandle, shopContext } from "@/lib/shopify";

/**
 * GET /api/wishlist?handles=a,b&lang=es: fresh product data for the wishlist page, in the
 * visitor's language and market. `missing` lists handles that no longer exist in Shopify.
 */
export async function GET(request: NextRequest) {
  const handles = (request.nextUrl.searchParams.get("handles") ?? "").split(",").map((h) => h.trim()).filter(Boolean);
  const lang = request.nextUrl.searchParams.get("lang");
  const country = (await cookies()).get(COUNTRY_COOKIE)?.value;
  try {
    return Response.json(await getProductsByHandle(handles, shopContext(hasLocale(lang) ? lang : "en", country)));
  } catch (error) {
    console.error("[wishlist] products failed:", error);
    return Response.json({ products: [], missing: [], error: true }, { status: 502 });
  }
}
