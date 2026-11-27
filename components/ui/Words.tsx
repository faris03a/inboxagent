"use client";

import { motion } from "framer-motion";
import { Fragment } from "react";
import { cn } from "@/lib/cn";
import { EASE_OUT_EXPO } from "./Reveal";

export type Segment = { text: string; className?: string } | { br: true; className?: string };

type Props = {
  segments: Segment[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  stagger?: number;
  /** "mount" animates immediately (hero); "view" waits until scrolled into view. */
  trigger?: "mount" | "view";
};

/**
 * Headline that rises word by word out of a clipped line.
 * The full sentence is exposed once via aria-label; the animated
 * word spans are hidden from assistive tech.
 */
export default function Words({
  segments,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.045,
  trigger = "view",
}: Props) {
  const Tag = motion[as] as typeof motion.h2;
  const label = segments
    .map((s) => ("br" in s ? " " : s.text))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();

  let i = 0;
  const animateProps =
    trigger === "mount"
      ? { initial: "hidden", animate: "shown" }
      : { initial: "hidden", whileInView: "shown", viewport: { once: true, margin: "0px 0px -12% 0px" } };

  return (
    <Tag className={cn("text-balance", className)} aria-label={label} {...animateProps}>
      {segments.map((seg, si) => {
        if ("br" in seg) return <br key={`br-${si}`} className={seg.className} />;
        const words = seg.text.split(" ").filter(Boolean);
        return (
          <Fragment key={si}>
            {words.map((w, wi) => {
              const n = i++;
              return (
                <Fragment key={`${si}-${wi}`}>
                  <span
                    aria-hidden="true"
                    className="inline-block overflow-hidden pb-[0.16em] -mb-[0.16em] pt-[0.04em] -mt-[0.04em] pr-[0.06em] -mr-[0.06em] align-bottom"
                  >
                    <motion.span
                      className={cn("inline-block will-change-transform", seg.className)}
                      variants={{
                        hidden: { y: "108%", rotate: 2 },
                        shown: {
                          y: "0%",
                          rotate: 0,
                          transition: { duration: 1, ease: EASE_OUT_EXPO, delay: delay + n * stagger },
                        },
                      }}
                    >
                      {w}
                    </motion.span>
                  </span>{" "}
                </Fragment>
              );
            })}
          </Fragment>
        );
      })}
    </Tag>
  );
}
