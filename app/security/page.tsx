import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import SecurityContent from "@/components/security/SecurityContent";

export const metadata: Metadata = {
  title: "Security",
  description:
    "SOC 2 Type II, GDPR, encryption in transit and at rest, EU data residency, spending caps and a kill switch. Your data never trains AI models.",
  alternates: { canonical: "/security" },
};

const BADGES = ["SOC 2 Type II", "GDPR", "CCPA", "AES-256", "TLS 1.3", "SSO / SAML", "EU residency"];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        kicker="Security"
        segments={[
          { text: "Enterprise-grade security." },
          { text: "Startup-grade setup.", className: "font-serif font-normal italic tracking-[-0.02em] text-accent" },
        ]}
        intro="Your customers trust you with their orders, addresses and payment details. Here's exactly how we protect that trust — and how you stay in control of what the agent can do."
      >
        <ul className="mt-10 flex flex-wrap gap-2">
          {BADGES.map((b) => (
            <li
              key={b}
              className="rounded-full border border-fg/15 bg-raised/60 px-3.5 py-1.5 font-mono text-[11.5px] uppercase tracking-[0.1em] text-fg/75"
            >
              {b}
            </li>
          ))}
        </ul>
      </PageHero>
      <SecurityContent />
    </>
  );
}
