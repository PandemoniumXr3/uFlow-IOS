/**
 * Site-wide configuration. Everything that depends on decisions not yet made
 * (domain, contact address, TestFlight link, legal entity) comes from env vars,
 * so nothing is invented in code. See README → "Environment variables".
 */

const env = (key: string) => {
  const v = process.env[key];
  return v && v.trim() !== "" ? v.trim() : null;
};

export const site = {
  name: "uFlow",
  url: (env("NEXT_PUBLIC_SITE_URL") ?? "http://localhost:3000").replace(/\/$/, ""),

  /** Public contact address. Required before App Store submission. */
  contactEmail: env("NEXT_PUBLIC_CONTACT_EMAIL"),

  /** Public TestFlight invite link. Add once Apple approves external testing. */
  testflightUrl: env("NEXT_PUBLIC_TESTFLIGHT_URL"),

  /** Legal details — leave empty until confirmed. Shown in privacy/terms when set. */
  legal: {
    entityName: env("NEXT_PUBLIC_LEGAL_ENTITY"),
    kvkNumber: env("NEXT_PUBLIC_KVK_NUMBER"),
    address: env("NEXT_PUBLIC_LEGAL_ADDRESS"),
  },

  /**
   * While true, privacy and terms pages show a "draft" banner and highlight
   * every point that still needs confirmation. Set to "false" only after review.
   */
  legalDraft: env("NEXT_PUBLIC_LEGAL_DRAFT") !== "false",

  /** Hidden until pricing is decided. The component exists; it is not rendered. */
  showPricing: env("NEXT_PUBLIC_SHOW_PRICING") === "true",

  /** Last updated date shown on legal pages. */
  legalUpdated: env("NEXT_PUBLIC_LEGAL_UPDATED") ?? "2026-12-01",
} as const;

export const locales = ["en", "nl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

/** Build a public href for a locale. English has no prefix. */
export function href(locale: Locale, path = "/") {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean || "/";
  return `/${locale}${clean}`;
}

export function absoluteUrl(locale: Locale, path = "/") {
  const p = href(locale, path);
  return p === "/" ? site.url : `${site.url}${p}`;
}

/** Every "Join the beta" button goes straight to the registration form. */
export function betaHref(locale: Locale) {
  return `${href(locale, "/beta")}#register`;
}
