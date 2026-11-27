"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Words from "@/components/ui/Words";
import { Check } from "@/components/ui/Icon";
import { useModals } from "@/components/modals/ModalProvider";
import AgentConsole from "./AgentConsole";
import LogoStrip from "./LogoStrip";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const { openSignup, openDemo } = useModals();

  return (
    <section id="top" className="night grain relative overflow-hidden bg-bg pt-[120px] sm:pt-[152px]">
      {/* Screen glow, the only light in a dark room */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[44%] mx-auto h-[760px] max-w-[1200px] bg-[radial-gradient(closest-side,rgba(255,98,48,0.17),rgba(255,98,48,0.05)_55%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0,transparent_calc(100%-1px),rgba(255,255,255,0.05)_100%)] bg-[length:100%_88px] [mask-image:linear-gradient(to_bottom,black,transparent_55%)] opacity-60"
      />

      <div className="relative z-[2] mx-auto max-w-site px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-fg/10 bg-fg/[0.03] py-1.5 pl-1.5 pr-3.5 text-[12.5px] text-fg/70 sm:text-[13px]">
            <span className="rounded-full bg-accent/15 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-accent">
              New
            </span>
            <span className="truncate">Refunds, exchanges & address edits, handled end to end</span>
          </span>
        </motion.div>

        <Words
          as="h1"
          trigger="mount"
          delay={0.1}
          stagger={0.07}
          className="mt-7 text-[clamp(3.1rem,10vw,8.6rem)] font-semibold leading-[0.88] tracking-[-0.058em]"
          segments={[
            { text: "Wake up to" },
            { br: true },
            { text: "inbox zero.", className: "font-serif font-normal italic tracking-[-0.025em] text-accent" },
          ]}
        />

        <div className="mt-9 grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.9, ease: EASE }}
            className="max-w-[580px] text-pretty text-[17px] leading-[1.6] text-fg/70 sm:text-[19px]"
          >
            InboxAgent answers, refunds and resolves around 70% of your support tickets on its own. It follows your
            policies, writes in your brand&apos;s voice and works at 2&nbsp;AM as well as 2&nbsp;PM. Everything else
            waits for you as a ready-to-send draft.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9, ease: EASE }}
            className="flex flex-col gap-4 lg:items-end"
          >
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" arrow onClick={() => openSignup()}>
                Start free trial
              </Button>
              <Button size="lg" variant="outline" onClick={openDemo}>
                Book a 20-min demo
              </Button>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {["14 days free", "No credit card", "Live in an afternoon"].map((t) => (
                <li key={t} className="inline-flex items-center gap-1.5">
                  <Check size={12} className="text-accent" />
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 70, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.7, duration: 1.4, ease: EASE }}
          className="relative mt-14 sm:mt-20"
        >
          <AgentConsole />
          <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-fg/35">
            Live simulation · a real night shift at a Shopify store, sped up
          </p>
        </motion.div>
      </div>

      <LogoStrip />
    </section>
  );
}
