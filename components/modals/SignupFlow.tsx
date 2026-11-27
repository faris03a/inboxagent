"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import BrandIcon from "@/components/ui/BrandIcon";
import { Inbox, Mail, ArrowLeft, Check } from "@/components/ui/Icon";
import Stamp from "@/components/ui/Stamp";
import { EMAIL_RE, submitLead } from "@/lib/submit";
import type { BrandKey } from "@/lib/brands";
import { Choice, FormError, Honeypot, StepDots, SubmitButton, TextField, panelMotion, useStepFocus } from "./Field";

const HELPDESKS: { id: string; label: string; brand?: BrandKey }[] = [
  { id: "gmail", label: "Gmail", brand: "gmail" },
  { id: "outlook", label: "Outlook" },
  { id: "zendesk", label: "Zendesk", brand: "zendesk" },
  { id: "intercom", label: "Intercom", brand: "intercom" },
  { id: "helpscout", label: "Help Scout", brand: "helpscout" },
  { id: "shopify", label: "Shopify Inbox", brand: "shopify" },
  { id: "gorgias", label: "Gorgias" },
  { id: "other", label: "Something else" },
];

const VOLUMES = ["Under 500", "500 to 2k", "2k to 10k", "10k +"];

export default function SignupFlow({
  plan,
  preset,
  email: initialEmail = "",
  onLogin,
  onDemo,
  onDone,
}: {
  plan?: string;
  preset?: string;
  email?: string;
  onLogin: () => void;
  onDemo: () => void;
  onDone: () => void;
}) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState(initialEmail);
  const [helpdesk, setHelpdesk] = useState<string | null>(null);
  const [volume, setVolume] = useState<string | null>(null);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; helpdesk?: string; volume?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useStepFocus(step);
  const first = name.trim().split(/\s+/)[0] || "there";
  const helpdeskLabel = HELPDESKS.find((h) => h.id === helpdesk)?.label ?? "your inbox";

  const toStep2 = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = "What should we call you?";
    if (!EMAIL_RE.test(email.trim())) next.email = "That doesn't look like a valid email.";
    setErrors(next);
    if (Object.keys(next).length === 0) setStep(2);
  };

  const finish = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!helpdesk) next.helpdesk = "Pick one. You can connect more later.";
    if (!volume) next.volume = "A rough guess is fine.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    setFormError(null);
    try {
      await submitLead("trial", {
        name,
        email,
        helpdesk: helpdeskLabel,
        volume: volume ?? "",
        plan,
        preset,
        website: trap,
      });
      setStep(3);
    } catch (err) {
      setFormError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const context = preset ? `Preset · ${preset}` : plan ? `${plan} plan` : "Free trial · 14 days";

  return (
    <div className="relative px-6 pb-7 pt-7 sm:px-8 sm:pb-8 sm:pt-8">
      <AnimatePresence mode="wait" initial={false}>
        {step === 1 && (
          <motion.form key="s1" {...panelMotion} onSubmit={toStep2} noValidate>
            <div className="flex items-center justify-between pr-10">
              <span className="kicker">{context}</span>
              <StepDots step={1} total={2} />
            </div>
            <h2 id="modal-title" tabIndex={-1} className="outline-none mt-5 text-[28px] font-semibold leading-[1.08] tracking-[-0.035em]">
              Put your inbox on <span className="font-serif text-[1.12em] font-normal italic tracking-[-0.01em]">autopilot.</span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
              14 days on the full Growth plan. No credit card. Your agent starts in shadow mode, so nothing is sent
              without you.
            </p>
            <div className="mt-6 space-y-4">
              <TextField
                label="Your name"
                autoComplete="name"
                placeholder="Maya Fischer"
                value={name}
                onChange={(e) => setName(e.target.value)}
                error={errors.name}
                data-autofocus
              />
              <TextField
                label="Work email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="maya@yourbrand.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />
            </div>
            <div className="mt-6">
              <SubmitButton loading={false}>Continue</SubmitButton>
            </div>
            <p className="mt-4 text-center text-[12.5px] leading-relaxed text-muted">
              Already have an account?{" "}
              <button type="button" onClick={onLogin} className="font-medium text-fg underline-offset-4 hover:underline">
                Log in
              </button>
              <span className="mx-1.5 text-fg/20">·</span>
              By continuing you agree to the{" "}
              <Link href="/terms" className="underline decoration-fg/25 underline-offset-4 hover:decoration-fg">
                Terms
              </Link>{" "}
              &{" "}
              <Link href="/privacy" className="underline decoration-fg/25 underline-offset-4 hover:decoration-fg">
                Privacy
              </Link>
              .
            </p>
          </motion.form>
        )}

        {step === 2 && (
          <motion.form key="s2" {...panelMotion} onSubmit={finish} noValidate className="relative">
            <Honeypot value={trap} onChange={setTrap} />
            <div className="flex items-center justify-between pr-10">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="-ml-1 inline-flex items-center gap-1.5 rounded-full px-1 text-[13px] text-muted transition-colors hover:text-fg"
              >
                <ArrowLeft size={15} /> Back
              </button>
              <StepDots step={2} total={2} />
            </div>
            <h2 id="modal-title" tabIndex={-1} className="outline-none mt-5 text-[26px] font-semibold leading-[1.1] tracking-[-0.035em]">
              Where do your tickets live today, {first}?
            </h2>
            <p className="mt-2 text-[14.5px] text-muted">We&apos;ll tailor the setup to it. You can connect more later.</p>

            <fieldset className="mt-5">
              <legend className="sr-only">Support inbox</legend>
              <div className="grid grid-cols-2 gap-2">
                {HELPDESKS.map((h) => (
                  <Choice
                    key={h.id}
                    selected={helpdesk === h.id}
                    onSelect={() => setHelpdesk(h.id)}
                    className="h-11 px-3"
                  >
                    {h.brand ? (
                      <BrandIcon brand={h.brand} size={15} color={helpdesk === h.id ? "current" : "brand"} />
                    ) : h.id === "outlook" ? (
                      <Mail size={16} />
                    ) : (
                      <Inbox size={16} />
                    )}
                    <span className="truncate">{h.label}</span>
                  </Choice>
                ))}
              </div>
              {errors.helpdesk && <p className="mt-2 text-[12.5px] text-[#C2361B]">{errors.helpdesk}</p>}
            </fieldset>

            <fieldset className="mt-5">
              <legend className="mb-2 text-[13px] font-medium text-fg/80">Tickets per month</legend>
              <div className="grid grid-cols-4 gap-2">
                {VOLUMES.map((v) => (
                  <Choice key={v} selected={volume === v} onSelect={() => setVolume(v)} className="h-11 px-1 text-[13px]">
                    {v}
                  </Choice>
                ))}
              </div>
              {errors.volume && <p className="mt-2 text-[12.5px] text-[#C2361B]">{errors.volume}</p>}
            </fieldset>

            <div className="mt-5">
              <FormError message={formError} />
            </div>
            <div className="mt-5">
              <SubmitButton loading={loading}>Create my agent</SubmitButton>
            </div>
          </motion.form>
        )}

        {step === 3 && (
          <motion.div key="s3" {...panelMotion} aria-live="polite">
            <div className="flex h-24 items-center">
              <Stamp label="On shift" sub="Shadow mode" rotate={-6} />
            </div>
            <h2 id="modal-title" tabIndex={-1} className="outline-none text-[28px] font-semibold leading-[1.08] tracking-[-0.035em]">
              You&apos;re in, {first}.
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
              We sent a setup link to <span className="font-medium text-fg">{email}</span>. Here&apos;s what happens
              next:
            </p>
            <ol className="mt-6 space-y-3">
              {[
                ["Confirm your email", "1 minute"],
                [`Connect ${helpdeskLabel}`, "2 clicks"],
                ["Your agent shadows tonight's tickets", "Report at 7:00 AM"],
              ].map(([title, meta], i) => (
                <li key={title} className="flex items-center gap-3.5 rounded-2xl border border-fg/10 bg-raised p-3.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-fg font-mono text-[12px] text-bg">
                    {i === 0 ? <Check size={14} /> : i + 1}
                  </span>
                  <span className="flex-1 text-[14.5px] font-medium">{title}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">{meta}</span>
                </li>
              ))}
            </ol>
            <div className="mt-7 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={onDemo}
                className="h-12 rounded-full border border-fg/15 text-[14.5px] font-medium transition-colors hover:border-fg/35"
              >
                Book onboarding call
              </button>
              <button
                type="button"
                onClick={onDone}
                className="h-12 rounded-full bg-fg text-[14.5px] font-medium text-bg transition-colors hover:bg-fg/85"
              >
                Done
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
