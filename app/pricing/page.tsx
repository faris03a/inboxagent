import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import PricingPlans from "@/components/shared/PricingPlans";
import CompareTable from "@/components/pricing/CompareTable";
import PricingFAQ from "@/components/pricing/PricingFAQ";
import CTABand from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple plans priced by ticket volume, not seats. Starter $99, Growth $399, Scale $1,299 a month. 14-day free trial, no credit card.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        kicker="Pricing"
        segments={[
          { text: "Costs less than one hire." },
          { text: "Works all three shifts.", className: "font-serif font-normal italic tracking-[-0.02em] text-accent" },
        ]}
        intro="Pay for the tickets the agent handles — not for the people on your team. Every plan starts with a 14-day free trial, no credit card."
      />
      <section className="day bg-bg pb-8" aria-label="Plans">
        <div className="mx-auto max-w-site px-5 sm:px-8">
          <PricingPlans />
        </div>
      </section>
      <CompareTable />
      <PricingFAQ />
      <CTABand />
    </>
  );
}
