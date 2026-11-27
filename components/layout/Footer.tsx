import Link from "next/link";
import { Logo, LogoMark } from "@/components/ui/Logo";
import { FooterAction, LocalTime } from "./FooterBits";

type Item = { label: string; href?: string; action?: "demo" | "sales" | "login" | "human" | "signup" };

const COLUMNS: { title: string; items: Item[] }[] = [
  {
    title: "Product",
    items: [
      { label: "How it works", href: "/how-it-works" },
      { label: "Presets", href: "/presets" },
      { label: "Pricing", href: "/pricing" },
      { label: "Security", href: "/security" },
    ],
  },
  {
    title: "Explore",
    items: [
      { label: "Live agent demo", href: "/#top" },
      { label: "Autopilot rules", href: "/#autopilot" },
      { label: "Integrations", href: "/#integrations" },
      { label: "ROI calculator", href: "/#roi" },
    ],
  },
  {
    title: "Talk to us",
    items: [
      { label: "Book a demo", action: "demo" },
      { label: "Contact sales", action: "sales" },
      { label: "Ask a human", action: "human" },
      { label: "Log in", action: "login" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Security pack", href: "/security#pack" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="night grain relative overflow-hidden bg-bg text-fg">
      <div className="relative z-[2] mx-auto max-w-site px-5 pt-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-[300px] text-[15px] leading-relaxed text-muted">
              The AI support agent that works the night shift — so you can wake up to inbox zero.
            </p>
            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-fg/10 px-3.5 py-2 font-mono text-[11.5px] text-fg/70">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
              </span>
              Agent on shift · <LocalTime /> your time
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h2 className="kicker">{col.title}</h2>
                <ul className="mt-5 space-y-3 text-[14.5px] text-fg/70">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <Link href={item.href} className="transition-colors hover:text-fg">
                          {item.label}
                        </Link>
                      ) : (
                        <FooterAction action={item.action!}>{item.label}</FooterAction>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-fg/10 py-7 text-[13px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} InboxAgent, Inc. All rights reserved.</p>
          <p>Made for everyone who used to answer support email at 2 AM.</p>
        </div>
      </div>

      {/* Oversized wordmark, cropped by the page edge */}
      <div aria-hidden="true" className="relative z-[1] -mb-[3.2vw] flex select-none items-end justify-center gap-[1.6vw] px-4">
        <LogoMark mono className="h-[11vw] w-[11vw] text-fg/[0.07]" />
        <span className="text-[17vw] font-semibold leading-[0.8] tracking-[-0.06em] text-fg/[0.06]">InboxAgent</span>
      </div>
    </footer>
  );
}
