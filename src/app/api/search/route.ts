import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import { COUNTRY_COOKIE, hasLocale } from "@/i18n/config";
import { predictiveSearch, shopContext, type PredictiveResults } from "@/lib/shopify";

const EMPTY: PredictiveResults = { products: [], collections: [], queries: [] };

/**
 * GET /api/search?q=emerald&lang=es: live results for the search panel (Shopify predictive
 * search), in the visitor's language and market (currency selector cookie).
 */
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim().slice(0, 100) ?? "";
  const lang = request.nextUrl.searchParams.get("lang");
  if (!q) return Response.json(EMPTY);

  const country = (await cookies()).get(COUNTRY_COOKIE)?.value;
  try {
    const results = await predictiveSearch(q, shopContext(hasLocale(lang) ? lang : "en", country));
    return Response.json(results);
  } catch (error) {
    console.error("[search] predictive search failed:", error);
    return Response.json({ ...EMPTY, error: true }, { status: 502 });
  }
}
