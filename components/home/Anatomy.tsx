"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Words from "@/components/ui/Words";
import Reveal from "@/components/ui/Reveal";
import BrandIcon from "@/components/ui/BrandIcon";
import { Check, Mail, Pencil, Shield, Star, Refund, Package } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

const STEPS = [
  {
    k: "Read",
    title: "Reads every channel",
    body: "Email, Instagram DMs, WhatsApp and your helpdesk land in one queue, with threads, attachments and order numbers included.",
  },
  {
    k: "Understand",
    title: "Understands what they actually want",
    body: "It reads intent, urgency and mood instead of matching keywords. “Still hasn't arrived” and “where's my stuff” are the same question.",
  },
  {
    k: "Look up",
    title: "Checks your real systems",
    body: "Pulls the order from Shopify, the payment from Stripe and the parcel from the carrier. It answers with facts, never guesses.",
  },
  {
    k: "Act",
    title: "Takes action, inside your rules",
    body: "Refunds, exchanges, address edits, subscription skips, but only within the limits you set. Anything above them becomes a draft.",
  },
  {
    k: "Reply",
    title: "Replies in your voice",
    body: "Warm, concise and signed like your team. Customers get a real answer in seconds, and they usually say thank you.",
  },
];

function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-fg/10 bg-raised p-4 shadow-[0_1px_2px_rgba(0,0,0,.04),0_12px_32px_-16px_rgba(20,20,22,.18)]", className)}>
      {children}
    </div>
  );
}

function ReadVisual() {
  const items = [
    { brand: "gmail" as const, who: "sarah.kim@gmail.com", text: "Where is my order?? #4471" },
    { brand: "instagram" as const, who: "@priya.nair", text: "can i swap for a medium?" },
    { brand: "whatsapp" as const, who: "+44 7700 900123", text: "wrong address on my order!!" },
  ];
  return (
    <div className="relative mx-auto w-full max-w-[420px]">
      <div className="space-y-2.5">
        {items.map((m, i) => (
          <motion.div
            key={m.who}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.15, duration: 0.7, ease: EASE }}
          >
            <Card className="flex items-center gap-3 py-3">
              <BrandIcon brand={m.brand} size={18} />
              <div className="min-w-0 flex-1">
                <div className="truncate font-mono text-[11px] text-muted">{m.who}</div>
                <div className="truncate text-[14px] font-medium">{m.text}</div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ delay: 0.6, duration: 0.5, ease: EASE }}
        className="mx-auto h-10 w-px origin-top bg-fg/20"
      />
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.6, ease: EASE }}>
        <div className="flex items-center justify-between rounded-2xl bg-ink px-4 py-3.5 text-paper">
          <span className="inline-flex items-center gap-2 text-[14px] font-medium">
            <Mail size={16} /> One queue
          </span>
          <span className="font-mono text-[11px] text-paper/60">3 new · sorted by urgency</span>
        </div>
      </motion.div>
    </div>
  );
}

function UnderstandVisual() {
  const tags = [
    { label: "Intent", value: "Order status", delay: 0.3 },
    { label: "Order", value: "#4471", delay: 0.45 },
    { label: "Deadline", value: "Saturday", delay: 0.6 },
    { label: "Mood", value: "Anxious", delay: 0.75 },
  ];
  return (
    <div className="mx-auto w-full max-w-[440px]">
      <Card className="p-5">
        <div className="font-mono text-[11px] text-muted">From Sarah Kim</div>
        <p className="mt-2 text-[16px] leading-[1.7]">
          Hi! I ordered the Ridge daypack last Monday (
          <mark className="rounded bg-[#FFE2D6] px-1 text-ink">#4471</mark>) and{" "}
          <mark className="rounded bg-[#FFE2D6] px-1 text-ink">tracking hasn&apos;t moved in 3 days</mark>. I need it for a{" "}
          <mark className="rounded bg-[#FFE2D6] px-1 text-ink">trip on Saturday</mark>. Can you check?
        </p>
      </Card>
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        {tags.map((t) => (
          <motion.div
            key={t.label}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: t.delay, duration: 0.6, ease: EASE }}
          >
            <Card className="py-3">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">{t.label}</div>
              <div className="mt-1 text-[15px] font-semibold tracking-[-0.01em]">{t.value}</div>
            </Card>
          </motion.div>
        ))}
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-3 flex items-center gap-3 px-1"
      >
        <span className="font-mono text-[11px] text-muted">Confidence</span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-fg/10">
          <motion.div
            className="h-full rounded-full bg-accent"
            initial={{ width: 0 }}
            animate={{ width: "98%" }}
            transition={{ delay: 1.05, duration: 1, ease: EASE }}
          />
        </div>
        <span className="font-mono text-[12px] font-medium">98%</span>
      </motion.div>
    </div>
  );
}

