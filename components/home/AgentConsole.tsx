"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import BrandIcon from "@/components/ui/BrandIcon";
import RollingNumber from "@/components/ui/RollingNumber";
import Stamp from "@/components/ui/Stamp";
import { Alert, Check, Mail, Pencil, Search, Shield, Spinner } from "@/components/ui/Icon";
import { EARLIER, TICKETS, type AgentStep, type Ticket } from "@/lib/tickets";
import { clock, usdCents } from "@/lib/format";
import { cn } from "@/lib/cn";

const START = 2 * 60 + 13; // 02:13 AM
const EASE = [0.16, 1, 0.3, 1] as const;

type Finished = Record<string, { minute: number; outcome: Ticket["outcome"] }>;

function Avatar({ initials, hue, size = 32 }: { initials: string; hue: number; size?: number }) {
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full font-medium text-white/90"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(140deg, hsl(${hue} 45% 42%), hsl(${(hue + 30) % 360} 40% 28%))`,
      }}
    >
      {initials}
    </span>
  );
}

function StepIcon({ step }: { step: AgentStep }) {
  const cls = "grid h-7 w-7 shrink-0 place-items-center rounded-lg border";
  if (step.icon === "brand" && step.brand)
    return (
      <span className={cn(cls, "border-white/10 bg-white/[0.04]")}>
        <BrandIcon brand={step.brand} size={14} color={step.brand === "shopify" ? "brand" : "current"} className="text-fg/80" />
      </span>
    );
  if (step.icon === "intent")
    return (
      <span className={cn(cls, "border-white/10 bg-white/[0.04] text-fg/70")}>
        <Search size={14} />
      </span>
    );
  if (step.icon === "policy")
    return (
      <span className={cn(cls, "border-ok/25 bg-ok/10 text-ok")}>
        <Shield size={14} />
      </span>
    );
  if (step.icon === "warn")
    return (
      <span className={cn(cls, "border-warn/25 bg-warn/10 text-warn")}>
        <Alert size={14} />
      </span>
    );
  return (
    <span className={cn(cls, "border-warn/25 bg-warn/10 text-warn")}>
      <Pencil size={14} />
    </span>
  );
}

