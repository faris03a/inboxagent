"use client";

import { motion } from "framer-motion";
import { useId, useState, type CSSProperties } from "react";
import Words from "@/components/ui/Words";
import Reveal from "@/components/ui/Reveal";
import RollingNumber from "@/components/ui/RollingNumber";
import Button from "@/components/ui/Button";
import { useModals } from "@/components/modals/ModalProvider";
import { fmt, usd } from "@/lib/format";
import { recommendTier } from "@/lib/pricing";

const AUTOMATION = 0.7;

function Slider({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (n: number) => void;
}) {
  const id = useId();
  const fill = `${((value - min) / (max - min)) * 100}%`;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[14.5px] text-fg/70">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-[15px] font-medium tabular-nums">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range mt-3"
        style={{ "--fill": fill } as CSSProperties}
      />
    </div>
  );
}

export default function ROI() {
  const { openSignup } = useModals();
  const [tickets, setTickets] = useState(2000);
  const [rate, setRate] = useState(12);
  const [aht, setAht] = useState(6);

  const tier = recommendTier(tickets);
  const today = (tickets * aht * rate) / 60;
  const humanLeft = (tickets * (1 - AUTOMATION) * (aht / 2) * rate) / 60;
  const withAgent = tier.monthly + humanLeft;
  const savings = Math.max(0, today - withAgent);
  const hours = (tickets * aht - tickets * (1 - AUTOMATION) * (aht / 2)) / 60;
  const scale = Math.max(today, withAgent);

  return (
    <section id="roi" className="day relative scroll-mt-20 border-t border-fg/10 bg-bg py-28 sm:py-36" aria-labelledby="roi-title">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="max-w-[780px]">
          <Reveal>
            <span className="kicker">ROI calculator</span>
          </Reveal>
          <div id="roi-title">
            <Words
              className="mt-6 text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
              segments={[
                { text: "What is your night shift" },
                { text: "costing you?", className: "font-serif font-normal italic tracking-[-0.02em]" },
              ]}
            />
          </div>
        </div>

        <Reveal delay={0.05} className="mt-14">
          <div className="grid overflow-hidden rounded-[28px] border border-fg/10 bg-raised lg:grid-cols-[1fr_1.1fr]">
            <div className="space-y-9 p-6 sm:p-10">
              <Slider
                label="Tickets per month"
                value={tickets}
                min={200}
                max={20000}
                step={100}
                display={fmt(tickets)}
                onChange={setTickets}
              />
              <Slider
                label="What a support hour costs you"
                value={rate}
                min={6}
                max={45}
                step={1}
                display={`$${rate}/h`}
                onChange={setRate}
              />
              <Slider
                label="Minutes per ticket"
                value={aht}
                min={2}
                max={15}
                step={1}
                display={`${aht} min`}
                onChange={setAht}
              />
              <p className="border-t border-fg/10 pt-6 text-[13px] leading-relaxed text-muted">
                Assumes InboxAgent resolves 70% of tickets on its own and the remaining drafts take your team half the
                usual time. Plan picked automatically for your volume.
              </p>
            </div>

            <div className="night flex flex-col bg-bg p-6 text-fg sm:p-10">
              <div className="flex items-center justify-between">
                <span className="kicker">You keep every month</span>
                <span className="rounded-full border border-fg/10 px-3 py-1 font-mono text-[11px] text-fg/70">
                  {tier.name} plan · {usd(tier.monthly)}/mo
                </span>
              </div>
              <div className="mt-5 text-[clamp(3.4rem,8vw,6rem)] font-semibold leading-none tracking-[-0.055em] text-accent">
                <RollingNumber value={Math.round(savings)} format={usd} />
              </div>
              <p className="mt-3 text-[15px] text-fg/60">
                That&apos;s <span className="text-fg">{usd(savings * 12)}</span> a year and{" "}
                <span className="text-fg">{fmt(hours)} hours</span> of your team&apos;s month back.
              </p>
              {savings === 0 && (
                <p className="mt-3 text-[13.5px] text-warn">
                  At this volume you win on reply time more than on cost — still worth it at 2 AM.
                </p>
              )}

              <div className="mt-10 space-y-4">
                {[
                  { label: "Today", value: today, tone: "bg-fg/25" },
                  { label: "With InboxAgent", value: withAgent, tone: "bg-accent" },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="mb-2 flex justify-between text-[13.5px]">
                      <span className="text-fg/70">{row.label}</span>
                      <span className="font-mono tabular-nums">{usd(row.value)}/mo</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-fg/[0.06]">
                      <motion.div
                        className={`h-full rounded-full ${row.tone}`}
                        initial={false}
                        animate={{ width: `${Math.max(2, (row.value / scale) * 100)}%` }}
                        transition={{ type: "spring", stiffness: 120, damping: 22 }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-auto pt-10">
                <Button arrow size="lg" className="w-full sm:w-auto" onClick={() => openSignup({ plan: tier.name })}>
                  Start saving with {tier.name}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
