import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

export default function Marquee({
  children,
  duration = 40,
  className,
  gap = "4rem",
}: {
  children: ReactNode;
  duration?: number;
  className?: string;
  gap?: string;
}) {
  const style = { "--marquee-duration": `${duration}s`, "--gap": gap } as CSSProperties;
  return (
    <div className={cn("group flex overflow-hidden mask-fade-x", className)} style={style}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center gap-[var(--gap)] pr-[var(--gap)]">{children}</div>
        <div aria-hidden="true" className="flex shrink-0 items-center gap-[var(--gap)] pr-[var(--gap)]">
          {children}
        </div>
      </div>
    </div>
  );
}