function LookupVisual() {
  const track = [
    { label: "Ordered", meta: "Mon", done: true },
    { label: "Shipped · UPS", meta: "Tue", done: true },
    { label: "In transit · Columbus, OH", meta: "Today", done: true, now: true },
    { label: "Delivered", meta: "Thu (est.)", done: false },
  ];
  return (
    <div className="mx-auto w-full max-w-[440px] space-y-3">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
        <Card>
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-[13px] font-medium">
              <BrandIcon brand="shopify" size={16} /> Shopify · Order #4471
            </span>
            <span className="rounded-full bg-[#E6F4EA] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#1B6B3A]">Paid</span>
          </div>
          <div className="mt-3 flex items-center gap-3 rounded-xl bg-fg/[0.04] p-3">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-[#E9E2D3] text-ink/70">
              <Package size={18} />
            </span>
            <div className="flex-1">
              <div className="text-[14px] font-medium">Ridge daypack · Olive</div>
              <div className="font-mono text-[11px] text-muted">1 × $89.00 · customer since 2023</div>
            </div>
          </div>
        </Card>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6, ease: EASE }}>
        <Card>
          <div className="mb-3 inline-flex items-center gap-2 text-[13px] font-medium">
            <BrandIcon brand="aftership" size={16} /> Live tracking · 1Z84A0…
          </div>
          <ol className="relative space-y-3 pl-6">
            <span className="absolute bottom-2 left-[7px] top-2 w-px bg-fg/15" />
            {track.map((s, i) => (
              <motion.li
                key={s.label}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + i * 0.15, duration: 0.5, ease: EASE }}
                className="relative flex items-center justify-between text-[13.5px]"
              >
                <span
                  className={cn(
                    "absolute -left-6 top-1/2 grid h-[15px] w-[15px] -translate-y-1/2 place-items-center rounded-full border-2",
                    s.now ? "border-accent bg-accent" : s.done ? "border-ink bg-ink" : "border-fg/25 bg-raised"
                  )}
                />
                <span className={s.done ? "font-medium" : "text-muted"}>{s.label}</span>
                <span className="font-mono text-[11px] text-muted">{s.meta}</span>
              </motion.li>
            ))}
          </ol>
        </Card>
      </motion.div>
    </div>
  );
}

function ActVisual() {
  const rules = [
    { label: "Refund up to $50 within 30 days", mode: "Auto", hit: true },
    { label: "Refund above $50", mode: "Draft", hit: false },
    { label: "Mentions chargeback or lawyer", mode: "Human", hit: false },
  ];
  return (
    <div className="mx-auto w-full max-w-[440px] space-y-3">
      <Card className="p-2">
        <div className="flex items-center gap-2 px-3 pb-2 pt-2 text-[13px] font-medium">
          <Shield size={15} className="text-ok" /> Your refund policy
        </div>
        {rules.map((r, i) => (
          <motion.div
            key={r.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 + i * 0.12 }}
            className={cn(
              "flex items-center justify-between rounded-xl px-3 py-3 text-[13.5px] transition-colors",
              r.hit ? "bg-accent/10" : ""
            )}
          >
            <span className={cn("inline-flex items-center gap-2", r.hit ? "font-medium" : "text-fg/60")}>
              {r.hit ? <Check size={15} className="text-accent" /> : <span className="h-[15px] w-[15px] rounded-full border border-fg/20" />}
              {r.label}
            </span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em]",
                r.mode === "Auto" ? "bg-accent text-[#1A0B04]" : "bg-fg/[0.07] text-fg/60"
              )}
            >
              {r.mode}
            </span>
          </motion.div>
        ))}
      </Card>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.7, ease: EASE }}>
        <div className="flex items-center gap-4 rounded-2xl bg-ink p-4 text-paper">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10">
            <Refund size={20} />
          </span>
          <div className="flex-1">
            <div className="text-[15px] font-semibold">Refunded $42.00</div>
            <div className="mt-0.5 inline-flex items-center gap-1.5 font-mono text-[11px] text-paper/60">
              <BrandIcon brand="stripe" size={12} color="current" /> re_3PqL… · Visa •• 4242
            </div>
          </div>
          <Check size={18} className="text-[#FF7A4D]" />
        </div>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="px-1 font-mono text-[11px] text-muted"
      >
        Logged to audit trail · reversible for 24h
      </motion.p>
    </div>
  );
}

