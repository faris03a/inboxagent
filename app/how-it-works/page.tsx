import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import SetupTimeline from "@/components/how/SetupTimeline";
import CTABand from "@/components/shared/CTABand";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Connect your inbox, teach it your policies, run it in shadow mode, then put safe ticket types on autopilot. Most teams are set up in an afternoon.",
  alternates: { canonical: "/how-it-works" },
};

const QUICK = [
  { v: "~45 min", l: "Hands-on setup time" },
  { v: "Night 1", l: "Shadow mode starts" },
  { v: "Week 1", l: "First intents on autopilot" },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        kicker="How it works"
        segments={[
          { text: "From connected inbox to" },
          { text: "autopilot", className: "font-serif font-normal italic tracking-[-0.02em] text-accent" },
          { text: "in an afternoon." },
        ]}
        intro="No migration, no training course, no consultants. Five steps — and you stay in control of every one of them."
      >
        <dl className="mt-12 grid max-w-[720px] grid-cols-3 gap-6 border-t border-fg/10 pt-8">
          {QUICK.map((q) => (
            <div key={q.l}>
              <dt className="sr-only">{q.l}</dt>
              <dd className="text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-none tracking-[-0.045em]">{q.v}</dd>
              <dd className="mt-2 text-[13.5px] text-muted">{q.l}</dd>
            </div>
          ))}
        </dl>
      </PageHero>
      <SetupTimeline />
      <CTABand
        kicker="Your first night shift"
        segments={[
          { text: "Connect tonight." },
          { text: "Read the report at 7.", className: "font-serif font-normal italic tracking-[-0.02em] text-accent" },
        ]}
      />
    </>
  );
}
