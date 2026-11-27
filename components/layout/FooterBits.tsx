"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useModals } from "@/components/modals/ModalProvider";

/** Visitor's local time, rendered client-side only (no hydration mismatch). */
export function LocalTime() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () =>
      setNow(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="tabular-nums" suppressHydrationWarning>
      {now ?? "--:--"}
    </span>
  );
}

export function FooterAction({
  action,
  children,
}: {
  action: "demo" | "sales" | "login" | "human" | "signup";
  children: ReactNode;
}) {
  const { openDemo, openContact, openLogin, openSignup } = useModals();
  const run = () => {
    if (action === "demo") openDemo();
    else if (action === "login") openLogin();
    else if (action === "signup") openSignup();
    else openContact(action);
  };
  return (
    <button type="button" onClick={run} className="text-left transition-colors hover:text-fg">
      {children}
    </button>
  );
}
