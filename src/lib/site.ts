// Central site config used by metadata, sitemap, robots, and structured data.
// Set NEXT_PUBLIC_SITE_URL in your environment (e.g. Vercel) to your live domain.
// The fallback is only used for local builds — update it if your domain changes.

const rawUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://miracleflow.agency";

// Normalize: no trailing slash.
export const siteUrl = rawUrl.replace(/\/+$/, "");

export const siteConfig = {
  name: "MiracleFlow",
  url: siteUrl,
  // Lead with the outcome, not the tech.
  title: "MiracleFlow | Stop Leaking Leads — Automation for Local Business",
  description:
    "We build websites, Google listings and messaging bots that capture every customer, every time. Booked while you sleep. Live in a week.",
  // Keep these tight and outcome-focused.
  keywords: [
    "local business automation",
    "lead capture automation",
    "missed call text back",
    "Google Business Profile management",
    "SMS booking bot",
    "small business website",
    "appointment automation",
    "Twilio automation agency",
    "n8n automation",
    "AI lead qualification",
  ],
  ogImage: "/logo.png",
  locale: "en_US",
} as const;
