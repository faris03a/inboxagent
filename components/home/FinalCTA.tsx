"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import Words from "@/components/ui/Words";
import Reveal from "@/components/ui/Reveal";
import { ArrowRight } from "@/components/ui/Icon";
import { useModals } from "@/components/modals/ModalProvider";
import { EMAIL_RE } from "@/lib/submit";

export default function FinalCTA() {
  const { openSignup, openDemo } = useModals();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Enter your work email to start.");
      return;
    }
    setError(null);
    openSignup({ email: email.trim() });
  };

  return (
    <section className="night grain relative overflow-hidden bg-bg pb-0 pt-28 sm:pt-40" aria-labelledby="cta-title">
      <div className="relative z-[2] mx-auto max-w-site px-5 text-center sm:px-8">
        <Reveal>
          <span className="kicker">11:58 PM · end of your day</span>
        </Reveal>
        <div id="cta-title">
          <Words
            className="mx-auto mt-6 max-w-[900px] text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.9] tracking-[-0.055em]"
            segments={[
              { text: "Tonight, take" },
              { br: true },
              { text: "the night off.", className: "font-serif font-normal italic tracking-[-0.02em] text-accent" },
            ]}
          />
        </div>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-7 max-w-[520px] text-[17px] leading-relaxed text-fg/65">
            Connect your inbox in minutes. InboxAgent shadows tonight&apos;s tickets and your first morning report lands
            at 7:00 AM.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <form onSubmit={submit} noValidate className="mx-auto mt-10 max-w-[520px]">
            <div className="flex flex-col gap-2 rounded-[22px] border border-fg/10 bg-fg/[0.04] p-2 backdrop-blur-sm transition-colors focus-within:border-fg/25 sm:flex-row sm:rounded-full">
              <label htmlFor="cta-email" className="sr-only">
                Work email
              </label>
              <input
                id="cta-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@yourbrand.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "cta-email-error" : undefined}
                className="h-12 flex-1 rounded-full bg-transparent px-5 text-[16px] text-fg outline-none placeholder:text-fg/35"
              />
              <button
                type="submit"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-[#1A0B04] shadow-[inset_0_1px_0_rgba(255,255,255,.35)] transition-[background-color,transform] duration-300 hover:bg-[#ff6c3d] active:scale-[0.97]"
              >
                Start free trial
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
            </div>
            <p id="cta-email-error" role="alert" className="mt-3 min-h-[20px] text-[13px] text-[#FF8A65]">
              {error}
            </p>
          </form>
          <p className="text-[14px] text-fg/50">
            Prefer a walkthrough?{" "}
            <button type="button" onClick={openDemo} className="text-fg underline decoration-fg/30 underline-offset-4 hover:decoration-fg">
              Book a 20-minute demo
            </button>
          </p>
        </Reveal>
      </div>

      {/* Sunset, bookending the sunrise */}
      <div aria-hidden="true" className="relative mt-20 h-[230px] overflow-hidden sm:mt-28 sm:h-[300px]">
        <div className="absolute inset-x-0 bottom-0 h-full bg-[radial-gradient(60%_80%_at_50%_100%,rgba(255,92,40,0.28),transparent_70%)]" />
        <motion.div
          initial={{ x: "-50%", y: "35%" }}
          whileInView={{ x: "-50%", y: "52%" }}
          viewport={{ once: false, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 left-1/2 aspect-square w-[min(80vw,560px)] rounded-full bg-accent shadow-[0_0_140px_30px_rgba(255,92,40,0.35)]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[34%] border-t border-fg/10 bg-bg">
          <div className="mx-auto mt-3 flex flex-col items-center gap-[6px]">
            {[46, 34, 24, 15, 8].map((w, i) => (
              <span key={w} className="block h-[3px] rounded-full bg-accent" style={{ width: `min(${w}vw, ${w * 8}px)`, opacity: 0.75 - i * 0.14 }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
