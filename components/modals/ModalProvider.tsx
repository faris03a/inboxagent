"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Modal from "./Modal";
import SignupFlow from "./SignupFlow";
import DemoFlow from "./DemoFlow";
import LoginFlow from "./LoginFlow";
import ContactFlow, { type ContactTopic } from "./ContactFlow";

type SignupOpts = { plan?: string; preset?: string; email?: string };

type ModalState =
  | ({ kind: "signup" } & SignupOpts)
  | { kind: "demo" }
  | { kind: "login" }
  | { kind: "contact"; topic: ContactTopic; context?: string };

type Ctx = {
  openSignup: (opts?: SignupOpts) => void;
  openDemo: () => void;
  openLogin: () => void;
  openContact: (topic: ContactTopic, context?: string) => void;
  close: () => void;
};

const ModalContext = createContext<Ctx | null>(null);

export function useModals() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModals must be used inside <ModalProvider>");
  return ctx;
}

export function ModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<ModalState | null>(null);
  const [nonce, setNonce] = useState(0);
  const pathname = usePathname();
  const firstPath = useRef(pathname);

  const show = useCallback((next: ModalState) => {
    setState(next);
    setNonce((n) => n + 1);
    setOpen(true);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // Navigating (e.g. clicking "Terms" inside a form) closes the dialog.
  useEffect(() => {
    if (pathname !== firstPath.current) {
      firstPath.current = pathname;
      setOpen(false);
    }
  }, [pathname]);

  const value = useMemo<Ctx>(
    () => ({
      openSignup: (opts) => show({ kind: "signup", ...opts }),
      openDemo: () => show({ kind: "demo" }),
      openLogin: () => show({ kind: "login" }),
      openContact: (topic, context) => show({ kind: "contact", topic, context }),
      close,
    }),
    [show, close]
  );

  return (
    <ModalContext.Provider value={value}>
      {children}
      <Modal open={open} onClose={close} onExitComplete={() => setState(null)} focusKey={nonce}>
        {state?.kind === "signup" && (
          <SignupFlow
            key={nonce}
            plan={state.plan}
            preset={state.preset}
            email={state.email}
            onLogin={value.openLogin}
            onDemo={value.openDemo}
            onDone={close}
          />
        )}
        {state?.kind === "demo" && <DemoFlow key={nonce} onDone={close} />}
        {state?.kind === "login" && <LoginFlow key={nonce} onSignup={() => value.openSignup()} />}
        {state?.kind === "contact" && (
          <ContactFlow key={nonce} topic={state.topic} context={state.context} onDone={close} />
        )}
      </Modal>
    </ModalContext.Provider>
  );
}
