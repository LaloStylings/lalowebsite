import type { NextConfig } from "next";

/** Products renamed in Shopify: old handle -> new handle. */
const renamedProducts: Record<string, string> = {
  caermare: "catalina",
  sphaera: "griffith",
  gemirosea: "melrose",
  cyanper: "santa-monica",
  "sol-croseus": "malibu",
  incenrubrum: "hollywood",
  "roseus-fulgor": "marmont",
  ovatus: "beverly",
  floridus: "huntington",
  milvus: "bel-air",
  pyricym: "venice",
  caerter: "mulholland",
  "marmor-viride": "topanga",
  lucerna: "pasadena",
  multnexum: "elysian",
  elli: "laurel",
  laetus: "echo-park",
  trili: "larchmont",
  duopirum: "highland",
  opusatur: "arroyo",
  mizar: "laguna",
  lux: "marina",
};

/** 301 redirects from the WordPress URLs, so links and rankings carry over at launch. */
const legacyRedirects: { source: string; destination: string }[] = [
  // Products: three old slugs did not match the product name.
  { source: "/product/2", destination: `/products/${renamedProducts["roseus-fulgor"]}` },
  { source: "/product/3", destination: `/products/${renamedProducts.duopirum}` },
  { source: "/product/no-title", destination: `/products/${renamedProducts.trili}` },
  { source: "/product/4", destination: "/collections" },
  // Renamed products go straight to their new handle (one redirect, not two).
  ...Object.entries(renamedProducts).map(([from, to]) => ({ source: `/product/${from}`, destination: `/products/${to}` })),
  { source: "/product/:slug", destination: "/products/:slug" },
  // Categories and brands.
  { source: "/product-category/new-arrivals", destination: "/collections/new-arrivals" },
  { source: "/product-category/statement-rings", destination: "/collections/statement-rings" },
  { source: "/product-category/traditional", destination: "/collections/traditional" },
  { source: "/product-category/bands", destination: "/collections/bands" },
  { source: "/product-category/bridal-rings", destination: "/collections/bands" },
  { source: "/brand/ristic", destination: "/collections/ristic" },
  { source: "/brand/hearts-crossing", destination: "/collections/hearts-crossing" },
  // Pages.
  { source: "/shop", destination: "/collections" },
  { source: "/sale", destination: "/collections" },
  { source: "/new-arrivals", destination: "/collections/new-arrivals" },
  // Removed pages without a real function yet.
  { source: "/login-register", destination: "/" },
  { source: "/my-account", destination: "/" },
  { source: "/checkout", destination: "/cart" },
  // Renamed products on the new site, in English (no prefix), Spanish (/es) and /en (which the proxy drops).
  ...Object.entries(renamedProducts).flatMap(([from, to]) => [
    { source: `/products/${from}`, destination: `/products/${to}` },
    { source: `/es/products/${from}`, destination: `/es/products/${to}` },
    { source: `/en/products/${from}`, destination: `/products/${to}` },
  ]),
];

/**
 * WordPress URLs end in "/". Next's built-in trailing-slash redirect (308) would run first and
 * create a chain (308 then 301). It is turned off and handled here instead: each legacy URL
 * redirects once with a 301, and any other trailing slash is removed with a 301.
 */
function withTrailingSlashVariants(list: typeof legacyRedirects) {
  return list.flatMap((redirect) => [redirect, { ...redirect, source: `${redirect.source}/` }]);
}

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  skipTrailingSlashRedirect: true,
  partialPrefetching: true,
  images: {
    // Product and collection images from Shopify's CDN.
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com", pathname: "/**" }],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host" as const, value: "mkt.lalostylings.com" }],
        destination: "https://lalostylings.com/custom-jewelry",
        permanent: true,
      },
      ...[
        ...withTrailingSlashVariants(legacyRedirects),
        { source: "/:path+/", destination: "/:path+" },
      ].map((redirect) => ({ ...redirect, statusCode: 301 as const })),
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
