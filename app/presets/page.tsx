import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import PresetGallery from "@/components/presets/PresetGallery";
import CustomPresetCTA from "@/components/presets/CustomPresetCTA";
import CTABand from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "Presets",
  description:
    "Ready-made InboxAgent setups for DTC brands, subscription boxes, SaaS, marketplaces and service businesses, with intents, policies and integrations pre-wired.",
  alternates: { canonical: "/presets" },
};

export default function PresetsPage() {
  return (
    <>
      <PageHero
        kicker="Presets"
        segments={[
          { text: "Start from a preset." },
          { text: "Ship by dinner.", className: "font-serif font-normal italic tracking-[-0.02em] text-accent" },
        ]}
        intro="Each preset ships with intents, policies, tone and integrations pre-wired for your kind of business. Tweak anything, or nothing at all."
      />
      <PresetGallery />
      <CustomPresetCTA />
      <CTABand />
    </>
  );
}
