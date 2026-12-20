// Single source of truth for the site's canonical URL and brand identity, so
// metadata, the sitemap, robots.txt, JSON-LD, and OG images all stay in sync.
//
// The production host is www.delegatehq.co: the apex (delegatehq.co) 308-redirects
// to it, so every canonical, sitemap and structured-data URL MUST use www or Google
// sees canonicals that point at a redirecting URL.
// Deliberately NOT read from an env var: a stale NEXT_PUBLIC_SITE_URL on the host
// (it was set to the apex) silently breaks every canonical URL.
export const SITE_URL = "https://www.delegatehq.co";

export const SITE_NAME = "DelegateHQ";

export const SITE_TAGLINE = "Everything, handled.";

export const SITE_DESCRIPTION =
  "DelegateHQ is an AI operations agency. We deploy vertically specialized AI agent teams that run support, onboarding, documentation, content and customer success for bootstrapped SaaS and 10 other industries.";

// Optional public identity details. Set these in the host's env vars to have them
// published in structured data (strong legitimacy / entity signals). Unset = omitted.
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "prabhu@delegatehq.co";
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "";
// Comma-separated profile URLs (LinkedIn, X, GitHub, Crunchbase, ...).
export const SAME_AS = (process.env.NEXT_PUBLIC_SAME_AS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

// Optional legal identity, shown on Contact/Privacy/Terms only when set.
export const LEGAL_ENTITY = process.env.NEXT_PUBLIC_LEGAL_ENTITY || "";
export const BUSINESS_ADDRESS = process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || "";
export const LEGAL_UPDATED = "December 20, 2026";

// Founder identity, published on /about and in Person schema.
export const FOUNDER = {
  name: "Prabhu Barik",
  jobTitle: "Founder",
  email: "prabhu@delegatehq.co",
  linkedin: "https://www.linkedin.com/in/prabhu-barik/",
  github: "https://github.com/prabhu-01",
};
