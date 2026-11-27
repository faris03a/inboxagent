"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Words from "@/components/ui/Words";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

// Share of daily tickets by the customer's local hour (typical DTC brand).
const VOLUME = [3.6, 2.6, 2.0, 1.5, 1.2, 1.3, 2.0, 3.2, 4.4, 5.2, 5.6, 5.9, 6.3, 6.0, 5.5, 5.2, 5.0, 5.3, 5.9, 6.6, 7.1, 7.3, 6.6, 5.2];
const SHIFT_START = 9;
const SHIFT_END = 17;
const MAX = Math.max(...VOLUME);
const TOTAL = VOLUME.reduce((a, b) => a + b, 0);
const OFF_HOURS = Math.round(
  (VOLUME.filter((_, h) => h < SHIFT_START || h >= SHIFT_END).reduce((a, b) => a + b, 0) / TOTAL) * 100
);

const STATS = [
  { value: "9h 12m", label: "Median first reply when tickets wait for the morning shift." },
  { value: "$2,400", label: "A month for one full-time support VA, before tools, training and turnover." },
  { value: "3 weeks", label: "To get a new hire fluent in your refund policy. Then they move on." },
];

export default function NightProblem() {
  const [withAgent, setWithAgent] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);
  const inView = useInView(chartRef, { once: true, margin: "0px 0px -15% 0px" });

  return (
    <section className="night relative bg-bg py-28 sm:py-36" aria-labelledby="problem-title">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-20">
          <div>
            <Reveal>
              <span className="kicker inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" /> 02:14 AM · Meanwhile, in your inbox
              </span>
            </Reveal>
            <div id="problem-title">
              <Words
                className="mt-6 text-[clamp(2.4rem,5.6vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
                segments={[
                  { text: "Your customers don't keep" },
                  { text: "office hours.", className: "font-serif font-normal italic tracking-[-0.02em]" },
                ]}
              />
            </div>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[460px] text-[17px] leading-[1.65] text-fg/65">
              Six in ten support emails land while your team is offline. Each one waits until somebody wakes up, and
              every hour it waits turns into refunds, chargebacks and one-star reviews.
            </p>
          </Reveal>
        </div>

        {/* 24-hour chart */}
        <Reveal delay={0.05} className="mt-16 sm:mt-20">
          <div className="rounded-[26px] border border-fg/[0.08] bg-surface/60 p-5 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-[13px] text-muted">When your tickets arrive · 24 hours</div>
                <div className="mt-1.5 min-h-[34px] text-[22px] font-semibold tracking-[-0.03em] sm:text-[26px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={withAgent ? "on" : "off"}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="inline-block"
                    >
                      {withAgent ? (
                        <>
                          <span className="text-accent">100%</span> answered · median reply 14s
                        </>
                      ) : (
                        <>
                          <span className="text-accent">{OFF_HOURS}%</span> wait for the morning
                        </>
                      )}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <div role="radiogroup" aria-label="Coverage" className="relative inline-flex self-start rounded-full border border-fg/10 bg-bg p-1">
                {[
                  { v: false, label: "Your team today" },
                  { v: true, label: "With InboxAgent" },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    role="radio"
                    aria-checked={withAgent === opt.v}
                    onClick={() => setWithAgent(opt.v)}
                    className={cn(
                      "relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300",
                      withAgent === opt.v ? (opt.v ? "text-[#1A0B04]" : "text-bg") : "text-fg/60 hover:text-fg"
                    )}
                  >
                    {withAgent === opt.v && (
                      <motion.span
                        layoutId="coverage-pill"
                        className={cn("absolute inset-0 rounded-full", opt.v ? "bg-accent" : "bg-fg")}
                        transition={{ type: "spring", stiffness: 450, damping: 36 }}
                      />
                    )}
                    <span className="relative">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div ref={chartRef} className="relative mt-10">
              {/* Shift band */}
              <div
                className={cn(
                  "pointer-events-none absolute -top-7 bottom-0 rounded-xl border border-dashed transition-colors duration-500",
                  withAgent ? "border-transparent" : "border-fg/25 bg-fg/[0.03]"
                )}
                style={{
                  left: `calc(${(SHIFT_START / 24) * 100}% - 2px)`,
                  width: `calc(${((SHIFT_END - SHIFT_START) / 24) * 100}% + 2px)`,
                }}
              >
                <span
                  className={cn(
                    "absolute left-1/2 top-1.5 -translate-x-1/2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.14em] transition-opacity duration-500",
                    withAgent ? "opacity-0" : "text-fg/60 opacity-100"
                  )}
                >
                  Your team&apos;s shift · 9 to 5
                </span>
              </div>

              {/* 2:14 AM marker */}
              <div
                className="pointer-events-none absolute -top-7 z-10 hidden -translate-x-1/2 sm:block"
                style={{ left: `${(2.5 / 24) * 100}%` }}
              >
                <span className="whitespace-nowrap rounded-full bg-fg px-2 py-0.5 font-mono text-[10px] text-bg">
                  2:14 AM · &ldquo;Where is my order??&rdquo;
                </span>
              </div>

              <div className="flex h-[220px] items-end gap-[3px] pt-6 sm:h-[260px] sm:gap-[6px]">
                {VOLUME.map((v, h) => {
                  const covered = h >= SHIFT_START && h < SHIFT_END;
                  return (
                    <div key={h} className="relative flex h-full flex-1 items-end">
                      <motion.div
                        className={cn(
                          "w-full origin-bottom rounded-t-[5px] transition-colors duration-500",
                          withAgent ? "bg-accent" : covered ? "bg-fg/70" : "hatch bg-fg/[0.04] ring-1 ring-inset ring-fg/15"
                        )}
                        style={{ height: `${(v / MAX) * 100}%`, transitionDelay: `${h * 18}ms` }}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: inView ? 1 : 0 }}
                        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: inView ? h * 0.025 : 0 }}
                      />
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 flex justify-between font-mono text-[10.5px] text-fg/40">
                <span>12 AM</span>
                <span>6 AM</span>
                <span>12 PM</span>
                <span>6 PM</span>
                <span>11 PM</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[12.5px] text-fg/55">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-fg/70" /> Answered same day
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="hatch h-2.5 w-2.5 rounded-[3px] ring-1 ring-inset ring-fg/25" /> Waiting overnight
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-accent" /> Answered by InboxAgent
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-10 border-t border-fg/10 pt-12 sm:grid-cols-3 sm:gap-8">
          {STATS.map((s, i) => (
            <Reveal key={s.value} delay={i * 0.08}>
              <div className="text-[clamp(2.4rem,4.4vw,3.5rem)] font-semibold leading-none tracking-[-0.05em]">{s.value}</div>
              <p className="mt-4 max-w-[300px] text-[15px] leading-relaxed text-fg/60">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
