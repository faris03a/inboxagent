export type Tier = {
  id: "starter" | "growth" | "scale";
  name: string;
  monthly: number;
  tickets: number;
  /** price per extra ticket above the included volume */
  overage: number;
  blurb: string;
  highlight?: boolean;
  features: string[];
};

export const ANNUAL_DISCOUNT = 0.2;

export const TIERS: Tier[] = [
  {
    id: "starter",
    name: "Starter",
    monthly: 99,
    tickets: 500,
    overage: 0.12,
    blurb: "For founders still answering support themselves.",
    features: [
      "500 tickets / month",
      "1 inbox (Gmail, Outlook or helpdesk)",
      "Shopify & Stripe actions",
      "Shadow mode & approvals",
      "Email support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    monthly: 399,
    tickets: 5000,
    overage: 0.12,
    blurb: "For brands replacing a support hire.",
    highlight: true,
    features: [
      "5,000 tickets / month",
      "5 inboxes + Instagram & WhatsApp",
      "All 20+ integrations",
      "Custom policies, intents & voice",
      "Slack alerts & morning report",
      "Priority support",
    ],
  },
  {
    id: "scale",
    name: "Scale",
    monthly: 1299,
    tickets: 25000,
    overage: 0.09,
    blurb: "For teams with real volume and a security review.",
    features: [
      "25,000 tickets / month",
      "Unlimited inboxes & brands",
      "SSO / SAML, SCIM & audit export",
      "EU data residency",
      "Dedicated solutions engineer",
      "99.99% uptime SLA",
    ],
  },
];

export const priceFor = (tier: Tier, annual: boolean) =>
  annual ? Math.round(tier.monthly * (1 - ANNUAL_DISCOUNT)) : tier.monthly;

/** Smallest plan whose included volume covers the given monthly tickets. */
export function recommendTier(tickets: number): Tier {
  return TIERS.find((t) => tickets <= t.tickets) ?? TIERS[TIERS.length - 1];
}
