import "server-only";
import { SHOPIFY_API_VERSION } from "./constants";
import type { ShopContext } from "./context";

type ShopifyConfig = {
  endpoint: string;
  token: string;
};

/** Reads the credentials from the environment. Returns null when either is missing. */
function getConfig(): ShopifyConfig | null {
  const domain = process.env.SHOPIFY_STORE_DOMAIN?.trim();
  const token = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN?.trim();
  if (!domain || !token) return null;

  const host = domain.replace(/^https?:\/\//, "").replace(/\/+$/, "");
  return { endpoint: `https://${host}/api/${SHOPIFY_API_VERSION}/graphql.json`, token };
}

/** True when both Shopify environment variables are set. */
export function isShopifyConfigured(): boolean {
  return getConfig() !== null;
}

let warned = false;

/** Logs the missing-credentials notice once per server process. */
function warnNotConfigured() {
  if (warned) return;
  warned = true;
  console.warn(
    "[shopify] SHOPIFY_STORE_DOMAIN or SHOPIFY_STOREFRONT_PRIVATE_TOKEN is not set. " +
      "Shopify data functions will return empty results.",
  );
}

/** Raised when the Storefront API request fails or returns GraphQL errors. */
export class ShopifyError extends Error {
  constructor(
    message: string,
    readonly details: { status?: number; operation?: string; errors?: unknown } = {},
  ) {
    super(message);
    this.name = "ShopifyError";
  }
}

type GraphQLResponse<T> = {
  data?: T;
  errors?: { message: string; path?: (string | number)[]; extensions?: { code?: string } }[];
};

/** Extracts the operation name ("query GetProduct(...)") for error messages. */
function operationName(query: string): string | undefined {
  return query.match(/\b(?:query|mutation)\s+(\w+)/)?.[1];
}

/**
 * Adds `@inContext(country:, language:)` to the operation, declaring both as variables, so
 * Shopify answers with the market's prices and currency and the language's translations.
 */
function withInContext(query: string): string {
  return query.replace(/\b(query|mutation)\s+(\w+)\s*(?:\(([^)]*)\))?/, (_match, kind: string, name: string, vars?: string) => {
    const declarations = [vars?.trim(), "$country: CountryCode", "$language: LanguageCode"].filter(Boolean).join(", ");
    return `${kind} ${name}(${declarations}) @inContext(country: $country, language: $language)`;
  });
}

/**
 * Sends a GraphQL request to the Storefront API with the private token.
 * Returns null (after one console warning) when Shopify is not configured.
 * Throws ShopifyError on network, HTTP or GraphQL errors.
 *
 * Caching is handled by the callers with "use cache" + cacheLife + cacheTag,
 * so this request itself always goes to the network.
 */
export async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {},
  options: { headers?: Record<string, string>; context?: ShopContext } = {},
): Promise<T | null> {
  const config = getConfig();
  if (!config) {
    warnNotConfigured();
    return null;
  }

  const operation = operationName(query);
  let response: Response;
  try {
    response = await fetch(config.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "Shopify-Storefront-Private-Token": config.token,
        ...options.headers,
      },
      body: JSON.stringify(
        options.context
          ? { query: withInContext(query), variables: { ...variables, country: options.context.country, language: options.context.language } }
          : { query, variables },
      ),
    });
  } catch (cause) {
    throw new ShopifyError(`[shopify] Network error in ${operation ?? "request"}: ${String(cause)}`, { operation });
  }

  let body: GraphQLResponse<T>;
  try {
    body = (await response.json()) as GraphQLResponse<T>;
  } catch {
    throw new ShopifyError(`[shopify] ${operation ?? "request"} returned HTTP ${response.status} with a non-JSON body`, {
      status: response.status,
      operation,
    });
  }

  if (!response.ok || body.errors?.length) {
    const messages = body.errors?.map((e) => e.message).join("; ") || response.statusText;
    throw new ShopifyError(`[shopify] ${operation ?? "request"} failed (HTTP ${response.status}): ${messages}`, {
      status: response.status,
      operation,
      errors: body.errors,
    });
  }

  if (!body.data) {
    throw new ShopifyError(`[shopify] ${operation ?? "request"} returned no data`, { status: response.status, operation });
  }

  return body.data;
}
