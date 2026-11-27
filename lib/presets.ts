import type { BrandKey } from "./brands";

export type PresetCategory = "Commerce" | "Subscriptions" | "Software" | "Services";

export type Preset = {
  id: string;
  name: string;
  category: PresetCategory;
  tagline: string;
  automation: number;
  intents: { label: string; mode: "Auto" | "Draft" }[];
  policies: string[];
  brands: BrandKey[];
  sample: { customer: string; reply: string };
};

export const PRESET_CATEGORIES: ("All" | PresetCategory)[] = ["All", "Commerce", "Subscriptions", "Software", "Services"];

export const PRESETS: Preset[] = [
  {
    id: "dtc",
    name: "DTC Ecommerce",
    category: "Commerce",
    tagline: "Order status, returns, refunds and exchanges for Shopify brands.",
    automation: 72,
    intents: [
      { label: "Where is my order?", mode: "Auto" },
      { label: "Returns & exchanges", mode: "Auto" },
      { label: "Refunds under $50", mode: "Auto" },
      { label: "Address changes", mode: "Auto" },
      { label: "Discount code issues", mode: "Auto" },
      { label: "Refunds over $50", mode: "Draft" },
      { label: "Damaged in transit", mode: "Draft" },
    ],
    policies: ["30-day returns, free exchanges", "Auto-refund up to $50, once per customer", "Escalate on chargeback language"],
    brands: ["shopify", "stripe", "aftership", "gmail"],
    sample: {
      customer: "My order #4471 hasn't moved in 3 days?",
      reply: "Good news — it's with UPS in Columbus and arrives Thursday. Here's live tracking: ups.com/1Z84A0.",
    },
  },
  {
    id: "subscription",
    name: "Subscription Box",
    category: "Subscriptions",
    tagline: "Skips, swaps, pauses and failed payments — with save offers built in.",
    automation: 68,
    intents: [
      { label: "Skip or pause a box", mode: "Auto" },
      { label: "Swap products", mode: "Auto" },
      { label: "Failed payment", mode: "Auto" },
      { label: "Change delivery date", mode: "Auto" },
      { label: "Cancel subscription", mode: "Draft" },
      { label: "Billing dispute", mode: "Draft" },
    ],
    policies: ["Offer a pause before every cancellation", "Retry failed cards after 3 days", "Free swap until the box ships"],
    brands: ["shopify", "stripe", "klarna", "gmail"],
    sample: {
      customer: "Can I skip next month? I'm travelling.",
      reply: "Done — December's box is skipped and you won't be charged. Your next box ships January 8.",
    },
  },
  {
    id: "saas",
    name: "B2B SaaS",
    category: "Software",
    tagline: "Billing, seats, invoices and how-to questions — bugs routed to engineering.",
    automation: 58,
    intents: [
      { label: "Invoice & receipt requests", mode: "Auto" },
      { label: "Seat & plan changes", mode: "Auto" },
      { label: "Password & login help", mode: "Auto" },
      { label: "How-to questions", mode: "Auto" },
      { label: "Bug reports", mode: "Draft" },
      { label: "Refund requests", mode: "Draft" },
    ],
    policies: ["Pro-rate seat changes automatically", "Bugs → Linear ticket + Slack ping", "Refunds always need approval"],
    brands: ["stripe", "intercom", "slack", "notion"],
    sample: {
      customer: "Can I get last quarter's invoices for our accounting team?",
      reply: "Of course — I've emailed all three invoices (July–September) to you and billing@acme.co as PDFs.",
    },
  },
  {
    id: "marketplace",
    name: "Marketplace",
    category: "Commerce",
    tagline: "Buyers, sellers and payouts — with careful handling of disputes.",
    automation: 52,
    intents: [
      { label: "Order status", mode: "Auto" },
      { label: "Payout timing", mode: "Auto" },
      { label: "Listing questions", mode: "Auto" },
      { label: "Seller verification", mode: "Draft" },
      { label: "Buyer–seller dispute", mode: "Draft" },
    ],
    policies: ["Never take sides in disputes automatically", "Payout questions answered from Stripe Connect", "Flag repeat offenders"],
    brands: ["stripe", "zendesk", "slack", "gmail"],
    sample: {
      customer: "When will my payout for last week arrive?",
      reply: "Your $1,284.50 payout was sent Monday and should land in your account by Wednesday.",
    },
  },
  {
    id: "food",
    name: "Food & Beverage",
    category: "Commerce",
    tagline: "Deliveries, allergens and freshness complaints, handled with care.",
    automation: 66,
    intents: [
      { label: "Delivery status", mode: "Auto" },
      { label: "Missing or wrong item", mode: "Auto" },
      { label: "Ingredient questions", mode: "Auto" },
      { label: "Allergen concerns", mode: "Draft" },
      { label: "Quality complaints", mode: "Draft" },
    ],
    policies: ["Missing items refunded instantly", "Allergen answers only from approved specs", "Photos required for quality claims"],
    brands: ["shopify", "whatsapp", "instagram", "stripe"],
    sample: {
      customer: "My box arrived without the oat milk 😕",
      reply: "So sorry! I've refunded the oat milk ($4.50) and added a free one to your next delivery.",
    },
  },
  {
    id: "services",
    name: "Bookings & Services",
    category: "Services",
    tagline: "Bookings, reschedules, cancellations and intake for service businesses.",
    automation: 64,
    intents: [
      { label: "Book an appointment", mode: "Auto" },
      { label: "Reschedule", mode: "Auto" },
      { label: "Pricing questions", mode: "Auto" },
      { label: "Late cancellation", mode: "Draft" },
      { label: "Complaints", mode: "Draft" },
    ],
    policies: ["24-hour free cancellation window", "Offer the next 3 open slots", "Late cancels need approval"],
    brands: ["gmail", "whatsapp", "googledrive", "stripe"],
    sample: {
      customer: "Can I move my Thursday 3pm to Friday?",
      reply: "Sure! Friday has 11:00, 14:30 and 16:00 open — reply with one and it's yours.",
    },
  },
  {
    id: "travel",
    name: "Travel & Experiences",
    category: "Services",
    tagline: "Booking changes, vouchers and weather cancellations by the book.",
    automation: 49,
    intents: [
      { label: "Booking details", mode: "Auto" },
      { label: "Date changes", mode: "Auto" },
      { label: "Voucher questions", mode: "Auto" },
      { label: "Cancellations", mode: "Draft" },
      { label: "Weather & force majeure", mode: "Draft" },
    ],
    policies: ["Free date change up to 7 days out", "Cancellations follow fare rules", "Weather calls go to a human"],
    brands: ["zendesk", "stripe", "whatsapp", "messenger"],
    sample: {
      customer: "Can we push our kayak tour to Sunday?",
      reply: "Done — you're booked for Sunday at 10:00, same group of four. Updated tickets are in your inbox.",
    },
  },
  {
    id: "education",
    name: "Courses & Education",
    category: "Software",
    tagline: "Access issues, certificates, refunds within the window and invoices.",
    automation: 61,
    intents: [
      { label: "Can't access course", mode: "Auto" },
      { label: "Certificate requests", mode: "Auto" },
      { label: "Invoices", mode: "Auto" },
      { label: "Refund within 14 days", mode: "Auto" },
      { label: "Refund after window", mode: "Draft" },
    ],
    policies: ["14-day no-questions refund", "Magic-link resets for access issues", "Bulk licenses go to sales"],
    brands: ["stripe", "helpscout", "slack", "notion"],
    sample: {
      customer: "I finished the course but can't find my certificate.",
      reply: "Congrats on finishing! Your certificate is attached and also saved under Profile → Certificates.",
    },
  },
];
