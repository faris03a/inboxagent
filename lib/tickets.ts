import type { BrandKey } from "./brands";

export type StepIcon = "intent" | "policy" | "warn" | "draft" | "brand";

export type AgentStep = {
  icon: StepIcon;
  brand?: BrandKey;
  label: string;
  detail: string;
  tone?: "ok" | "warn";
};

export type Ticket = {
  id: string;
  name: string;
  initials: string;
  hue: number;
  channel: "Email" | "Instagram" | "WhatsApp";
  subject: string;
  message: string;
  order: string;
  /** minutes after the console's start time when this ticket gets picked up */
  minute: number;
  steps: AgentStep[];
  reply: string;
  outcome: "resolved" | "draft";
  seconds: number;
  refund?: number;
};

/** The scripted night shift the hero console plays on loop. */
export const TICKETS: Ticket[] = [
  {
    id: "t1",
    name: "Sarah Kim",
    initials: "SK",
    hue: 205,
    channel: "Email",
    subject: "Where is my order??",
    message:
      "Hi! I ordered the Ridge daypack last Monday (#4471) and tracking hasn't moved in 3 days. I need it for a trip on Saturday — can you check?",
    order: "#4471",
    minute: 0,
    steps: [
      { icon: "intent", label: "Intent: order status", detail: "WISMO · 98% confidence" },
      { icon: "brand", brand: "shopify", label: "Found order #4471", detail: "Shipped Tue · UPS 1Z84A0…" },
      { icon: "brand", brand: "aftership", label: "Checked live tracking", detail: "Columbus, OH · arrives Thu" },
      { icon: "policy", label: "Arrives before Saturday", detail: "No credit needed · auto-reply allowed", tone: "ok" },
    ],
    reply:
      "Hi Sarah! Good news — your Ridge daypack is with UPS in Columbus and arrives Thursday, two days before your trip. Live tracking: ups.com/1Z84A0. I'll keep an eye on it for you. — Maya, Fernhill",
    outcome: "resolved",
    seconds: 12,
  },
  {
    id: "t2",
    name: "Daniel Ortiz",
    initials: "DO",
    hue: 28,
    channel: "Email",
    subject: "Strap snapped after 2 uses",
    message: "The strap on my canvas tote snapped after two uses. Pretty disappointed for a $42 bag, honestly.",
    order: "#4398",
    minute: 6,
    steps: [
      { icon: "intent", label: "Intent: damaged item", detail: "Refund request · 96% confidence" },
      { icon: "brand", brand: "shopify", label: "Found order #4398", detail: "Canvas tote · $42.00 · delivered 9 days ago" },
      { icon: "policy", label: "Refunds ≤ $50 within 30 days", detail: "Auto-approve · no return needed", tone: "ok" },
      { icon: "brand", brand: "stripe", label: "Refunded $42.00", detail: "Visa •• 4242 · 3–5 business days" },
    ],
    reply:
      "Daniel, I'm sorry — a strap should never give out after two uses. I've refunded the full $42.00 to your Visa (3–5 days to show up), and there's no need to send the tote back. — Maya, Fernhill",
    outcome: "resolved",
    seconds: 16,
    refund: 42,
  },
  {
    id: "t3",
    name: "Priya Nair",
    initials: "PN",
    hue: 330,
    channel: "Instagram",
    subject: "Swap for a size M?",
    message: "hi! can i swap my trail jacket for a medium? the small is a bit tight in the shoulders",
    order: "#4502",
    minute: 13,
    steps: [
      { icon: "intent", label: "Intent: exchange", detail: "Size swap · 97% confidence" },
      { icon: "brand", brand: "shopify", label: "Found order #4502", detail: "Trail jacket · S · M in stock (14)" },
      { icon: "policy", label: "Exchanges within 30 days", detail: "Free · prepaid return label", tone: "ok" },
      { icon: "brand", brand: "shopify", label: "Exchange created", detail: "Size M reserved · label emailed" },
    ],
    reply:
      "Hi Priya! Done — a medium is reserved for you and a prepaid return label is in your inbox. Drop the small at any UPS point and we'll ship the M the same day. — Maya, Fernhill",
    outcome: "resolved",
    seconds: 11,
  },
  {
    id: "t4",
    name: "Tom Becker",
    initials: "TB",
    hue: 150,
    channel: "Email",
    subject: "Wrong address!!",
    message:
      "I just realised I used my old address on order #4520. It should be 18 Kestrel Road, Leeds LS6 2AB. Please tell me it hasn't shipped!",
    order: "#4520",
    minute: 19,
    steps: [
      { icon: "intent", label: "Intent: address change", detail: "Urgent · 99% confidence" },
      { icon: "brand", brand: "shopify", label: "Found order #4520", detail: "Unfulfilled · ships at 9:00 AM" },
      { icon: "policy", label: "Unfulfilled orders can be edited", detail: "Address verified · auto-update allowed", tone: "ok" },
      { icon: "brand", brand: "shopify", label: "Shipping address updated", detail: "18 Kestrel Road, Leeds LS6 2AB" },
    ],
    reply:
      "Hi Tom — caught it in time! Order #4520 will now ship to 18 Kestrel Road, Leeds LS6 2AB this morning. Tracking lands in your inbox as soon as it leaves us. — Maya, Fernhill",
    outcome: "resolved",
    seconds: 9,
  },
  {
    id: "t5",
    name: "Rachel Moore",
    initials: "RM",
    hue: 0,
    channel: "Email",
    subject: "Final warning",
    message:
      "This is the third time I'm asking. If I don't get a refund for order #4415 ($186) today, I'm filing a chargeback with my bank.",
    order: "#4415",
    minute: 27,
    steps: [
      { icon: "intent", label: "Intent: refund · dispute risk", detail: "Frustrated · 3rd contact · 94%" },
      { icon: "brand", brand: "shopify", label: "Found order #4415", detail: "$186.00 · 2 earlier messages" },
      { icon: "warn", label: "Above your $50 auto-refund limit", detail: "Chargeback language → needs a human", tone: "warn" },
      { icon: "draft", label: "Drafted reply · flagged urgent", detail: "Waiting for your approval", tone: "warn" },
    ],
    reply:
      "Rachel, I'm sorry you've had to chase us three times — that's on us, not you. I've escalated your $186 refund for order #4415 and a teammate will confirm it first thing this morning.",
    outcome: "draft",
    seconds: 14,
  },
];

