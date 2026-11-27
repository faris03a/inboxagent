"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import BrandIcon from "@/components/ui/BrandIcon";
import { Database, Eye, History, Key, Lock, Pause, Shield, Sliders } from "@/components/ui/Icon";
import { useModals } from "@/components/modals/ModalProvider";

const EASE = [0.16, 1, 0.3, 1] as const;

function Connector({ label }: { label: string }) {
  return (
    <div className="relative flex min-h-[88px] items-center justify-center lg:min-h-0" aria-hidden="true">
      {/* dashed rule: vertical on mobile, horizontal on desktop */}
      <span className="absolute inset-y-0 left-1/2 border-l-[1.5px] border-dashed border-fg/30 lg:hidden" />
      <span className="absolute inset-x-0 top-1/2 hidden border-t-[1.5px] border-dashed border-fg/30 lg:block" />
      {/* data packet */}
      <span className="absolute left-1/2 h-2 w-2 -translate-x-1/2 animate-flow-y rounded-full bg-accent shadow-[0_0_14px_rgba(255,92,40,.9)] lg:hidden" />
      <span className="absolute top-1/2 hidden h-2 w-2 -translate-y-1/2 animate-flow-x rounded-full bg-accent shadow-[0_0_14px_rgba(255,92,40,.9)] lg:block" />
      <span className="relative rounded-full border border-fg/15 bg-bg px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-fg/70">
        {label}
      </span>
    </div>
  );
}

