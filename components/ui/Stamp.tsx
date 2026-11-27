"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

/** Rubber-stamp mark used whenever something gets resolved. */
export default function Stamp({
  label,
  sub,
  tone = "accent",
  className,
  rotate = -8,
  instant = false,
}: {
  label: string;
  sub?: string;
  tone?: "accent" | "warn" | "fg";
  className?: string;
  rotate?: number;
  instant?: boolean;
}) {
  const color = tone === "accent" ? "text-accent" : tone === "warn" ? "text-warn" : "text-fg";
  return (
    <motion.div
      initial={instant ? false : { scale: 1.9, opacity: 0, rotate: rotate - 8 }}
      animate={{ scale: 1, opacity: 1, rotate }}
      transition={{ type: "spring", stiffness: 520, damping: 24, mass: 0.7 }}
      className={cn("stamp-ink pointer-events-none inline-block select-none", color, className)}
    >
      <div className="rounded-[9px] border-[2.5px] border-current p-[3px]">
        <div className="rounded-[5px] border border-current px-3 py-1 text-center font-mono uppercase leading-none">
          <div className="text-[13px] font-bold tracking-[0.2em]">{label}</div>
          {sub && <div className="mt-1 text-[9px] font-medium tracking-[0.22em] opacity-90">{sub}</div>}
        </div>
      </div>
    </motion.div>
  );
}
