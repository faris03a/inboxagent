"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import BrandIcon from "@/components/ui/BrandIcon";
import Button from "@/components/ui/Button";
import { ArrowRight, Check, Pencil } from "@/components/ui/Icon";
import Modal from "@/components/modals/Modal";
import { useModals } from "@/components/modals/ModalProvider";
import { BRANDS } from "@/lib/brands";
import { PRESETS, PRESET_CATEGORIES, type Preset } from "@/lib/presets";
import { cn } from "@/lib/cn";

const EASE = [0.16, 1, 0.3, 1] as const;

function PresetDetail({ preset, onUse, onTalk }: { preset: Preset; onUse: () => void; onTalk: () => void }) {
  return (
    <div className="flex min-h-full flex-col">
      <div className="px-6 pb-6 pt-8 sm:px-8 sm:pt-10">
        <span className="kicker">Preset · {preset.category}</span>
        <h2 id="preset-title" className="mt-4 text-[32px] font-semibold leading-[1.05] tracking-[-0.04em]">
          {preset.name}
        </h2>
        <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{preset.tagline}</p>

        <div className="mt-7 rounded-2xl border border-fg/10 bg-raised p-5">
          <div className="flex items-end justify-between">
            <span className="text-[13px] text-muted">Typical automation</span>
            <span className="text-[34px] font-semibold leading-none tracking-[-0.05em] text-accent">{preset.automation}%</span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-fg/[0.08]">
            <motion.div
              className="h-full rounded-full bg-accent"
              initial={{ width: 0 }}
              animate={{ width: `${preset.automation}%` }}
              transition={{ delay: 0.25, duration: 1, ease: EASE }}
            />
          </div>
        </div>

        <h3 className="mt-8 text-[14px] font-semibold">Intents included</h3>
        <ul className="mt-3 divide-y divide-fg/[0.07] rounded-2xl border border-fg/10 bg-raised">
          {preset.intents.map((i) => (
            <li key={i.label} className="flex items-center justify-between px-4 py-3 text-[14px]">
              {i.label}
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em]",
                  i.mode === "Auto" ? "bg-accent text-[#1A0B04]" : "bg-ink text-paper"
                )}
              >
                {i.mode === "Auto" ? <Check size={10} /> : <Pencil size={10} />}
                {i.mode}
              </span>
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-[14px] font-semibold">Default policies</h3>
        <ul className="mt-3 space-y-2">
          {preset.policies.map((p) => (
            <li key={p} className="flex items-start gap-2.5 text-[14px] text-fg/75">
              <Check size={15} className="mt-0.5 shrink-0 text-ok" />
              {p}
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-[14px] font-semibold">Sounds like</h3>
        <div className="mt-3 space-y-2">
          <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-fg/[0.06] px-4 py-3 text-[14px]">{preset.sample.customer}</div>
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-md bg-ink px-4 py-3 text-[14px] text-paper">
            {preset.sample.reply}
          </div>
        </div>

        <h3 className="mt-8 text-[14px] font-semibold">Connects to</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {preset.brands.map((b) => (
            <span key={b} className="inline-flex items-center gap-2 rounded-full border border-fg/10 bg-raised px-3 py-1.5 text-[13px]">
              <BrandIcon brand={b} size={14} />
              {BRANDS[b].title}
            </span>
          ))}
        </div>
      </div>

      <div className="sticky bottom-0 mt-auto grid grid-cols-[1fr_auto] gap-2.5 border-t border-fg/10 bg-bg/95 px-6 py-4 backdrop-blur sm:px-8">
        <Button size="lg" arrow onClick={onUse}>
          Use this preset
        </Button>
        <Button size="lg" variant="outline" onClick={onTalk}>
          Customize
        </Button>
      </div>
    </div>
  );
}

export default function PresetGallery() {
  const { openSignup, openContact } = useModals();
  const [filter, setFilter] = useState<(typeof PRESET_CATEGORIES)[number]>("All");
  const [open, setOpen] = useState<Preset | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const list = PRESETS.filter((p) => filter === "All" || p.category === filter);

  const preview = (p: Preset) => {
    setOpen(p);
    setDrawerOpen(true);
  };

  return (
    <section className="day bg-bg pb-28 sm:pb-36" aria-label="Preset library">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-fg/10 pb-6">
          <div role="group" aria-label="Filter presets by category" className="flex flex-wrap gap-1.5">
            {PRESET_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-200",
                  filter === c ? "text-bg" : "text-fg/60 hover:text-fg"
                )}
              >
                {filter === c && (
                  <motion.span
                    layoutId="preset-filter"
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={{ type: "spring", stiffness: 450, damping: 36 }}
                  />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
          <span className="font-mono text-[12px] text-muted">
            {list.length} preset{list.length === 1 ? "" : "s"}
          </span>
        </div>

        <motion.div layout className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.article
                key={p.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
                transition={{ duration: 0.55, ease: EASE, delay: i * 0.04 }}
                className="group flex flex-col rounded-[24px] border border-fg/10 bg-raised p-6 transition-shadow duration-300 hover:shadow-[0_24px_50px_-28px_rgba(20,20,22,.45)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-muted">{p.category}</span>
                  <span className="rounded-full bg-accent/[0.12] px-2 py-0.5 font-mono text-[11px] font-medium text-[#B83A10]">
                    ~{p.automation}% auto
                  </span>
                </div>
                <h2 className="mt-6 text-[22px] font-semibold leading-tight tracking-[-0.03em]">{p.name}</h2>
                <p className="mt-2 text-[14.5px] leading-relaxed text-fg/60">{p.tagline}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {p.intents.slice(0, 3).map((it) => (
                    <li key={it.label} className="rounded-full bg-fg/[0.05] px-2.5 py-1 text-[12px] text-fg/70">
                      {it.label}
                    </li>
                  ))}
                  {p.intents.length > 3 && (
                    <li className="rounded-full px-1 py-1 text-[12px] text-muted">+{p.intents.length - 3} more</li>
                  )}
                </ul>
                <div className="mt-auto flex items-center justify-between pt-7">
                  <div className="flex -space-x-1.5">
                    {p.brands.map((b) => (
                      <span key={b} className="grid h-8 w-8 place-items-center rounded-full border border-fg/10 bg-bg">
                        <BrandIcon brand={b} size={14} />
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => preview(p)}
                    aria-label={`Preview the ${p.name} preset`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-fg px-3.5 py-2 text-[13px] font-medium text-bg transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    Preview <ArrowRight size={14} />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <Modal
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onExitComplete={() => setOpen(null)}
        labelledBy="preset-title"
        variant="drawer"
        focusKey={open?.id}
      >
        {open && (
          <PresetDetail
            preset={open}
            onUse={() => {
              setDrawerOpen(false);
              openSignup({ preset: open.name });
            }}
            onTalk={() => {
              setDrawerOpen(false);
              openContact("custom", `Starting from the ${open.name} preset. What we'd change: `);
            }}
          />
        )}
      </Modal>
    </section>
  );
}
