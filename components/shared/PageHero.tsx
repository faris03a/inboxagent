"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import Words, { type Segment } from "@/components/ui/Words";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function PageHero({
  kicker,
  segments,
  intro,
  children,
}: {
  kicker: string;
  segments: Segment[];
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="day grain relative overflow-hidden bg-bg pb-16 pt-36 sm:pb-24 sm:pt-48">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[18vw] -top-[22vw] h-[52vw] w-[52vw] rounded-full bg-accent/[0.07]"
      />
      <div className="relative z-[2] mx-auto max-w-site px-5 sm:px-8">
        <motion.span
          className="kicker inline-block"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          {kicker}
        </motion.span>
        <Words
          as="h1"
          trigger="mount"
          delay={0.05}
          stagger={0.06}
          className="mt-6 max-w-[1050px] text-[clamp(2.9rem,7.6vw,6.75rem)] font-semibold leading-[0.92] tracking-[-0.055em]"
          segments={segments}
        />
        {intro && (
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: EASE }}
            className="mt-8 max-w-[620px] text-pretty text-[17px] leading-[1.65] text-fg/65 sm:text-[19px]"
          >
            {intro}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.9, ease: EASE }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
