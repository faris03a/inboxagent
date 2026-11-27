"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { X } from "@/components/ui/Icon";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Modal({
  open,
  onClose,
  onExitComplete,
  children,
  labelledBy = "modal-title",
  focusKey,
  variant = "dialog",
}: {
  open: boolean;
  onClose: () => void;
  onExitComplete?: () => void;
  children: ReactNode;
  labelledBy?: string;
  focusKey?: number | string;
  variant?: "dialog" | "drawer";
}) {
  const drawer = variant === "drawer";
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement | null;

    const body = document.body;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
      restoreRef.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  // Move focus into the dialog on open, and again whenever the content swaps
  // (e.g. "Log in" inside the signup flow hands off to the login flow).
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const target =
        panel.querySelector<HTMLElement>("[data-autofocus]") ??
        panel.querySelector<HTMLElement>("form input:not([tabindex='-1']), form textarea") ??
        panel.querySelector<HTMLElement>(FOCUSABLE);
      target?.focus({ preventScroll: true });
    }, 90);
    return () => window.clearTimeout(t);
  }, [open, focusKey]);

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {open && (
        <div
          className={
            drawer
              ? "fixed inset-0 z-[100] flex items-end justify-center sm:items-stretch sm:justify-end"
              : "fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
          }
        >
          <motion.div
            className="absolute inset-0 bg-[#06070A]/75 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => onCloseRef.current()}
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className={
              drawer
                ? "day relative max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-[26px] bg-bg text-fg shadow-[0_40px_120px_-30px_rgba(0,0,0,.7)] sm:max-h-none sm:max-w-[540px] sm:rounded-none"
                : "day relative max-h-[92dvh] w-full overflow-y-auto overscroll-contain rounded-t-[26px] bg-bg text-fg shadow-[0_40px_120px_-30px_rgba(0,0,0,.7)] sm:max-w-[500px] sm:rounded-[26px]"
            }
            initial={drawer ? { opacity: 0, x: 60 } : { opacity: 0, y: 48, scale: 0.98 }}
            animate={drawer ? { opacity: 1, x: 0 } : { opacity: 1, y: 0, scale: 1 }}
            exit={
              drawer
                ? { opacity: 0, x: 40, transition: { duration: 0.22 } }
                : { opacity: 0, y: 28, scale: 0.98, transition: { duration: 0.22 } }
            }
            transition={{ type: "spring", stiffness: 420, damping: 38 }}
          >
            <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-fg/15 sm:hidden" aria-hidden="true" />
            <button
              type="button"
              onClick={() => onCloseRef.current()}
              aria-label="Close dialog"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full text-fg/60 transition-colors hover:bg-fg/[0.06] hover:text-fg"
            >
              <X size={18} />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
