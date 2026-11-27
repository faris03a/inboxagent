"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import Words from "@/components/ui/Words";
import Reveal from "@/components/ui/Reveal";
import RollingNumber from "@/components/ui/RollingNumber";
import { Eye, History } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import { fmt } from "@/lib/format";

type Mode = "auto" | "draft" | "off";

const INTENTS: { id: string; label: string; share: number; mode: Mode }[] = [
  { id: "wismo", label: "Where is my order?", share: 22, mode: "auto" },
  { id: "returns", label: "Returns & exchanges", share: 12, mode: "auto" },
  { id: "product", label: "Product & sizing questions", share: 10, mode: "auto" },
  { id: "refund-small", label: "Refunds under $50", share: 9, mode: "auto" },
  { id: "subscription", label: "Skip or pause a subscription", share: 8, mode: "auto" },
  { id: "address", label: "Address changes", share: 5, mode: "auto" },
  { id: "discount", label: "Discount code problems", share: 4, mode: "auto" },
  { id: "refund-large", label: "Refunds over $50", share: 7, mode: "draft" },
  { id: "wholesale", label: "Wholesale & partnerships", share: 5, mode: "draft" },
  { id: "dispute", label: "Chargebacks & disputes", share: 3, mode: "draft" },
  { id: "other", label: "Everything else", share: 14, mode: "draft" },
  { id: "legal", label: "Legal or press", share: 1, mode: "off" },
];

const MONTHLY_TICKETS = 2000;
const HANDLE_MIN = 6;

const MODES: { id: Mode; label: string }[] = [
  { id: "auto", label: "Auto" },
  { id: "draft", label: "Draft" },
  { id: "off", label: "Off" },
];

