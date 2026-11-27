"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { NIGHT_LOG } from "@/lib/tickets";
import { clock } from "@/lib/format";
import { cn } from "@/lib/cn";

const START = 134; // 02:14
const END = 420; // 07:00
const TOTAL_RESOLVED = 47;

/** Deterministic star field. */
function useStars(count: number) {
  return useMemo(() => {
    let seed = 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    return Array.from({ length: count }, () => ({
      x: rnd() * 100,
      y: rnd() * 62,
      s: rnd() < 0.15 ? 2 : 1,
      o: 0.25 + rnd() * 0.6,
    }));
  }, [count]);
}

export default function Sunrise() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const stars = useStars(46);

  const sky = useTransform(p, [0, 0.28, 0.5, 0.64, 0.76, 0.9], ["#090A0E", "#0E1222", "#211B37", "#6E4556", "#E7B293", "#F3EFE7"]);
  const ground = useTransform(p, [0, 0.5, 0.66, 0.8, 0.95], ["#060709", "#0A0B12", "#3B2A33", "#D9C6B2", "#E9E3D7"]);
  // Text flips from light to ink fast, right where the sky crosses mid-tone.
  const ink = useTransform(p, [0, 0.652, 0.672], ["#EDEAE2", "#EDEAE2", "#141416"]);
  const inkSoft = useTransform(p, [0, 0.652, 0.672], ["rgba(237,234,226,0.6)", "rgba(237,234,226,0.6)", "rgba(20,20,22,0.62)"]);
  const line = useTransform(p, [0, 0.652, 0.672], ["rgba(237,234,226,0.16)", "rgba(237,234,226,0.16)", "rgba(20,20,22,0.16)"]);
  const sunY = useTransform(p, [0.3, 0.92], ["104%", "-14%"]);
  const sunFill = useTransform(p, [0.3, 0.55, 0.8], ["#7A2410", "#D9431A", "#FF5C28"]);
  const glow = useTransform(p, [0.35, 0.66, 0.95], [0, 1, 0.35]);
  const starOpacity = useTransform(p, [0, 0.42, 0.58], [1, 0.85, 0]);
  const reflection = useTransform(p, [0.45, 0.7, 0.95], [0, 0.9, 0.45]);
  const clockOpacity = useTransform(p, [0, 0.83, 0.89], [1, 1, 0]);
  const clockY = useTransform(p, [0.83, 0.89], [0, -30]);
  const finaleOpacity = useTransform(p, [0.86, 0.93], [0, 1]);
  const finaleY = useTransform(p, [0.86, 0.95], [40, 0]);
  const progressWidth = useTransform(p, [0.04, 0.86], ["0%", "100%"]);

  const [minute, setMinute] = useState(START);
  const sync = useCallback((v: number) => {
    const t = Math.min(1, Math.max(0, (v - 0.04) / 0.82));
    const m = Math.round(START + t * (END - START));
    setMinute((prev) => (prev === m ? prev : m));
  }, []);
  useMotionValueEvent(p, "change", sync);
  // Landing mid-section (refresh, back navigation) should show the right time immediately.
  useEffect(() => {
    sync(p.get());
  }, [p, sync]);

  const progress = (minute - START) / (END - START);
  const resolved = Math.round(progress * TOTAL_RESOLVED);
  const events = NIGHT_LOG.filter((e) => e.minute <= minute);
  const drafts = events.filter((e) => e.draft).length;
  const recent = events.slice(-4).reverse();
  const { hm, ampm } = clock(minute);

  return (
    <section ref={ref} className="relative h-[300vh] bg-night" aria-labelledby="sunrise-title">
      <p className="sr-only" id="sunrise-title">
        Overnight, InboxAgent resolved {TOTAL_RESOLVED} tickets, drafted 3 for review and refunded $412 within policy.
        By 7:00 AM the inbox was empty.
      </p>

      <motion.div className="sticky top-0 h-[100svh] overflow-hidden" style={{ backgroundColor: sky }} aria-hidden="true">
        {/* Stars */}
        <motion.div className="absolute inset-0" style={{ opacity: starOpacity }}>
          {stars.map((s, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-white"
              style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, opacity: s.o }}
            />
          ))}
        </motion.div>

        {/* Sky (above the horizon) */}
        <div className="absolute inset-x-0 top-0 h-[72%] overflow-hidden sm:h-[74%]">
          <motion.div
            className="absolute inset-0"
            style={{
              opacity: glow,
              background: "radial-gradient(70% 60% at 50% 100%, rgba(255,140,90,0.55), rgba(255,140,90,0.12) 55%, transparent 75%)",
            }}
          />
          <motion.div
            className="absolute bottom-0 left-1/2 aspect-square w-[min(78vw,600px)]"
            style={{ x: "-50%", y: sunY }}
          >
            <motion.div
              className="h-full w-full rounded-full"
              style={{ backgroundColor: sunFill, boxShadow: "0 0 160px 40px rgba(255,92,40,0.25)" }}
            />
          </motion.div>
        </div>

        {/* Ground (below the horizon) */}
        <motion.div className="absolute inset-x-0 bottom-0 h-[28%] sm:h-[26%]" style={{ backgroundColor: ground }}>
          <motion.div className="absolute inset-x-0 top-0 h-px" style={{ backgroundColor: line }} />
          <motion.div className="absolute left-1/2 top-3 flex -translate-x-1/2 flex-col items-center gap-[7px]" style={{ opacity: reflection }}>
            {[58, 44, 32, 22, 14, 8].map((w, i) => (
              <span key={i} className="block h-[3px] rounded-full bg-[#FF6A3A]" style={{ width: `min(${w}vw, ${w * 8}px)`, opacity: 1 - i * 0.13 }} />
            ))}
          </motion.div>
        </motion.div>

        {/* Night content */}
        <motion.div
          className="absolute inset-x-0 top-[13%] mx-auto flex max-w-site flex-col items-center px-5 text-center sm:top-[15%] sm:px-8"
          style={{ opacity: clockOpacity, y: clockY, color: ink }}
        >
          <motion.span className="font-mono text-[11px] uppercase tracking-[0.18em]" style={{ color: inkSoft }}>
            Tonight, with InboxAgent on shift
          </motion.span>
          <div className="mt-5 flex items-start font-mono font-medium tabular-nums leading-none tracking-[-0.06em]">
            <span className="text-[clamp(4.5rem,15vw,11rem)]">{hm}</span>
            <span className="ml-3 mt-[0.6em] text-[clamp(1rem,2.4vw,1.6rem)] tracking-normal">{ampm}</span>
          </div>
          <div className="mt-6 flex items-center gap-4 text-[15px] sm:text-[17px]">
            <span>
              <span className="font-semibold tabular-nums">{resolved}</span> resolved
            </span>
            <motion.span className="h-4 w-px" style={{ backgroundColor: line }} />
            <span>
              <span className="font-semibold tabular-nums">{drafts}</span> drafted for you
            </span>
            <motion.span className="h-4 w-px" style={{ backgroundColor: line }} />
            <span>
              <span className="font-semibold tabular-nums">0</span> waiting
            </span>
          </div>
          <motion.div className="mt-6 h-[2px] w-[min(420px,80vw)] overflow-hidden rounded-full" style={{ backgroundColor: line }}>
            <motion.div className="h-full bg-[#FF5C28]" style={{ width: progressWidth }} />
          </motion.div>

          <ul className="mt-8 hidden w-[min(440px,86vw)] space-y-2 text-left sm:block">
            <AnimatePresence initial={false}>
              {recent.map((e) => (
                <motion.li
                  key={e.minute}
                  layout
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="flex items-center gap-3 font-mono text-[12px]"
                >
                  <motion.span style={{ color: inkSoft }} className="tabular-nums">
                    {clock(e.minute).hm}
                  </motion.span>
                  <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", e.draft ? "bg-[#F5BE50]" : "bg-[#FF5C28]")} />
                  <span className="truncate">{e.text}</span>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </motion.div>

        {/* Morning */}
        <motion.div
          className="absolute inset-x-0 top-[16%] mx-auto max-w-site px-5 text-center text-ink sm:top-[18%] sm:px-8"
          style={{ opacity: finaleOpacity, y: finaleY }}
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/60">07:00 AM</span>
          <h2 className="mt-5 text-[clamp(3rem,10vw,8rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
            Good morning.
            <br />
            <span className="font-serif font-normal italic tracking-[-0.02em]">Inbox zero.</span>
          </h2>
        </motion.div>

        <motion.div
          className="absolute inset-x-0 bottom-[7%] mx-auto flex max-w-site flex-wrap items-center justify-center gap-2 px-5 sm:bottom-[8%]"
          style={{ opacity: finaleOpacity }}
        >
          {[
            [`${TOTAL_RESOLVED}`, "resolved overnight"],
            ["3", "drafts to approve"],
            ["$412", "refunded within policy"],
            ["0", "customers waiting"],
          ].map(([n, label]) => (
            <span
              key={label}
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/50 px-3.5 py-2 text-[13px] text-ink/70 backdrop-blur-sm"
            >
              <span className="font-semibold text-ink">{n}</span> {label}
            </span>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
