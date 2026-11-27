"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Button from "@/components/ui/Button";
import RollingNumber from "@/components/ui/RollingNumber";
import Reveal from "@/components/ui/Reveal";
import { Check } from "@/components/ui/Icon";
import { useModals } from "@/components/modals/ModalProvider";
import { TIERS, priceFor, ANNUAL_DISCOUNT } from "@/lib/pricing";
import { cn } from "@/lib/cn";
import { fmt, usd } from "@/lib/format";

export default function PricingPlans() {
  const { openSignup, openContact } = useModals();
  const [annual, setAnnual] = useState(true);

  return (
    <div>
      <div className="flex justify-center">
        <div role="radiogroup" aria-label="Billing period" className="relative inline-flex rounded-full border border-fg/10 bg-raised p-1">
          {[
            { v: false, label: "Monthly" },
            { v: true, label: `Yearly · save ${ANNUAL_DISCOUNT * 100}%` },
          ].map((o) => (
            <button
              key={o.label}
              type="button"
              role="radio"
              aria-checked={annual === o.v}
              onClick={() => setAnnual(o.v)}
              className={cn(
                "relative rounded-full px-5 py-2.5 text-[14px] font-medium transition-colors duration-300",
                annual === o.v ? "text-bg" : "text-fg/60 hover:text-fg"
              )}
            >
              {annual === o.v && (
                <motion.span
                  layoutId="billing-pill"
                  className="absolute inset-0 rounded-full bg-fg"
                  transition={{ type: "spring", stiffness: 450, damping: 36 }}
                />
              )}
              <span className="relative">{o.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:items-stretch">
        {TIERS.map((tier, idx) => {
          const featured = tier.highlight;
          const price = priceFor(tier, annual);
          return (
            <Reveal key={tier.id} delay={idx * 0.08} className="h-full">
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-[28px] p-7 sm:p-8",
                  featured
                    ? "night grain bg-bg text-fg shadow-[0_40px_80px_-40px_rgba(9,10,14,.8)]"
                    : "border border-fg/10 bg-raised"
                )}
              >
                <div className="relative z-[2] flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[20px] font-semibold tracking-[-0.03em]">{tier.name}</h3>
                    {featured && (
                      <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#1A0B04]">
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-[14.5px] text-muted">{tier.blurb}</p>

                  <div className="mt-8 flex items-end gap-2">
                    <span className="text-[56px] font-semibold leading-none tracking-[-0.055em]">
                      <RollingNumber value={price} format={usd} />
                    </span>
                    <span className="pb-1.5 text-[14px] text-muted">/ month</span>
                  </div>
                  <p className="mt-2 h-5 font-mono text-[11.5px] text-muted">
                    {annual ? `Billed ${usd(price * 12)} yearly` : "Billed monthly · cancel anytime"}
                  </p>

                  <div className="mt-7">
                    {tier.id === "scale" ? (
                      <Button
                        variant="outline"
                        size="lg"
                        className="w-full"
                        onClick={() => openContact("sales", `Interested in the Scale plan (${annual ? "yearly" : "monthly"}).`)}
                      >
                        Talk to sales
                      </Button>
                    ) : (
                      <Button
                        variant={featured ? "primary" : "solid"}
                        size="lg"
                        arrow
                        className="w-full"
                        onClick={() => openSignup({ plan: tier.name })}
                      >
                        Start free trial
                      </Button>
                    )}
                  </div>

                  <ul className="mt-8 space-y-3 border-t border-fg/10 pt-7">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[14.5px]">
                        <Check size={16} className={cn("mt-0.5 shrink-0", featured ? "text-accent" : "text-fg/70")} />
                        <span className="text-fg/80">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto pt-8 font-mono text-[11px] text-muted">
                    {fmt(tier.tickets)} tickets included · then {usd(tier.overage * 100)} per extra 100
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>

      <p className="mt-10 text-center text-[14px] text-muted">
        Every plan: 14-day free trial · shadow mode · unlimited seats · cancel anytime.{" "}
        <button
          type="button"
          onClick={() => openContact("sales", "We handle more than 25,000 tickets a month.")}
          className="font-medium text-fg underline decoration-fg/25 underline-offset-4 transition-colors hover:decoration-fg"
        >
          Over 25k tickets a month?
        </button>
      </p>
    </div>
  );
}
