"use client";

import Words from "@/components/ui/Words";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import Accordion, { type QA } from "@/components/shared/Accordion";
import { useModals } from "@/components/modals/ModalProvider";

const ITEMS: QA[] = [
  {
    q: "Will it really replace my support VA?",
    a: "For most stores it handles 60 to 80% of tickets end to end: order status, returns, refunds within your limits, address changes and product questions. The rest arrive as drafts your team approves in a click. Most customers keep one person for the judgment calls and stop hiring for volume.",
  },
  {
    q: "What happens when the agent isn't sure?",
    a: "It doesn't guess. When it's below your confidence threshold, or whenever a rule says so (refunds over $50, chargeback language, VIP customers), it writes a draft, explains its reasoning and flags it for a human. Nothing in a gray area is ever sent on its own.",
  },
  {
    q: "How long does setup take?",
    a: "About an afternoon. Connect your inbox and store with two-click OAuth, point the agent at your help center and policies, and it starts in shadow mode the same night. Most teams turn on their first auto-replies within a week.",
  },
  {
    q: "Will customers know they're talking to AI?",
    a: "That's your call. You can sign replies as your team or add a short AI disclosure. We recommend being transparent and make it a single toggle. Either way, replies are written in your brand voice and customers can always reach a human.",
  },
  {
    q: "Can it issue refunds on its own?",
    a: "Only inside the limits you set, for example up to $50, within 30 days, once per customer. Anything above a limit becomes a draft with a recommended action. Every refund is logged and can be reversed for 24 hours.",
  },
  {
    q: "Which tools does it work with?",
    a: "Gmail, Outlook, Zendesk, Gorgias, Intercom, Help Scout and Front for inboxes; Shopify, WooCommerce and BigCommerce for orders; Stripe, PayPal and Klarna for payments; plus WhatsApp, Instagram, Slack and more. There's a REST API for everything else.",
  },
  {
    q: "Is my customer data used to train AI models?",
    a: "No. Your data is never used to train general-purpose models, ours or anyone else's. It's encrypted in transit and at rest, isolated per workspace, and you can delete it at any time. Details on the Security page.",
  },
];

export default function FAQ() {
  const { openContact } = useModals();
  return (
    <section id="faq" className="day relative scroll-mt-20 border-t border-fg/10 bg-bg py-28 sm:py-36" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-site gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <span className="kicker">FAQ</span>
          </Reveal>
          <div id="faq-title">
            <Words
              className="mt-6 text-[clamp(2.4rem,4.6vw,3.9rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
              segments={[
                { text: "Questions," },
                { text: "answered instantly.", className: "font-serif font-normal italic tracking-[-0.02em]" },
              ]}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[360px] text-[16px] leading-relaxed text-fg/65">
              Still on the fence? Talk to a human. Yes, a real one, with opinions about refund policies.
            </p>
            <Button variant="outline" className="mt-7" arrow onClick={() => openContact("human")}>
              Ask a human
            </Button>
          </Reveal>
        </div>
        <Reveal delay={0.05}>
          <Accordion items={ITEMS} />
        </Reveal>
      </div>
    </section>
  );
}
