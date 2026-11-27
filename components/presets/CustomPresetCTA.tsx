"use client";

import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { useModals } from "@/components/modals/ModalProvider";

export default function CustomPresetCTA() {
  const { openContact } = useModals();
  return (
    <section className="day bg-bg pb-28 sm:pb-36">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <Reveal>
          <div className="grid items-center gap-8 rounded-[28px] border border-dashed border-fg/20 p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
            <div>
              <span className="kicker">Custom preset</span>
              <h2 className="mt-4 text-[clamp(1.9rem,3.6vw,2.9rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
                Don&apos;t see your business?{" "}
                <span className="font-serif font-normal italic tracking-[-0.01em]">We&apos;ll build yours.</span>
              </h2>
              <p className="mt-4 max-w-[560px] text-[16px] leading-relaxed text-fg/65">
                Tell us what you sell and what lands in your inbox. We&apos;ll draft a preset for your business,
                usually within 48 hours and free during your trial.
              </p>
            </div>
            <Button size="lg" variant="solid" arrow onClick={() => openContact("custom")}>
              Request a custom preset
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
