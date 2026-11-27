function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const site = {
  name: "InboxAgent",
  url: resolveSiteUrl(),
  title: "InboxAgent | Wake up to inbox zero",
  tagline: "The AI support agent that works the night shift.",
  description:
    "InboxAgent answers, refunds and resolves around 70% of your customer support tickets on its own. It follows your policies, writes in your brand's voice and works around the clock. Everything else lands as a ready-to-send draft.",
} as const;

export const NAV_LINKS = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/presets", label: "Presets" },
  { href: "/pricing", label: "Pricing" },
  { href: "/security", label: "Security" },
] as const;
