import type { NextConfig } from "next";

/**
 * Routing model
 * - English is the default locale and lives at the root: /, /privacy, /support …
 *   (stable URLs for App Store Connect).
 * - Dutch lives under /nl: /nl, /nl/privacy …
 * - Internally every page is rendered from app/[locale]/…; the rewrites below map
 *   un-prefixed URLs to the "en" segment so there is one source of truth.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Beta registration store. On Netlify builds this becomes "netlify" (Netlify Blobs)
  // automatically. Locally you can set BETA_STORE=file to test with a JSON file.
  env: {
    BETA_STORE: process.env.BETA_STORE ?? (process.env.NETLIFY === "true" ? "netlify" : ""),
  },
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/admin", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "no-store" }] },
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
  async redirects() {
    // /en/* is an internal path; send visitors to the canonical un-prefixed URL.
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path((?!opengraph-image).*)", destination: "/:path", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/en" },
        {
          // Anything that isn't Dutch, an API route, a Next asset or a file with an extension.
          source: "/:path((?!nl(?:/|$)|en(?:/|$)|api/|admin(?:/|$)|_next/|apple-icon|icon|.*\\..*).+)",
          destination: "/en/:path",
        },
      ],
    };
  },
};

export default nextConfig;
