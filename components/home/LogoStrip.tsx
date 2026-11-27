import Marquee from "@/components/ui/Marquee";

/** Fictional customer wordmarks, each set in its own typographic voice. */
const MARKS = [
  <span key="1" className="text-[15px] font-semibold tracking-[0.32em]">NORTHWIND</span>,
  <span key="2" className="font-serif text-[25px] italic tracking-[-0.01em]">Lumen &amp; Co.</span>,
  <span key="3" className="font-mono text-[16px] tracking-[-0.02em]">parcel/theory</span>,
  <span key="4" className="text-[23px] font-black tracking-[-0.06em]">Halcyon</span>,
  <span key="5" className="inline-flex items-center gap-2 text-[21px] font-bold lowercase tracking-[-0.04em]">
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C7 7 5 11 5 14a7 7 0 0 0 14 0c0-3-2-7-7-12Zm0 18v-8" />
    </svg>
    fernhill
  </span>,
  <span key="6" className="font-serif text-[24px] tracking-[-0.01em]">Saltwater</span>,
  <span key="7" className="inline-flex items-center gap-2 text-[15px] font-medium tracking-[0.2em]">
    <span className="h-3.5 w-3.5 rounded-full border-[2.5px] border-current" />
    OKTAVE
  </span>,
  <span key="8" className="font-serif text-[23px] italic">Kettle Bros.</span>,
  <span key="9" className="font-mono text-[14px] font-semibold tracking-[0.24em]">BASELAYER</span>,
  <span key="10" className="text-[22px] font-light tracking-[0.06em]">Ondine</span>,
];

export default function LogoStrip() {
  return (
    <div className="relative z-[2] mx-auto mt-20 max-w-site px-5 pb-16 sm:mt-24 sm:px-8 sm:pb-20">
      <p className="text-center text-[13.5px] text-muted">
        Working the night shift for <span className="text-fg/85">1,200+ online brands</span>
      </p>
      <Marquee duration={45} className="mt-8 text-fg/45" gap="4.5rem">
        {MARKS.map((m, i) => (
          <span key={i} className="whitespace-nowrap transition-colors duration-300 hover:text-fg/85">
            {m}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
