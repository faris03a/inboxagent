import { useId } from "react";
import { cn } from "@/lib/cn";

/**
 * The mark: an envelope whose flap breaks out as a check mark.
 * Mail in, resolved out.
 */
export function LogoMark({
  className,
  size = 26,
  mono = false,
}: {
  className?: string;
  size?: number;
  mono?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <mask id={`m-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">
          <rect width="32" height="32" fill="#fff" />
          <path
            d="M4.6 11.2 13.4 18.6 29 4.2"
            stroke="#000"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </mask>
      </defs>
      <rect
        x="3"
        y="9"
        width="22.5"
        height="17"
        rx="3.6"
        stroke="currentColor"
        strokeWidth="2.4"
        mask={`url(#m-${id})`}
      />
      <path
        d="M4.6 11.2 13.4 18.6 29 4.2"
        stroke={mono ? "currentColor" : "rgb(var(--accent))"}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className, size = 26 }: { className?: string; size?: number }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-fg", className)}>
      <LogoMark size={size} />
      <span className="text-[17px] font-semibold tracking-[-0.035em]">InboxAgent</span>
    </span>
  );
}
