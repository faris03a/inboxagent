"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { fmt } from "@/lib/format";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function Digit({ value, delay }: { value: number; delay: number }) {
  return (
    <span className="relative inline-block" style={{ clipPath: "inset(0 -0.05em)", lineHeight: 1 }}>
      <span className="invisible">0</span>
      <motion.span
        className="absolute inset-x-0 top-0 flex flex-col items-center"
        initial={false}
        animate={{ y: `${-value * 10}%` }}
        transition={{ type: "spring", stiffness: 85, damping: 17, mass: 0.9, delay }}
      >
        {DIGITS.map((d) => (
          <span key={d} style={{ height: "1em", lineHeight: 1 }}>
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

/**
 * Odometer-style number. Digit columns are keyed from the right so a
 * column keeps its identity (and rolls) when the value changes.
 * Starts at zero and rolls up the first time it scrolls into view.
 */
export default function RollingNumber({
  value,
  format = fmt,
  className,
  startOnView = true,
}: {
  value: number;
  format?: (n: number) => string;
  className?: string;
  startOnView?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const active = !startOnView || inView;
  const text = format(value);
  const chars = text.split("");

  let digitsSeen = 0;
  const keyed = chars
    .map((c, idx) => ({ c, idx }))
    .reverse()
    .map(({ c, idx }) => {
      const isDigit = /\d/.test(c);
      const key = isDigit ? `d${digitsSeen++}` : `s${chars.length - idx}-${c}`;
      return { c, key, isDigit, order: digitsSeen };
    })
    .reverse();

  return (
    <span ref={ref} className={cn("inline-block whitespace-nowrap tabular-nums", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {keyed.map((k) =>
          k.isDigit ? (
            <Digit key={k.key} value={active ? Number(k.c) : 0} delay={active ? k.order * 0.035 : 0} />
          ) : (
            <span key={k.key}>{k.c}</span>
          )
        )}
      </span>
    </span>
  );
}