function ReplyVisual() {
  return (
    <div className="mx-auto w-full max-w-[440px] space-y-3">
      <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] text-muted">Maya · Fernhill Support</span>
            <span className="font-mono text-[11px] text-muted">02:13 AM</span>
          </div>
          <p className="mt-3 text-[15px] leading-[1.65]">
            Hi Sarah! Good news: your Ridge daypack is with UPS in Columbus and arrives <strong>Thursday</strong>, two
            days before your trip. I&apos;ll keep an eye on it for you.
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {["Warm", "Concise", "No jargon", "Signed as team"].map((t) => (
              <span key={t} className="rounded-full bg-fg/[0.06] px-2.5 py-1 font-mono text-[10.5px] text-fg/60">
                {t}
              </span>
            ))}
          </div>
        </Card>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.6, ease: EASE }}
        className="ml-auto w-[85%]"
      >
        <div className="rounded-2xl rounded-tr-md bg-ink p-4 text-paper">
          <p className="text-[14.5px]">omg that was fast, thank you!! 🙏</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="flex gap-0.5 text-[#FF7A4D]">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={13} />
              ))}
            </span>
            <span className="font-mono text-[10.5px] text-paper/50">Sarah · 02:14 AM</span>
          </div>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex items-center justify-between px-1 font-mono text-[11px] text-muted"
      >
        <span className="inline-flex items-center gap-1.5">
          <Pencil size={12} /> 0 human edits
        </span>
        <span>Resolved in 12s</span>
      </motion.div>
    </div>
  );
}

const VISUALS = [ReadVisual, UnderstandVisual, LookupVisual, ActVisual, ReplyVisual];

function StepBlock({ i, active, onActive }: { i: number; active: boolean; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-48% 0px -48% 0px" });
  const visualInView = useInView(visualRef, { once: true, margin: "0px 0px -12% 0px" });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  const s = STEPS[i];
  const Visual = VISUALS[i];
  return (
    <div ref={ref} className="lg:flex lg:min-h-[72vh] lg:items-center">
      <div className={cn("transition-opacity duration-500", active ? "lg:opacity-100" : "lg:opacity-25")}>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[12px] text-muted">0{i + 1}</span>
          <span className="h-px w-8 bg-fg/20" />
          <span className="font-mono text-[12px] uppercase tracking-[0.14em] text-accent">{s.k}</span>
        </div>
        <h3 className="mt-5 max-w-[460px] text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
          {s.title}
        </h3>
        <p className="mt-5 max-w-[440px] text-[17px] leading-[1.65] text-fg/65">{s.body}</p>
      </div>
      {/* Mobile: visual inline, mounted when it scrolls in so its animation is seen */}
      <div ref={visualRef} className="mt-8 flex min-h-[340px] items-center rounded-[26px] bg-[#EAE4D8] p-5 sm:p-8 lg:hidden">
        {visualInView && <Visual />}
      </div>
    </div>
  );
}

export default function Anatomy() {
  const [active, setActive] = useState(0);
  const Visual = VISUALS[active];

  return (
    <section className="day relative bg-bg py-28 sm:py-36" aria-labelledby="anatomy-title">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="max-w-[820px]">
          <Reveal>
            <span className="kicker">How a ticket gets resolved</span>
          </Reveal>
          <div id="anatomy-title">
            <Words
              className="mt-6 text-[clamp(2.4rem,5.6vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
              segments={[
                { text: "Chatbots reply." },
                { br: true, className: "hidden sm:block" },
                { text: "InboxAgent" },
                { text: "resolves.", className: "font-serif font-normal italic tracking-[-0.02em] text-accent" },
              ]}
            />
          </div>
        </div>

        <div className="mt-16 grid gap-16 lg:mt-8 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <div className="space-y-20 lg:space-y-0">
            {STEPS.map((_, i) => (
              <StepBlock key={i} i={i} active={active === i} onActive={setActive} />
            ))}
          </div>

          <div className="hidden lg:block">
            <div className="sticky top-[14vh] flex h-[72vh] flex-col rounded-[30px] bg-[#EAE4D8] p-8">
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5">
                  {STEPS.map((s, i) => (
                    <span
                      key={s.k}
                      className={cn(
                        "h-1 rounded-full transition-all duration-500 ease-out-expo",
                        i === active ? "w-8 bg-ink" : i < active ? "w-3 bg-ink/50" : "w-3 bg-ink/15"
                      )}
                    />
                  ))}
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink/50">
                  Step 0{active + 1} · {STEPS[active].k}
                </span>
              </div>
              <div className="relative flex flex-1 items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    className="w-full"
                    initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <Visual />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
