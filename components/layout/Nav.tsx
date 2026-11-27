"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { useModals } from "@/components/modals/ModalProvider";
import { NAV_LINKS } from "@/lib/site";
import { cn } from "@/lib/cn";
import { ArrowUpRight } from "@/components/ui/Icon";

export default function Nav() {
  const pathname = usePathname();
  const { openSignup, openLogin, openDemo } = useModals();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="night pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <a
        href="#main"
        className="pointer-events-auto absolute left-4 top-4 z-[60] -translate-y-20 rounded-full bg-accent px-4 py-2 text-sm font-medium text-[#1A0B04] transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className={cn(
          "pointer-events-auto relative mx-auto flex h-[58px] max-w-site items-center justify-between rounded-full border pl-4 pr-2 transition-[background-color,border-color,box-shadow] duration-500 sm:pl-5",
          scrolled || menuOpen
            ? "border-white/[0.09] bg-[#0C0D12]/85 shadow-[0_18px_50px_-20px_rgba(0,0,0,.65)] backdrop-blur-xl"
            : "border-white/[0.06] bg-[#0C0D12]/45 backdrop-blur-md"
        )}
      >
        <Link href="/" aria-label="InboxAgent — home" className="rounded-full">
          <Logo />
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex" onMouseLeave={() => setHovered(null)}>
          {NAV_LINKS.map((l) => {
            const active = isActive(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  onMouseEnter={() => setHovered(l.href)}
                  onFocus={() => setHovered(l.href)}
                  className={cn(
                    "relative block rounded-full px-4 py-2 text-[14px] transition-colors duration-200",
                    active ? "text-fg" : "text-fg/60 hover:text-fg"
                  )}
                >
                  {hovered === l.href && (
                    <motion.span
                      layoutId="nav-hover"
                      className="absolute inset-0 rounded-full bg-white/[0.08]"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    />
                  )}
                  <span className="relative">{l.label}</span>
                  {active && (
                    <span className="absolute bottom-[3px] left-1/2 h-[3px] w-[3px] -translate-x-1/2 rounded-full bg-accent" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={openLogin}
            className="hidden h-9 items-center rounded-full px-3.5 text-[14px] text-fg/65 transition-colors hover:text-fg sm:inline-flex"
          >
            Log in
          </button>
          <Button size="sm" onClick={() => openSignup()} className="hidden min-[360px]:inline-flex">
            Start free trial
          </Button>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="ml-1 grid h-10 w-10 place-items-center rounded-full text-fg transition-colors hover:bg-white/[0.08] lg:hidden"
          >
            <span className="relative block h-3 w-[18px]">
              <span
                className={cn(
                  "absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-300 ease-out-expo",
                  menuOpen ? "top-[5px] rotate-45" : "top-0"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-300 ease-out-expo",
                  menuOpen ? "top-[5px] -rotate-45" : "top-[10px]"
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="pointer-events-auto fixed inset-0 -z-10 flex flex-col bg-night px-6 pb-8 pt-28 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {[{ href: "/", label: "Home" }, ...NAV_LINKS].map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setMenuOpen(false)}
                      className={cn(
                        "flex items-center justify-between border-b border-white/[0.07] py-4 text-[30px] font-medium tracking-[-0.035em]",
                        pathname === l.href ? "text-fg" : "text-fg/70"
                      )}
                    >
                      {l.label}
                      <ArrowUpRight size={22} className="text-fg/30" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="mt-auto grid gap-2.5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <Button
                size="lg"
                arrow
                onClick={() => {
                  setMenuOpen(false);
                  openSignup();
                }}
              >
                Start free trial
              </Button>
              <div className="grid grid-cols-2 gap-2.5">
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => {
                    setMenuOpen(false);
                    openDemo();
                  }}
                >
                  Book a demo
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => {
                    setMenuOpen(false);
                    openLogin();
                  }}
                >
                  Log in
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
