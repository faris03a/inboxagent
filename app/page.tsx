import Hero from "@/components/home/Hero";
import NightProblem from "@/components/home/NightProblem";
import Sunrise from "@/components/home/Sunrise";
import Anatomy from "@/components/home/Anatomy";
import ControlPanel from "@/components/home/ControlPanel";
import Integrations from "@/components/home/Integrations";
import Proof from "@/components/home/Proof";
import ROI from "@/components/home/ROI";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import PricingPlans from "@/components/shared/PricingPlans";
import Words from "@/components/ui/Words";
import Reveal from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import { TIERS } from "@/lib/pricing";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: site.name,
      url: site.url,
      logo: `${site.url}/apple-icon`,
    },
    {
      "@type": "SoftwareApplication",
      name: site.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: site.url,
      description: site.description,
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: Math.min(...TIERS.map((t) => t.monthly)),
        highPrice: Math.max(...TIERS.map((t) => t.monthly)),
        offerCount: TIERS.length,
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <NightProblem />
      <Sunrise />
      <Anatomy />
      <ControlPanel />
      <Integrations />
      <Proof />
      <ROI />
      <section id="pricing" className="day scroll-mt-20 border-t border-fg/10 bg-bg py-28 sm:py-36" aria-labelledby="pricing-title">
        <div className="mx-auto max-w-site px-5 sm:px-8">
          <div className="mx-auto max-w-[760px] text-center">
            <Reveal>
              <span className="kicker">Pricing</span>
            </Reveal>
            <div id="pricing-title">
              <Words
                className="mt-6 text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
                segments={[
                  { text: "Costs less than one hire." },
                  { text: "Works all three shifts.", className: "font-serif font-normal italic tracking-[-0.02em]" },
                ]}
              />
            </div>
          </div>
          <div className="mt-14">
            <PricingPlans />
          </div>
        </div>
      </section>
      <FAQ />
      <FinalCTA />
    </>
  );
}
