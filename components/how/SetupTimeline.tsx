"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import BrandIcon from "@/components/ui/BrandIcon";
import { Check, Doc, Eye, Link2, Sliders } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { BrandKey } from "@/lib/brands";

const EASE = [0.16, 1, 0.3, 1] as const;

function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-fg/10 bg-raised p-5 shadow-[0_1px_2px_rgba(0,0,0,.04),0_24px_50px_-30px_rgba(20,20,22,.3)] sm:p-6",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ---------- Vignettes ---------- */

function ConnectVignette({ active }: { active: boolean }) {
  const apps: { brand: BrandKey; label: string; scope: string }[] = [
    { brand: "gmail", label: "Gmail", scope: "support@fernhill.co" },
    { brand: "shopify", label: "Shopify", scope: "fernhill.myshopify.com" },
    { brand: "stripe", label: "Stripe", scope: "Refunds up to your limit" },
    { brand: "slack", label: "Slack", scope: "#support-alerts" },
  ];
  const [connected, setConnected] = useState(0);
  useEffect(() => {
    if (!active || connected >= apps.length) return;
    const id = window.setTimeout(() => setConnected((c) => c + 1), connected === 0 ? 500 : 650);
    return () => window.clearTimeout(id);
  }, [active, connected, apps.length]);

  return (
    <Panel>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[14px] font-semibold">Connect your tools</span>
        <span className="font-mono text-[11px] text-muted">{connected}/{apps.length} connected</span>
      </div>
      <ul className="space-y-2">
        {apps.map((a, i) => {
          const on = i < connected;
          return (
            <li key={a.label} className="flex items-center gap-3 rounded-xl border border-fg/[0.08] px-3.5 py-3">
              <BrandIcon brand={a.brand} size={18} />
              <div className="min-w-0 flex-1">
                <div className="text-[14px] font-medium">{a.label}</div>
                <div className="truncate font-mono text-[11px] text-muted">{a.scope}</div>
              </div>
              <span
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-medium transition-all duration-500",
                  on ? "bg-[#E6F4EA] text-[#1B6B3A]" : "bg-fg text-bg"
                )}
              >
                {on ? (
                  <>
                    <Check size={13} /> Connected
                  </>
                ) : (
                  "Connect"
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </Panel>
  );
}

function TeachVignette({ active }: { active: boolean }) {
  const sources = [
    { label: "Help center", meta: "148 articles", icon: <Link2 size={16} /> },
    { label: "Saved macros", meta: "32 macros", icon: <Doc size={16} /> },
    { label: "Refund-policy.pdf", meta: "6 pages", icon: <Doc size={16} /> },
    { label: "Past tickets", meta: "6,412 conversations", icon: <Doc size={16} /> },
  ];
  return (
    <Panel>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-[14px] font-semibold">Knowledge</span>
        <span className="font-mono text-[11px] text-muted">Indexing…</span>
      </div>
      <ul className="space-y-3">
        {sources.map((s, i) => (
          <li key={s.label}>
            <div className="flex items-center justify-between text-[13.5px]">
              <span className="inline-flex items-center gap-2 font-medium">
                <span className="text-fg/50">{s.icon}</span>
                {s.label}
              </span>
              <span className="font-mono text-[11px] text-muted">{s.meta}</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-fg/[0.07]">
              <motion.div
                className="h-full rounded-full bg-fg"
                initial={{ width: "0%" }}
                animate={{ width: active ? "100%" : "0%" }}
                transition={{ delay: 0.2 + i * 0.35, duration: 1.1, ease: EASE }}
              />
            </div>
          </li>
        ))}
      </ul>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={active ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ delay: 1.9, duration: 0.6, ease: EASE }}
        className="mt-5 rounded-xl bg-ink p-4 text-paper"
      >
        <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-paper/50">Voice profile learned</div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {["Warm", "Concise", "First names", "No exclamation spam", "Signs as “Maya”"].map((t) => (
            <span key={t} className="rounded-full bg-white/10 px-2.5 py-1 text-[12px]">
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </Panel>
  );
}

function RulesVignette() {
  const [limit, setLimit] = useState(50);
  const [tone, setTone] = useState(70);
  return (
    <Panel>
      <div className="mb-5 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[14px] font-semibold">
          <Sliders size={16} /> Rules
        </span>
        <span className="font-mono text-[11px] text-muted">Try the sliders</span>
      </div>
      <div className="space-y-6">
        <div>
          <div className="flex items-baseline justify-between text-[13.5px]">
            <span>Auto-refund up to</span>
            <span className="font-mono font-medium">${limit}</span>
          </div>
          <input
            type="range"
            min={0}
            max={200}
            step={10}
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            className="range mt-2"
            style={{ "--fill": `${(limit / 200) * 100}%` } as CSSProperties}
            aria-label="Auto-refund limit"
          />
          <p className="mt-1 text-[12px] text-muted">
            {limit === 0 ? "Every refund becomes a draft for approval." : `Refunds above $${limit} become drafts for approval.`}
          </p>
        </div>
        <div>
          <div className="text-[13.5px]">Escalate to a human when a message mentions</div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["chargeback", "lawyer", "press", "allergic reaction", "VIP"].map((w) => (
              <span key={w} className="rounded-full border border-fg/15 px-2.5 py-1 font-mono text-[11.5px]">
                {w}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-baseline justify-between text-[13.5px]">
            <span>Tone</span>
            <span className="font-mono text-[11.5px] text-muted">{tone < 35 ? "Formal" : tone < 70 ? "Balanced" : "Friendly"}</span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={tone}
            onChange={(e) => setTone(Number(e.target.value))}
            className="range mt-2"
            style={{ "--fill": `${tone}%` } as CSSProperties}
            aria-label="Tone of voice"
          />
          <div className="flex justify-between font-mono text-[10.5px] text-muted">
            <span>Formal</span>
            <span>Friendly</span>
          </div>
        </div>
      </div>
    </Panel>
  );
}

function ShadowVignette({ active }: { active: boolean }) {
  const rows = [
    { intent: "Order status", match: 97 },
    { intent: "Returns", match: 94 },
    { intent: "Refunds ≤ $50", match: 92 },
    { intent: "Product questions", match: 88 },
  ];
  return (
    <Panel>
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[14px] font-semibold">
          <Eye size={16} /> Shadow report · night 3
        </span>
        <span className="font-mono text-[11px] text-muted">07:00 AM</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5 text-[12.5px] leading-relaxed">
        <div className="rounded-xl bg-fg/[0.05] p-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">Your team sent</div>
          <p className="mt-1.5">Hi Sarah — it&apos;s on the way with UPS and should arrive Thursday. Tracking: ups.com/1Z84A0</p>
        </div>
        <div className="rounded-xl bg-accent/10 p-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#B83A10]">Agent drafted</div>
          <p className="mt-1.5">Hi Sarah! It&apos;s with UPS in Columbus and arrives Thursday — before your trip. Tracking: ups.com/1Z84A0</p>
        </div>
      </div>
      <div className="mt-5 space-y-2.5">
        {rows.map((r, i) => (
          <div key={r.intent} className="flex items-center gap-3 text-[13px]">
            <span className="w-32 shrink-0 truncate">{r.intent}</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-fg/[0.07]">
              <motion.div
                className="h-full rounded-full bg-accent"
                initial={{ width: 0 }}
                animate={{ width: active ? `${r.match}%` : 0 }}
                transition={{ delay: 0.2 + i * 0.12, duration: 1, ease: EASE }}
              />
            </div>
            <span className="w-10 text-right font-mono text-[12px]">{r.match}%</span>
          </div>
        ))}
      </div>
      <p className="mt-4 font-mono text-[11px] text-muted">Agreement with your team&apos;s replies, by intent</p>
    </Panel>
  );
}

function LiveVignette({ active }: { active: boolean }) {
  // first-reply time in minutes over two weeks
  const points = [552, 540, 571, 498, 520, 41, 12, 4, 2, 1, 0.4, 0.3, 0.25, 0.23];
  const max = 600;
  const w = 320;
  const h = 120;
  const d = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${(i / (points.length - 1)) * w},${h - (p / max) * h}`)
    .join(" ");
  return (
    <Panel>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-[14px] font-semibold">Median first reply</span>
        <span className="font-mono text-[11px] text-muted">Last 14 days</span>
      </div>
      <div className="flex items-end gap-3">
        <span className="text-[40px] font-semibold leading-none tracking-[-0.05em]">14s</span>
        <span className="pb-1 font-mono text-[12px] text-muted line-through">9h 12m</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h + 10}`} className="mt-5 w-full overflow-visible" aria-hidden="true">
        <line x1="0" y1={h} x2={w} y2={h} stroke="currentColor" strokeOpacity="0.12" />
        <line
          x1={(5 / 13) * w}
          y1="0"
          x2={(5 / 13) * w}
          y2={h}
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeDasharray="3 4"
        />
        <text x={(5 / 13) * w + 6} y="12" className="fill-current font-mono text-[9px] opacity-60">
          Autopilot on
        </text>
        <motion.path
          d={d}
          fill="none"
          stroke="rgb(var(--accent))"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: active ? 1 : 0 }}
          transition={{ duration: 1.6, ease: EASE }}
        />
      </svg>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {["Order status", "Returns", "Refunds ≤ $50", "Address changes"].map((t, i) => (
          <motion.span
            key={t}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={active ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
            transition={{ delay: 0.6 + i * 0.15 }}
            className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#1A0B04]"
          >
            <Check size={10} /> {t}
          </motion.span>
        ))}
      </div>
    </Panel>
  );
}

/* ---------- Timeline ---------- */

const STEPS = [
  {
    title: "Connect your channels",
    time: "2 minutes",
    body: "Two-click OAuth for Gmail, Outlook, Zendesk, Gorgias, Intercom, Help Scout or Front — plus Shopify and Stripe so the agent can see orders and payments.",
    bullets: ["Read & draft permissions only until you go live", "Works alongside your current helpdesk", "No code, DNS or IT ticket"],
    Vignette: ConnectVignette,
  },
  {
    title: "Teach it your business",
    time: "10 minutes",
    body: "Paste your help-center URL, upload SOPs and macros, and point it at last quarter's tickets. It learns your facts from the docs and your voice from your best replies.",
    bullets: ["Re-syncs automatically when docs change", "Learns tone from replies that got 5-star ratings", "Cites its sources in every draft"],
    Vignette: TeachVignette,
  },
  {
    title: "Set the rules",
    time: "15 minutes",
    body: "Decide exactly what it may do alone: refund limits, exchange windows, words that always need a human, VIP handling and your sign-off.",
    bullets: ["Per-intent autopilot, draft or off", "Spending caps per ticket and per day", "Plain-English rules, no flowcharts"],
    Vignette: RulesVignette,
  },
  {
    title: "Run it in shadow mode",
    time: "1–7 nights",
    body: "The agent drafts a reply for every ticket and sends nothing. Each morning you get a report comparing its drafts with what your team actually sent.",
    bullets: ["Approve, edit or reject any draft", "Every correction makes it better", "Promote intents when the match rate is high"],
    Vignette: ShadowVignette,
  },
  {
    title: "Go live, one intent at a time",
    time: "When you're ready",
    body: "Flip the safe intents to autopilot and watch first-reply time drop from hours to seconds — while the hard tickets still come to you, already drafted.",
    bullets: ["Kill switch in Slack and the dashboard", "Every action logged and reversible", "Weekly quality reviews with real examples"],
    Vignette: LiveVignette,
  },
];

function Step({ i }: { i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const s = STEPS[i];
  const V = s.Vignette;
  return (
    <div ref={ref} className="relative grid gap-8 pb-24 pl-12 sm:pl-20 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pb-32">
      <span
        className={cn(
          "absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full border font-mono text-[12px] transition-colors duration-500 sm:left-[11px]",
          inView ? "border-ink bg-ink text-paper" : "border-fg/20 bg-bg text-fg/50"
        )}
      >
        0{i + 1}
      </span>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <span className="inline-flex rounded-full bg-fg/[0.06] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-fg/70">
          {s.time}
        </span>
        <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{s.title}</h2>
        <p className="mt-4 max-w-[480px] text-[17px] leading-[1.65] text-fg/65">{s.body}</p>
        <ul className="mt-6 space-y-2.5">
          {s.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5 text-[15px] text-fg/80">
              <Check size={16} className="mt-0.5 shrink-0 text-accent" />
              {b}
            </li>
          ))}
        </ul>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.15, duration: 0.9, ease: EASE }}
      >
        <V active={inView} />
      </motion.div>
    </div>
  );
}

export default function SetupTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="day bg-bg pb-12" aria-label="Setup steps">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div ref={ref} className="relative">
          <div className="absolute bottom-24 left-[17px] top-4 w-px bg-fg/10 sm:left-[28px]">
            <motion.div className="w-full origin-top bg-accent" style={{ height }} />
          </div>
          {STEPS.map((_, i) => (
            <Step key={i} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
