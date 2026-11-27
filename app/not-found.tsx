import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Stamp from "@/components/ui/Stamp";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="night grain relative flex min-h-[100svh] items-center overflow-hidden bg-bg pb-52 pt-36 sm:pb-56">
      {/* Setting sun: always peeks ~150px above the bottom edge, below the content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[calc(100%-150px)] aspect-square w-[min(1100px,130vw)] -translate-x-1/2 rounded-full bg-accent shadow-[0_0_200px_60px_rgba(255,92,40,0.25)]"
      />
      <div className="relative z-[2] mx-auto w-full max-w-site px-5 text-center sm:px-8">
        <div className="flex justify-center">
          <Stamp label="Return to sender" sub="Address unknown · 404" rotate={-6} instant />
        </div>
        <h1 className="mx-auto mt-10 max-w-[900px] text-[clamp(3rem,9vw,7rem)] font-semibold leading-[0.9] tracking-[-0.055em]">
          This page doesn&apos;t <span className="font-serif font-normal italic tracking-[-0.02em] text-accent">exist.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[460px] text-[17px] leading-relaxed text-fg/65">
          Either the link is wrong or our agent already resolved it. Either way, nothing here needs your attention.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg" arrow>
            Back to the homepage
          </Button>
          <Button href="/how-it-works" size="lg" variant="outline">
            See how it works
          </Button>
        </div>
      </div>
    </section>
  );
}
