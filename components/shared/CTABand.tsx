"use client";

import Button from "@/components/ui/Button";
import Words, { type Segment } from "@/components/ui/Words";
import Reveal from "@/components/ui/Reveal";
import { useModals } from "@/components/modals/ModalProvider";

export default function CTABand({
  kicker = "Ready when you are",
  segments = [
    { text: "Start tonight." },
    { text: "Wake up to inbox zero.", className: "font-serif font-normal italic tracking-[-0.02em] text-accent" },
  ],
  body = "14 days free on the Growth plan. Shadow mode from night one, so nothing is sent until you say so.",
}: {
  kicker?: string;
  segments?: Segment[];
  body?: string;
}) {
  const { openSignup, openDemo } = useModals();
  return (
    <section className="day bg-bg px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="night grain relative overflow-hidden rounded-[32px] bg-bg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[60%] left-1/2 aspect-square w-[min(90vw,760px)] -translate-x-1/2 rounded-full bg-accent/90 shadow-[0_0_160px_40px_rgba(255,92,40,0.3)]"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#090A0E] via-[#090A0E]/85 to-transparent" />
        <div className="relative z-[2] mx-auto max-w-site px-6 pb-40 pt-24 text-center sm:px-8 sm:pb-52 sm:pt-32">
          <Reveal>
            <span className="kicker">{kicker}</span>
          </Reveal>
          <Words
            className="mx-auto mt-6 max-w-[900px] text-[clamp(2.6rem,6.6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
            segments={segments}
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-[520px] text-[17px] leading-relaxed text-fg/65">{body}</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" arrow onClick={() => openSignup()}>
                Start free trial
              </Button>
              <Button size="lg" variant="outline" onClick={openDemo}>
                Book a 20-min demo
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
