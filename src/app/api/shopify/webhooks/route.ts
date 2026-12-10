import { createHmac, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { TAGS } from "@/lib/shopify/constants";

/*
 * POST /api/shopify/webhooks: Shopify webhooks that clear the Shopify data cache, so changes in
 * the admin show on the site within seconds instead of after the "hours" cache life.
 * 1. Verifies X-Shopify-Hmac-Sha256 (HMAC-SHA256, base64, of the raw body) with SHOPIFY_WEBHOOK_SECRET.
 * 2. Expires the tags of the topic with revalidateTag(tag, { expire: 0 }): the next visitor waits
 *    for fresh data instead of getting the stale copy (updateTag only works in Server Actions).
 * Runs on Node.js: Cache Components does not allow a `runtime` export, and Node is the default.
 *
 * Environment (server only, never NEXT_PUBLIC_):
 *   SHOPIFY_WEBHOOK_SECRET  required. Webhook signing secret from Shopify (Settings > Notifications > Webhooks).
 */

function validSignature(body: string, header: string | null, secret: string): boolean {
  if (!header) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(body, "utf8").digest("base64"));
  const received = Buffer.from(header);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

/** Tags to expire for a webhook topic (empty: nothing to do). */
function tagsFor(topic: string, payload: unknown): string[] {
  switch (topic) {
    case "products/create":
    case "products/update":
    case "products/delete": {
      const handle = (payload as { handle?: unknown } | null)?.handle;
      return [TAGS.products, TAGS.collections, ...(typeof handle === "string" && handle ? [TAGS.product(handle)] : [])];
    }
    case "collections/create":
    case "collections/update":
    case "collections/delete":
      return [TAGS.collections, TAGS.products];
    case "inventory_levels/update":
      return [TAGS.products];
    default:
      return [];
  }
}

export async function POST(req: Request) {
  const body = await req.text();
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET;
  if (!secret || !validSignature(body, req.headers.get("x-shopify-hmac-sha256"), secret)) {
    return new Response(null, { status: 401 });
  }

  const topic = req.headers.get("x-shopify-topic") ?? "";
  let payload: unknown = null;
  try {
    payload = JSON.parse(body);
  } catch {
    // Not JSON: only the handle is lost, the shared tags are still cleared.
  }

  const tags = tagsFor(topic, payload);
  for (const tag of tags) revalidateTag(tag, { expire: 0 });
  console.info(`[shopify webhook] ${topic || "(no topic)"}`);
  return Response.json({ ok: true });
}