export default function ControlPanel() {
  const [modes, setModes] = useState<Record<string, Mode>>(() =>
    Object.fromEntries(INTENTS.map((i) => [i.id, i.mode]))
  );
  const [shadow, setShadow] = useState(false);

  const effective = (id: string): Mode => (shadow && modes[id] === "auto" ? "draft" : modes[id]);

  const metrics = useMemo(() => {
    let auto = 0;
    let draft = 0;
    let off = 0;
    for (const i of INTENTS) {
      const m = shadow && modes[i.id] === "auto" ? "draft" : modes[i.id];
      if (m === "auto") auto += i.share;
      else if (m === "draft") draft += i.share;
      else off += i.share;
    }
    const autoTickets = (MONTHLY_TICKETS * auto) / 100;
    const draftTickets = (MONTHLY_TICKETS * draft) / 100;
    const minutesSaved = autoTickets * HANDLE_MIN + draftTickets * (HANDLE_MIN / 2);
    return {
      auto,
      hoursPerWeek: Math.round(minutesSaved / 60 / 4.33),
      forYou: Math.round(draftTickets + (MONTHLY_TICKETS * off) / 100),
    };
  }, [modes, shadow]);

  return (
    <section id="autopilot" className="day relative scroll-mt-20 bg-bg py-28 sm:py-36" aria-labelledby="autopilot-title">
      <div className="mx-auto grid max-w-site gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <span className="kicker">You set the leash</span>
          </Reveal>
          <div id="autopilot-title">
            <Words
              className="mt-6 text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
              segments={[
                { text: "Autopilot where it's safe." },
                { text: "A human where it isn't.", className: "font-serif font-normal italic tracking-[-0.02em]" },
              ]}
            />
          </div>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[460px] text-[17px] leading-[1.65] text-fg/65">
              Choose, per type of ticket, whether the agent sends on its own, drafts for your approval, or stays out of
              it. Start everything in shadow mode and promote intents as you build trust. Try it:
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-fg/10 pt-8">
              <div>
                <dt className="text-[12.5px] text-muted">Automated</dt>
                <dd className="mt-2 text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.05em] text-accent">
                  <RollingNumber value={metrics.auto} format={(n) => `${n}%`} />
                </dd>
              </div>
              <div>
                <dt className="text-[12.5px] text-muted">Hours back / week</dt>
                <dd className="mt-2 text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.05em]">
                  <RollingNumber value={metrics.hoursPerWeek} />
                </dd>
              </div>
              <div>
                <dt className="text-[12.5px] text-muted">Left for you / mo</dt>
                <dd className="mt-2 text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.05em]">
                  <RollingNumber value={metrics.forYou} format={fmt} />
                </dd>
              </div>
            </dl>
            <p className="mt-4 font-mono text-[11px] text-muted">
              Based on {fmt(MONTHLY_TICKETS)} tickets a month · {HANDLE_MIN} min average handle time
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.05}>
          <div className="overflow-hidden rounded-[26px] border border-fg/10 bg-raised shadow-[0_1px_2px_rgba(0,0,0,.04),0_30px_60px_-30px_rgba(20,20,22,.25)]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-fg/10 px-5 py-4 sm:px-6">
              <div>
                <div className="text-[15px] font-semibold tracking-[-0.01em]">Autopilot rules</div>
                <div className="mt-0.5 text-[12.5px] text-muted">Fernhill · applies to all inboxes</div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={shadow}
                onClick={() => setShadow((s) => !s)}
                className="group inline-flex items-center gap-3 rounded-full border border-fg/10 py-1.5 pl-3 pr-1.5 text-[13px] font-medium transition-colors hover:border-fg/25"
              >
                <Eye size={15} className="text-fg/60" />
                Shadow mode
                <span
                  className={cn(
                    "relative h-6 w-10 rounded-full transition-colors duration-300",
                    shadow ? "bg-ink" : "bg-fg/15"
                  )}
                >
                  <motion.span
                    className="absolute top-1 h-4 w-4 rounded-full bg-white shadow"
                    animate={{ left: shadow ? 20 : 4 }}
                    transition={{ type: "spring", stiffness: 600, damping: 35 }}
                  />
                </span>
              </button>
            </div>

            <motion.div
              initial={false}
              animate={{ height: shadow ? "auto" : 0, opacity: shadow ? 1 : 0 }}
              className="overflow-hidden"
            >
              <p className="bg-ink px-6 py-3 text-[13px] text-paper/80">
                <span className="font-medium text-paper">Shadow mode is on.</span> The agent drafts every reply and sends
                nothing. Compare its drafts with your team&apos;s answers for a week.
              </p>
            </motion.div>

            <ul className="divide-y divide-fg/[0.07]">
              {INTENTS.map((intent) => {
                const current = effective(intent.id);
                const locked = shadow && modes[intent.id] === "auto";
                return (
                  <li key={intent.id} className="flex items-center gap-3 px-5 py-3 sm:gap-4 sm:px-6">
                    <div className="min-w-0 flex-1">
                      <div className="text-[14px] font-medium leading-snug sm:truncate sm:text-[14.5px]">{intent.label}</div>
                      <div className="mt-1 flex items-center gap-2">
                        <div className="h-1 w-16 overflow-hidden rounded-full bg-fg/[0.08] sm:w-24">
                          <div
                            className={cn(
                              "h-full rounded-full transition-colors duration-300",
                              current === "auto" ? "bg-accent" : current === "draft" ? "bg-fg/50" : "bg-fg/15"
                            )}
                            style={{ width: `${(intent.share / 22) * 100}%` }}
                          />
                        </div>
                        <span className="whitespace-nowrap font-mono text-[10.5px] text-muted">
                          {intent.share}%<span className="hidden sm:inline"> of volume</span>
                        </span>
                      </div>
                    </div>
                    <div
                      role="radiogroup"
                      aria-label={`Mode for ${intent.label}`}
                      className="relative grid shrink-0 grid-cols-3 rounded-full bg-fg/[0.05] p-[3px]"
                    >
                      {MODES.map((m) => {
                        const selected = current === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            disabled={shadow && m.id === "auto"}
                            onClick={() => setModes((prev) => ({ ...prev, [intent.id]: m.id }))}
                            className={cn(
                              "relative h-8 w-[46px] rounded-full text-[12px] font-medium transition-colors duration-200 disabled:cursor-not-allowed sm:w-[60px] sm:text-[12.5px]",
                              selected
                                ? m.id === "auto"
                                  ? "text-[#1A0B04]"
                                  : m.id === "draft"
                                    ? "text-paper"
                                    : "text-fg"
                                : "text-fg/45 hover:text-fg/80 disabled:hover:text-fg/45"
                            )}
                          >
                            {selected && (
                              <motion.span
                                layoutId={`seg-${intent.id}`}
                                className={cn(
                                  "absolute inset-0 rounded-full",
                                  locked
                                    ? "bg-ink/70"
                                    : m.id === "auto"
                                      ? "bg-accent"
                                      : m.id === "draft"
                                        ? "bg-ink"
                                        : "bg-raised shadow-[0_1px_3px_rgba(0,0,0,.15)]"
                                )}
                                transition={{ type: "spring", stiffness: 500, damping: 38 }}
                              />
                            )}
                            <span className="relative">{m.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="flex items-center gap-2 border-t border-fg/10 bg-fg/[0.02] px-6 py-3.5 font-mono text-[11px] text-muted">
              <History size={13} /> Changes apply instantly · every agent action is logged and reversible
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
