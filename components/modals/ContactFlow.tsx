"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import Stamp from "@/components/ui/Stamp";
import { EMAIL_RE, submitLead } from "@/lib/submit";
import { FormError, Honeypot, SubmitButton, TextArea, TextField, panelMotion, useStepFocus } from "./Field";

export type ContactTopic = "sales" | "security" | "custom" | "human";

const COPY: Record<ContactTopic, { kicker: string; title: string; body: string; cta: string; placeholder: string; stamp: string }> = {
  sales: {
    kicker: "Sales",
    title: "Talk to sales",
    body: "Volume pricing, procurement, custom contracts. A human replies within one business day.",
    cta: "Send to sales",
    placeholder: "Roughly how many tickets a month, and which tools you use…",
    stamp: "Received",
  },
  security: {
    kicker: "Security",
    title: "Request the security pack",
    body: "SOC 2 Type II report, latest pen-test summary, DPA and sub-processor list. Shared under NDA.",
    cta: "Request the pack",
    placeholder: "Anything specific your security team needs?",
    stamp: "Requested",
  },
  custom: {
    kicker: "Custom preset",
    title: "Let's build your preset",
    body: "Tell us what you sell and how support works today. We'll draft a preset for your business, usually within 48 hours.",
    cta: "Send my brief",
    placeholder: "What you sell, your top 3 ticket types, tools you use…",
    stamp: "Brief in",
  },
  human: {
    kicker: "Talk to a human",
    title: "Ask us anything",
    body: "Yes, a real person. We usually reply within a few hours.",
    cta: "Send message",
    placeholder: "What would you like to know?",
    stamp: "Sent",
  },
};

export default function ContactFlow({
  topic,
  context,
  onDone,
}: {
  topic: ContactTopic;
  context?: string;
  onDone: () => void;
}) {
  const copy = COPY[topic];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState(context ? `${context}\n\n` : "");
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = "Please add your name.";
    if (!EMAIL_RE.test(email.trim())) next.email = "That doesn't look like a valid email.";
    if (topic !== "security" && message.trim().length < 3) next.message = "A sentence or two helps us reply properly.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    setFormError(null);
    try {
      await submitLead("contact", { topic, name, email, company, message, context, website: trap });
      setDone(true);
    } catch (err) {
      setFormError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useStepFocus(done);
  const first = name.trim().split(/\s+/)[0];

  return (
    <div className="relative px-6 pb-7 pt-7 sm:px-8 sm:pb-8 sm:pt-8">
      <AnimatePresence mode="wait" initial={false}>
        {!done ? (
          <motion.form key="c1" {...panelMotion} onSubmit={submit} noValidate className="relative">
            <Honeypot value={trap} onChange={setTrap} />
            <span className="kicker">{copy.kicker}</span>
            <h2 id="modal-title" tabIndex={-1} className="outline-none mt-5 text-[28px] font-semibold leading-[1.08] tracking-[-0.035em]">
              {copy.title}
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">{copy.body}</p>
            <div className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} data-autofocus />
                <TextField label="Company" optional autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
              </div>
              <TextField
                label="Work email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />
              <TextArea
                label="Message"
                optional={topic === "security"}
                placeholder={copy.placeholder}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                error={errors.message}
              />
            </div>
            <div className="mt-5">
              <FormError message={formError} />
            </div>
            <div className="mt-5">
              <SubmitButton loading={loading}>{copy.cta}</SubmitButton>
            </div>
          </motion.form>
        ) : (
          <motion.div key="c2" {...panelMotion} aria-live="polite">
            <div className="flex h-24 items-center">
              <Stamp label={copy.stamp} sub="Reply < 24h" rotate={-7} />
            </div>
            <h2 id="modal-title" tabIndex={-1} className="outline-none text-[28px] font-semibold leading-[1.08] tracking-[-0.035em]">
              Thanks{first ? `, ${first}` : ""}.
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
              It&apos;s with the team. We&apos;ll reply to <span className="font-medium text-fg">{email}</span> within one
              business day — written by a person, promise.
            </p>
            <button
              type="button"
              onClick={onDone}
              className="mt-7 h-12 w-full rounded-full bg-fg text-[14.5px] font-medium text-bg transition-colors hover:bg-fg/85"
            >
              Done
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