export default function AgentConsole() {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { margin: "-5% 0px -5% 0px" });
  const reduce = useReducedMotion();
  const [pageVisible, setPageVisible] = useState(true);

  const [idx, setIdx] = useState(0);
  const [shown, setShown] = useState(0);
  const [typed, setTyped] = useState(0);
  const [done, setDone] = useState(false);
  const [loop, setLoop] = useState(0);
  const [finished, setFinished] = useState<Finished>({});

  useEffect(() => {
    const onVis = () => setPageVisible(document.visibilityState === "visible");
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Reduced motion: show one fully resolved ticket, no loop.
  useEffect(() => {
    if (!reduce) return;
    setIdx(1);
    setShown(TICKETS[1].steps.length);
    setTyped(TICKETS[1].reply.length);
    setDone(true);
  }, [reduce]);

  const ticket = TICKETS[idx];
  const minuteNow = START + ((loop * 31) % 240) + ticket.minute;
  const running = inView && pageVisible && !reduce;

  useEffect(() => {
    if (!running) return;
    let id: number;
    if (shown < ticket.steps.length) {
      id = window.setTimeout(() => setShown((s) => s + 1), shown === 0 ? 1100 : 750);
    } else if (typed < ticket.reply.length) {
      id = window.setTimeout(() => setTyped((n) => Math.min(ticket.reply.length, n + 2)), 18);
    } else if (!done) {
      id = window.setTimeout(() => {
        setDone(true);
        setFinished((f) => ({ ...f, [ticket.id]: { minute: minuteNow, outcome: ticket.outcome } }));
      }, 450);
    } else {
      id = window.setTimeout(() => {
        const next = (idx + 1) % TICKETS.length;
        if (next === 0) {
          setLoop((l) => l + 1);
          setFinished({});
        }
        setIdx(next);
        setShown(0);
        setTyped(0);
        setDone(false);
      }, 2800);
    }
    return () => window.clearTimeout(id);
  }, [running, idx, shown, typed, done, ticket, minuteNow]);

  const stats = useMemo(() => {
    const done = Object.entries(finished);
    const resolved = done.filter(([, f]) => f.outcome === "resolved").length;
    const drafts = done.filter(([, f]) => f.outcome === "draft").length;
    const refunded = TICKETS.filter((t) => t.refund && finished[t.id]).reduce((s, t) => s + (t.refund ?? 0), 0);
    return {
      resolved: 38 + loop * 4 + resolved,
      drafts: 2 + loop + drafts,
      refunded: 144.4 + loop * 42 + refunded,
    };
  }, [finished, loop]);

  const queue = useMemo(() => {
    const active = !done ? [TICKETS[idx]] : [];
    const waiting = TICKETS.filter((t, i) => i !== idx && !finished[t.id] && i > idx);
    const handled = TICKETS.filter((t) => finished[t.id]).sort(
      (a, b) => finished[b.id].minute - finished[a.id].minute
    );
    return { active, waiting, handled };
  }, [idx, done, finished]);

  const open = queue.active.length + queue.waiting.length;
  const { hm, ampm } = clock(minuteNow);
  const isDraft = ticket.outcome === "draft";

  return (
    <div
      ref={rootRef}
      className="night relative overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#0C0D12] text-fg shadow-[0_50px_120px_-40px_rgba(0,0,0,.9),0_0_0_1px_rgba(255,255,255,.02)_inset]"
      aria-label="Live demo: InboxAgent resolving support tickets overnight"
      role="img"
    >
      {/* Title bar */}
      <div className="flex h-11 items-center justify-between border-b border-white/[0.07] bg-white/[0.015] px-4">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[12px] text-fg/55 sm:flex">
          <span className="font-medium text-fg/80">Fernhill Support</span>
          <span className="text-fg/25">/</span>
          <span>Night shift</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11.5px] tabular-nums text-fg/60">
            {hm} <span className="text-fg/35">{ampm}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/[0.12] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-accent">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Live
          </span>
        </div>
      </div>

      <div className="grid md:h-[540px] md:grid-cols-[264px_1fr] xl:grid-cols-[272px_1fr_232px]">
        {/* Queue */}
        <aside className="hidden min-h-0 flex-col border-r border-white/[0.07] md:flex">
          <div className="flex items-center justify-between px-4 pb-2 pt-4">
            <span className="text-[13px] font-semibold">Inbox</span>
            <span className="rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[10.5px] text-fg/60">
              {open} open
            </span>
          </div>
          <ul className="min-h-0 flex-1 space-y-0.5 overflow-hidden px-2 pb-2">
            {[...queue.active, ...queue.waiting, ...queue.handled].map((t) => {
              const active = t.id === ticket.id && !done;
              const f = finished[t.id];
              return (
                <motion.li
                  key={`${t.id}-${loop}`}
                  layout
                  transition={{ layout: { duration: 0.6, ease: EASE } }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={cn(
                    "relative flex gap-2.5 rounded-xl px-2.5 py-2.5",
                    active ? "bg-white/[0.06]" : "opacity-90"
                  )}
                >
                  {active && <span className="absolute left-0 top-3 h-6 w-[2px] rounded-full bg-accent" />}
                  <Avatar initials={t.initials} hue={t.hue} size={28} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className={cn("truncate text-[12.5px]", f ? "text-fg/55" : "font-medium text-fg/90")}>{t.name}</span>
                      <span className="shrink-0 font-mono text-[10px] text-fg/35">
                        {f ? clock(f.minute).hm : active ? "now" : "new"}
                      </span>
                    </div>
                    <div className={cn("mt-0.5 truncate text-[12px]", f ? "text-fg/40" : "text-fg/65")}>{t.subject}</div>
                    <div className="mt-1.5">
                      {active ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-accent">
                          <Spinner size={10} /> Working
                        </span>
                      ) : f?.outcome === "draft" ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-warn">
                          <Pencil size={10} /> Needs you
                        </span>
                      ) : f ? (
                        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ok">
                          <Check size={10} /> Resolved
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-fg/45">
                          <span className="h-1.5 w-1.5 rounded-full bg-fg/50" /> {t.channel}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.li>
              );
            })}
            {EARLIER.map((t) => (
              <li key={t.id} className="flex gap-2.5 rounded-xl px-2.5 py-2.5 opacity-60">
                <Avatar initials={t.initials} hue={t.hue} size={28} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[12.5px] text-fg/55">{t.name}</span>
                    <span className="shrink-0 font-mono text-[10px] text-fg/30">{clock(START + t.minute).hm}</span>
                  </div>
                  <div className="mt-0.5 truncate text-[12px] text-fg/40">{t.subject}</div>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        {/* Thread */}
        <section className="relative flex min-h-[600px] min-w-0 flex-col md:min-h-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${ticket.id}-${loop}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="flex min-h-0 flex-1 flex-col"
            >
              <header className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar initials={ticket.initials} hue={ticket.hue} size={34} />
                  <div className="min-w-0">
                    <div className="truncate text-[13.5px] font-semibold">{ticket.subject}</div>
                    <div className="truncate text-[12px] text-fg/50">
                      {ticket.name} · via {ticket.channel} · {ticket.order}
                    </div>
                  </div>
                </div>
                <span
                  className={cn(
                    "hidden shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] sm:inline-flex",
                    done
                      ? isDraft
                        ? "bg-warn/10 text-warn"
                        : "bg-ok/10 text-ok"
                      : "bg-accent/10 text-accent"
                  )}
                >
                  {done ? (isDraft ? <Pencil size={11} /> : <Check size={11} />) : <Spinner size={11} />}
                  {done ? (isDraft ? "Needs approval" : `Resolved in ${ticket.seconds}s`) : "Agent working"}
                </span>
              </header>

              <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden px-4 py-4 sm:px-5">
                <div className="max-w-[92%] rounded-2xl rounded-tl-md bg-white/[0.045] px-4 py-3 text-[13.5px] leading-[1.55] text-fg/85">
                  {ticket.message}
                </div>

                <ol className="space-y-2" aria-label="Agent steps">
                  {ticket.steps.map((step, i) => (
                    <motion.li
                      key={step.label}
                      initial={false}
                      animate={i < shown ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 8, filter: "blur(4px)" }}
                      transition={{ duration: 0.5, ease: EASE }}
                      className="flex items-center gap-3"
                    >
                      <StepIcon step={step} />
                      <div className="min-w-0 flex-1">
                        <div className={cn("truncate text-[12.5px] font-medium", step.tone === "warn" ? "text-warn" : "text-fg/90")}>
                          {step.label}
                        </div>
                        <div className="truncate font-mono text-[10.5px] text-fg/45">{step.detail}</div>
                      </div>
                      {i < shown && step.tone !== "warn" && <Check size={13} className="shrink-0 text-fg/35" />}
                    </motion.li>
                  ))}
                </ol>

                <motion.div
                  initial={false}
                  animate={shown >= ticket.steps.length ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className={cn(
                    "relative mt-auto rounded-2xl border p-4",
                    isDraft ? "border-warn/25 bg-warn/[0.05]" : "border-white/[0.09] bg-white/[0.025]"
                  )}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg/45">
                      <Mail size={12} /> {isDraft ? "Draft · for your approval" : "Reply · Maya (AI) · Fernhill voice"}
                    </span>
                  </div>
                  <p className="min-h-[84px] text-[13px] leading-[1.6] text-fg/85">
                    {ticket.reply.slice(0, typed)}
                    {typed < ticket.reply.length && shown >= ticket.steps.length && (
                      <span className="ml-px inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-blink bg-accent" />
                    )}
                  </p>
                  <AnimatePresence>
                    {done && (
                      <motion.div
                        className="absolute -top-5 right-3 sm:right-5"
                        exit={{ opacity: 0, transition: { duration: 0.2 } }}
                      >
                        <Stamp
                          label={isDraft ? "Needs you" : "Resolved"}
                          sub={`${hm} ${ampm}`}
                          tone={isDraft ? "warn" : "accent"}
                          rotate={isDraft ? 5 : -7}
                          className="bg-[#0C0D12]/80"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Tonight panel */}
        <aside className="hidden min-h-0 flex-col border-l border-white/[0.07] p-4 xl:flex">
          <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-fg/45">Tonight so far</span>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-[12px] text-fg/50">Resolved</dt>
              <dd className="mt-0.5 text-[28px] font-semibold leading-none tracking-[-0.04em]">
                <RollingNumber value={stats.resolved} startOnView={false} />
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-fg/50">Drafted for you</dt>
              <dd className="mt-0.5 text-[28px] font-semibold leading-none tracking-[-0.04em] text-warn">
                <RollingNumber value={stats.drafts} startOnView={false} />
              </dd>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-4">
              <div>
                <dt className="text-[11.5px] text-fg/50">First reply</dt>
                <dd className="mt-1 font-mono text-[15px]">13s</dd>
              </div>
              <div>
                <dt className="text-[11.5px] text-fg/50">CSAT</dt>
                <dd className="mt-1 font-mono text-[15px]">4.9 / 5</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[11.5px] text-fg/50">Refunded within policy</dt>
                <dd className="mt-1 font-mono text-[15px]">{usdCents(stats.refunded)}</dd>
              </div>
            </div>
          </dl>
          <div className="mt-auto">
            <div className="flex items-end justify-between gap-1" aria-hidden="true">
              {[34, 52, 41, 63, 48, 30, 22, 26].map((h, i) => (
                <span
                  key={i}
                  className={cn("w-full rounded-t-[3px]", i === 4 ? "bg-accent" : "bg-white/[0.12]")}
                  style={{ height: h }}
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between font-mono text-[9.5px] text-fg/35">
              <span>10 PM</span>
              <span>2 AM</span>
              <span>6 AM</span>
            </div>
            <p className="mt-4 rounded-xl bg-white/[0.04] p-3 text-[11.5px] leading-relaxed text-fg/55">
              Morning report goes to <span className="text-fg/80">maya@fernhill.co</span> at 7:00 AM.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