function Node({ title, children, dark }: { title: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={dark ? "night grain relative rounded-[24px] bg-bg p-6 text-fg" : "rounded-[24px] border border-fg/10 bg-raised p-6"}>
      <div className="relative z-[2]">
        <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">{title}</div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

function DataFlow() {
  return (
    <section className="day bg-bg py-24 sm:py-32" aria-labelledby="flow-title">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <Reveal>
          <span className="kicker">Data flow</span>
          <h2 id="flow-title" className="mt-5 max-w-[760px] text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-[1] tracking-[-0.045em]">
            Where your customers&apos; data goes.{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em]">And where it never does.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="mt-14">
          <div className="grid items-stretch lg:grid-cols-[1fr_120px_1.25fr_120px_1fr]">
            <Node title="Your tools">
              <ul className="space-y-3 text-[14px]">
                {(["gmail", "shopify", "stripe"] as const).map((b) => (
                  <li key={b} className="flex items-center gap-2.5">
                    <BrandIcon brand={b} size={16} />
                    {b === "gmail" ? "Inbox & helpdesk" : b === "shopify" ? "Orders & customers" : "Payments & refunds"}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[13px] leading-relaxed text-muted">Scoped OAuth tokens. Revoke any of them in one click.</p>
            </Node>
            <Connector label="TLS 1.3" />
            <Node title="InboxAgent workspace" dark>
              <ul className="space-y-3 text-[14px]">
                <li className="flex items-center gap-2.5">
                  <Lock size={16} className="text-accent" /> Isolated per customer, AES-256 at rest
                </li>
                <li className="flex items-center gap-2.5">
                  <Eye size={16} className="text-accent" /> Card numbers & IDs redacted before processing
                </li>
                <li className="flex items-center gap-2.5">
                  <History size={16} className="text-accent" /> Every read and action written to an audit log
                </li>
                <li className="flex items-center gap-2.5">
                  <Database size={16} className="text-accent" /> Hosted in the US or EU, your choice
                </li>
              </ul>
              <div className="mt-6 rounded-xl border border-fg/10 bg-fg/[0.04] p-3.5 font-mono text-[11.5px] leading-relaxed text-fg/70">
                LLM providers: zero-retention API agreements.
                <br />
                <span className="text-accent">Your data never trains any model.</span>
              </div>
            </Node>
            <Connector label="Your rules" />
            <Node title="Outcome">
              <ul className="space-y-3 text-[14px]">
                <li>Reply sent in your voice</li>
                <li>Refund within your limit</li>
                <li>Draft waiting for approval</li>
              </ul>
              <p className="mt-5 text-[13px] leading-relaxed text-muted">Everything reversible for 24 hours from the activity log.</p>
            </Node>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const SPEC = [
  { k: "Compliance", v: "SOC 2 Type II (annual audit) · GDPR · CCPA. DPA and sub-processor list available on request." },
  { k: "Encryption", v: "TLS 1.3 in transit. AES-256 at rest. Customer-managed keys on the Scale plan." },
  { k: "Data residency", v: "US by default. EU (Frankfurt) available on Scale, and data never leaves the region." },
  { k: "Model training", v: "None. Your content is never used to train general-purpose models, ours or any provider's." },
  { k: "Access control", v: "SSO / SAML, SCIM provisioning, role-based permissions and mandatory 2FA for staff." },
  { k: "Retention", v: "You choose: 30 days to 7 years. Delete a customer's data on request with one API call." },
  { k: "Testing", v: "Annual third-party penetration test and a continuously running bug bounty." },
  { k: "Availability", v: "Multi-zone hosting, 99.99% uptime SLA on Scale, public status page." },
];

const GUARDRAILS = [
  { icon: Sliders, t: "Spending caps", d: "Per-ticket and per-day limits on refunds and credits. The agent can't exceed them. Above a cap it can only draft." },
  { icon: Shield, t: "Approval rules", d: "Any intent, amount, customer tag or keyword can require a human before anything is sent." },
  { icon: Key, t: "Least privilege", d: "Read-only until you go live, then only the actions you enable. Scopes are visible and revocable." },
  { icon: Pause, t: "Kill switch", d: "Pause the agent instantly from Slack or the dashboard. Tickets fall back to your team untouched." },
];

export default function SecurityContent() {
  const { openContact } = useModals();
  return (
    <>
      <DataFlow />

      <section className="day border-t border-fg/10 bg-bg py-24 sm:py-32" aria-labelledby="spec-title">
        <div className="mx-auto grid max-w-site gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <span className="kicker">Spec sheet</span>
            <h2 id="spec-title" className="mt-5 text-[clamp(2.2rem,4.4vw,3.4rem)] font-semibold leading-[1] tracking-[-0.045em]">
              The details your security team will ask for.
            </h2>
          </Reveal>
          <dl className="border-t border-fg/10">
            {SPEC.map((s, i) => (
              <motion.div
                key={s.k}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.03 }}
                className="grid gap-2 border-b border-fg/10 py-6 sm:grid-cols-[180px_1fr] sm:gap-8"
              >
                <dt className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted">{s.k}</dt>
                <dd className="text-[16px] leading-relaxed text-fg/85">{s.v}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </section>

      <section className="day border-t border-fg/10 bg-bg py-24 sm:py-32" aria-labelledby="guard-title">
        <div className="mx-auto max-w-site px-5 sm:px-8">
          <Reveal>
            <span className="kicker">Guardrails</span>
            <h2 id="guard-title" className="mt-5 max-w-[720px] text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-[1] tracking-[-0.045em]">
              An agent with a{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em]">very short leash.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[26px] border border-fg/10 bg-fg/10 sm:grid-cols-2 lg:grid-cols-4">
            {GUARDRAILS.map((g, i) => (
              <motion.div
                key={g.t}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-bg p-7"
              >
                <g.icon size={22} className="text-accent" />
                <h3 className="mt-10 text-[19px] font-semibold tracking-[-0.02em]">{g.t}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-fg/60">{g.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="pack" className="day scroll-mt-24 bg-bg pb-24 sm:pb-32" aria-labelledby="pack-title">
        <div className="mx-auto max-w-site px-5 sm:px-8">
          <Reveal>
            <div className="night grain relative grid items-center gap-8 overflow-hidden rounded-[28px] bg-bg p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
              <div className="relative z-[2]">
                <span className="kicker">Security pack</span>
                <h2 id="pack-title" className="mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
                  Need the paperwork?
                </h2>
                <p className="mt-3 max-w-[540px] text-[16px] leading-relaxed text-fg/65">
                  SOC 2 Type II report, latest pen-test summary, DPA and sub-processor list, shared under NDA and usually
                  the same day.
                </p>
              </div>
              <div className="relative z-[2] flex flex-col gap-3 sm:flex-row">
                <Button size="lg" arrow onClick={() => openContact("security")}>
                  Request security pack
                </Button>
                <Button size="lg" variant="outline" onClick={() => openContact("security", "Vulnerability report: ")}>
                  Report a vulnerability
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
