"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Mail } from "@/components/ui/Icon";
import { EMAIL_RE, submitLead } from "@/lib/submit";
import { FormError, Honeypot, SubmitButton, TextField, panelMotion, useStepFocus } from "./Field";

export default function LoginFlow({ onSignup }: { onSignup: () => void }) {
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [resent, setResent] = useState(false);

  useStepFocus(sent);

  const send = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Enter the email you signed up with.");
      return;
    }
    setError(undefined);
    setFormError(null);
    setLoading(true);
    try {
      await submitLead("login", { email, website: trap });
      if (sent) setResent(true);
      setSent(true);
    } catch (err) {
      setFormError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative px-6 pb-7 pt-7 sm:px-8 sm:pb-8 sm:pt-8">
      <AnimatePresence mode="wait" initial={false}>
        {!sent ? (
          <motion.form key="l1" {...panelMotion} onSubmit={send} noValidate className="relative">
            <Honeypot value={trap} onChange={setTrap} />
            <span className="kicker">Welcome back</span>
            <h2 id="modal-title" tabIndex={-1} className="outline-none mt-5 text-[28px] font-semibold leading-[1.08] tracking-[-0.035em]">
              Log in to InboxAgent
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
              We&apos;ll email you a one-time sign-in link. No password to remember.
            </p>
            <div className="mt-6">
              <TextField
                label="Work email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@yourbrand.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={error}
                data-autofocus
              />
            </div>
            <div className="mt-4">
              <FormError message={formError} />
            </div>
            <div className="mt-5">
              <SubmitButton loading={loading}>Email me a sign-in link</SubmitButton>
            </div>
            <p className="mt-4 text-center text-[13px] text-muted">
              New here?{" "}
              <button type="button" onClick={onSignup} className="font-medium text-fg underline-offset-4 hover:underline">
                Start a free trial
              </button>
            </p>
          </motion.form>
        ) : (
          <motion.div key="l2" {...panelMotion} aria-live="polite">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent/15 text-accent">
              <Mail size={26} />
            </span>
            <h2 id="modal-title" tabIndex={-1} className="outline-none mt-6 text-[28px] font-semibold leading-[1.08] tracking-[-0.035em]">
              Check your inbox
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
              We sent a sign-in link to <span className="font-medium text-fg">{email}</span>. It expires in 15 minutes.
            </p>
            {resent && <p className="mt-3 text-[13px] text-ok">A fresh link is on its way.</p>}
            <div className="mt-7 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setResent(false);
                }}
                className="h-12 rounded-full border border-fg/15 text-[14.5px] font-medium transition-colors hover:border-fg/35"
              >
                Use another email
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => send()}
                className="h-12 rounded-full bg-fg text-[14.5px] font-medium text-bg transition-colors hover:bg-fg/85 disabled:opacity-60"
              >
                {loading ? "Sending…" : "Resend link"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
