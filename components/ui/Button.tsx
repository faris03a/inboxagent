import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight } from "./Icon";

type Variant = "primary" | "solid" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

type Common = {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type AsButton = Common & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = Common & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

const base =
  "group relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-[#1A0B04] shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_10px_30px_-12px_rgb(var(--accent)/.9)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,.35),0_14px_36px_-10px_rgb(var(--accent)/1)] hover:bg-[#ff6c3d]",
  solid: "bg-fg text-bg hover:bg-fg/85",
  outline: "border border-fg/15 text-fg hover:border-fg/35 hover:bg-fg/[0.04]",
  ghost: "text-fg/75 hover:text-fg",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13.5px]",
  md: "h-11 px-5 text-[14.5px]",
  lg: "h-[52px] px-6 text-[15.5px]",
};

/** Label that rolls up on hover. The duplicate is hidden from assistive tech. */
function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex overflow-hidden">
      <span className="inline-block transition-transform duration-500 ease-out-expo group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-block translate-y-full transition-transform duration-500 ease-out-expo group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

export default function Button(props: AsButton | AsLink) {
  const { variant = "primary", size = "md", arrow, className, children, ...rest } = props;
  const classes = cn(base, variants[variant], sizes[size], className);
  const inner = (
    <>
      <Roll>{children}</Roll>
      {arrow && (
        <ArrowRight
          size={size === "lg" ? 18 : 16}
          className="-mr-0.5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (typeof rest.href === "string") {
    const { href, ...anchor } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
    const external = /^(https?:|mailto:)/.test(href);
    if (external) {
      return (
        <a href={href} className={classes} {...anchor}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchor}>
        {inner}
      </Link>
    );
  }

  const { type = "button", ...button } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} className={classes} {...button}>
      {inner}
    </button>
  );
}
