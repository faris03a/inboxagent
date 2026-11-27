"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Words from "@/components/ui/Words";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const CASES = [
  {
    brand: "Lumen & Co.",
    mark: <span className="font-serif text-[22px] italic">Lumen &amp; Co.</span>,
    kind: "Skincare · Shopify",
    quote:
      "We used to wake up to sixty angry emails. Now we wake up to a summary. InboxAgent closes three out of four tickets before anyone on our team is awake — and our CSAT went up, not down.",
    person: "Priya Raman",
    role: "Founder",
    initials: "PR",
    hue: 20,
    metrics: [
      { v: "74%", l: "of tickets resolved without a human" },
      { v: "14s", l: "median first reply, down from 9 hours" },
      { v: "$4,180", l: "saved every month on support staffing" },
    ],
  },
  {
    brand: "Halcyon",
    mark: <span className="text-[21px] font-black tracking-[-0.06em]">Halcyon</span>,
    kind: "Outdoor gear · 40k orders/mo",
    quote:
      "Black Friday used to mean hiring four temps and praying. This year it meant one person approving drafts with a coffee. The agent handled eleven thousand tickets in a week.",
    person: "Jonas Weber",
    role: "Head of CX",
    initials: "JW",
    hue: 160,
    metrics: [
      { v: "11,204", l: "tickets handled during Black Friday week" },
      { v: "0", l: "seasonal temps hired" },
      { v: "4.8/5", l: "CSAT across automated replies" },
    ],
  },
  {
    brand: "parcel/theory",
    mark: <span className="font-mono text-[16px]">parcel/theory</span>,
    kind: "Shipping SaaS · Stripe",
    quote:
      "It reads Stripe, knows our refund policy better than I do, and escalates exactly the right things. Our two-person support team now spends its day on onboarding calls instead of password resets.",
    person: "Amara Okafor",
    role: "COO",
    initials: "AO",
    hue: 250,
    metrics: [
      { v: "62%", l: "of tickets automated in month one" },
      { v: "3.1×", l: "more onboarding calls per week" },
      { v: "−71%", l: "time to resolution" },
    ],
  },
];

const DURATION = 9000;

export default function Proof() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => setI((n) => (n + 1) % CASES.length), DURATION);
    return () => window.clearTimeout(id);
  }, [i, paused]);

  const c = CASES[i];

  return (
    <section
      className="day relative border-t border-fg/10 bg-bg py-28 sm:py-36"
      aria-labelledby="proof-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <Reveal>
          <span className="kicker">Results</span>
        </Reveal>
        <div id="proof-title">
          <Words
            className="mt-6 max-w-[900px] text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
            segments={[
              { text: "Teams that stopped answering email" },
              { text: "at midnight.", className: "font-serif font-normal italic tracking-[-0.02em]" },
            ]}
          />
        </div>

        <div role="tablist" aria-label="Customer stories" className="mt-14 grid grid-cols-3 border-b border-fg/10">
          {CASES.map((cs, n) => (
            <button
              key={cs.brand}
              type="button"
              role="tab"
              id={`case-tab-${n}`}
              aria-selected={n === i}
              aria-controls="case-panel"
              onClick={() => setI(n)}
              className={cn(
                "relative flex min-h-[64px] items-center justify-center px-2 pb-4 pt-2 transition-colors duration-300 sm:justify-start",
                n === i ? "text-fg" : "text-fg/35 hover:text-fg/70"
              )}
            >
              <span className="scale-[0.8] sm:scale-100">{cs.mark}</span>
              <span className="absolute inset-x-0 -bottom-px h-[2px] bg-fg/0">
                {n === i && (
                  <motion.span
                    key={`${n}-${paused}`}
                    className="absolute inset-y-0 left-0 bg-fg"
                    initial={{ width: paused ? "100%" : "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: paused ? 0 : DURATION / 1000, ease: "linear" }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>

        <div id="case-panel" role="tabpanel" aria-labelledby={`case-tab-${i}`} className="relative mt-12 min-h-[420px] sm:min-h-[360px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={c.brand}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20"
            >
              <figure>
                <blockquote className="font-serif text-[clamp(1.75rem,3.3vw,2.75rem)] leading-[1.15] tracking-[-0.015em]">
                  <span className="text-accent">“</span>
                  {c.quote}
                  <span className="text-accent">”</span>
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3.5">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-full text-[14px] font-medium text-white"
                    style={{ background: `linear-gradient(140deg, hsl(${c.hue} 40% 45%), hsl(${(c.hue + 40) % 360} 35% 30%))` }}
                  >
                    {c.initials}
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold">{c.person}</span>
                    <span className="block text-[13.5px] text-muted">
                      {c.role}, {c.brand} · {c.kind}
                    </span>
                  </span>
                </figcaption>
              </figure>
              <dl className="grid content-start gap-px overflow-hidden rounded-[22px] border border-fg/10 bg-fg/10">
                {c.metrics.map((m) => (
                  <div key={m.l} className="bg-bg px-6 py-5">
                    <dt className="sr-only">{m.l}</dt>
                    <dd className="text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-none tracking-[-0.05em]">{m.v}</dd>
                    <dd className="mt-2 text-[14px] text-fg/60">{m.l}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