/** Already-handled tickets that sit at the bottom of the queue for context. */
export const EARLIER = [
  { id: "e1", name: "Marcus Lee", initials: "ML", hue: 260, subject: "Discount code not working", minute: -15 },
  { id: "e2", name: "Ana Pereira", initials: "AP", hue: 95, subject: "Do you ship to Canada?", minute: -29 },
  { id: "e3", name: "Jordan Wu", initials: "JW", hue: 185, subject: "Cancel order #4409", minute: -42 },
];

/** Overnight log for the sunrise sequence (minutes since midnight). */
export const NIGHT_LOG: { minute: number; text: string; draft?: boolean }[] = [
  { minute: 141, text: "Tracking sent · #4471" },
  { minute: 147, text: "Refunded $42.00 · #4398" },
  { minute: 158, text: "Exchange created · #4502" },
  { minute: 166, text: "Address updated · #4520" },
  { minute: 175, text: "Drafted for you · chargeback threat", draft: true },
  { minute: 189, text: "Discount code fixed · #4533" },
  { minute: 204, text: "Answered · ships to Canada?" },
  { minute: 222, text: "Subscription skipped · #3381" },
  { minute: 238, text: "Refunded $18.90 · #4541" },
  { minute: 254, text: "Drafted for you · $240 damaged parcel", draft: true },
  { minute: 268, text: "Tracking sent · #4546" },
  { minute: 291, text: "Answered · sizing question" },
  { minute: 314, text: "Return label sent · #4550" },
  { minute: 338, text: "Drafted for you · wholesale inquiry", draft: true },
  { minute: 362, text: "Tracking sent · #4558" },
  { minute: 389, text: "Address updated · #4561" },
  { minute: 412, text: "Answered · gift wrapping?" },
];
