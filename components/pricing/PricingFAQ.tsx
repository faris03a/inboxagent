import Accordion, { type QA } from "@/components/shared/Accordion";

const ITEMS: QA[] = [
  {
    q: "What counts as a ticket?",
    a: "One customer conversation, however many messages it takes. Follow-ups in the same thread are free, and so are spam, auto-replies and anything the agent ignores.",
  },
  {
    q: "What happens if I go over my plan?",
    a: "Nothing breaks. We email you at 80% and 100%, then bill extra tickets at $12 per 100 (or $9 on Scale). If you go over two months in a row, we'll suggest the plan that's cheaper for you.",
  },
  {
    q: "Is the free trial really free?",
    a: "Yes. 14 days on the full Growth plan, no credit card, no auto-charge. At the end you pick a plan or your workspace pauses, and your data stays put for 30 days.",
  },
  {
    q: "Do you charge per seat?",
    a: "Never. Invite your whole team, your contractors and your accountant. You pay for volume, not people.",
  },
  {
    q: "Can I switch plans or cancel anytime?",
    a: "Upgrade, downgrade or cancel from settings in two clicks. Monthly plans stop at the end of the month; yearly plans are refunded pro-rata within the first 60 days.",
  },
];

export default function PricingFAQ() {
  return (
    <section className="day border-t border-fg/10 bg-bg py-28 sm:py-36" aria-labelledby="pricing-faq-title">
      <div className="mx-auto grid max-w-site gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <span className="kicker">Billing FAQ</span>
          <h2 id="pricing-faq-title" className="mt-5 text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-none tracking-[-0.045em]">
            The fine print, <span className="font-serif font-normal italic tracking-[-0.02em]">in large print.</span>
          </h2>
        </div>
        <Accordion items={ITEMS} />
      </div>
    </section>
  );
}
