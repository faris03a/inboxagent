import type { ReactNode } from "react";

export default function LegalPage({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <article className="day bg-bg pb-28 pt-36 sm:pb-36 sm:pt-48">
      <div className="mx-auto max-w-[760px] px-5 sm:px-8">
        <span className="kicker">Legal · Updated {updated}</span>
        <h1 className="mt-6 text-[clamp(2.8rem,7vw,5rem)] font-semibold leading-[0.95] tracking-[-0.05em]">{title}</h1>
        <p className="mt-8 text-[19px] leading-[1.6] text-fg/70">{intro}</p>
        <div className="prose-legal mt-4 border-t border-fg/10 pt-2">{children}</div>
      </div>
    </article>
  );
}
