"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Words from "@/components/ui/Words";
import Reveal from "@/components/ui/Reveal";
import BrandIcon from "@/components/ui/BrandIcon";
import { ArrowRight, Plus } from "@/components/ui/Icon";
import { useModals } from "@/components/modals/ModalProvider";
import { BRANDS, type BrandKey } from "@/lib/brands";

const TOOLS: { brand: BrandKey; cat: string }[] = [
  { brand: "gmail", cat: "Inbox" },
  { brand: "zendesk", cat: "Helpdesk" },
  { brand: "intercom", cat: "Helpdesk" },
  { brand: "helpscout", cat: "Helpdesk" },
  { brand: "shopify", cat: "Commerce" },
  { brand: "woocommerce", cat: "Commerce" },
  { brand: "bigcommerce", cat: "Commerce" },
  { brand: "stripe", cat: "Payments" },
  { brand: "paypal", cat: "Payments" },
  { brand: "klarna", cat: "Payments" },
  { brand: "aftership", cat: "Shipping" },
  { brand: "whatsapp", cat: "Channel" },
  { brand: "instagram", cat: "Channel" },
  { brand: "messenger", cat: "Channel" },
  { brand: "slack", cat: "Team" },
  { brand: "notion", cat: "Knowledge" },
  { brand: "googledrive", cat: "Knowledge" },
  { brand: "hubspot", cat: "CRM" },
  { brand: "salesforce", cat: "CRM" },
];

const SETUP = [
  { n: "01", t: "Connect", d: "OAuth your inbox and store", time: "2 min" },
  { n: "02", t: "Teach", d: "Point it at your help center & policies", time: "10 min" },
  { n: "03", t: "Shadow", d: "It drafts tonight's tickets, sends nothing", time: "Tonight" },
];

export default function Integrations() {
  const { openContact } = useModals();
  return (
    <section id="integrations" className="day relative scroll-mt-20 border-t border-fg/10 bg-bg py-28 sm:py-36" aria-labelledby="integrations-title">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <Reveal>
              <span className="kicker">Integrations</span>
            </Reveal>
            <div id="integrations-title">
              <Words
                className="mt-6 text-[clamp(2.4rem,5vw,4.2rem)] font-semibold leading-[0.98] tracking-[-0.045em]"
                segments={[
                  { text: "Plugs into the stack" },
                  { text: "you already run.", className: "font-serif font-normal italic tracking-[-0.02em]" },
                ]}
              />
            </div>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-[460px] text-[17px] leading-[1.65] text-fg/65 lg:ml-auto">
              Two-click OAuth. No code, no IT ticket, no migration. InboxAgent reads from — and acts inside — the
              tools your team already uses.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
          {TOOLS.map((t, i) => (
            <motion.div
              key={t.brand}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: (i % 5) * 0.05 }}
              className="group relative flex h-[104px] flex-col justify-between overflow-hidden rounded-2xl border border-fg/10 bg-raised p-4 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-fg/20 hover:shadow-[0_18px_40px_-24px_rgba(20,20,22,.35)]"
            >
              <span className="relative h-6 w-6">
                <BrandIcon brand={t.brand} size={24} color="current" className="absolute inset-0 text-fg/75 transition-opacity duration-300 group-hover:opacity-0" />
                <BrandIcon brand={t.brand} size={24} className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </span>
              <div className="flex items-end justify-between gap-2">
                <span className="truncate text-[14px] font-medium">{BRANDS[t.brand].title}</span>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.1em] text-muted">{t.cat}</span>
              </div>
            </motion.div>
          ))}
          <motion.button
            type="button"
            onClick={() => openContact("human", "Integration request: ")}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="group flex h-[104px] flex-col justify-between rounded-2xl bg-ink p-4 text-left text-paper transition-transform duration-300 hover:-translate-y-0.5"
          >
            <Plus size={22} className="transition-transform duration-500 ease-out-expo group-hover:rotate-90" />
            <span>
              <span className="block text-[14px] font-medium">Request an integration</span>
              <span className="mt-0.5 block font-mono text-[10.5px] text-paper/55">REST API & webhooks too</span>
            </span>
          </motion.button>
        </div>

        {/* Setup strip */}
        <Reveal className="mt-20">
          <div className="grid gap-px overflow-hidden rounded-[26px] border border-fg/10 bg-fg/10 sm:grid-cols-3">
            {SETUP.map((s) => (
              <div key={s.n} className="bg-bg p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] text-muted">{s.n}</span>
                  <span className="rounded-full bg-fg/[0.06] px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg/70">
                    {s.time}
                  </span>
                </div>
                <div className="mt-8 text-[24px] font-semibold tracking-[-0.03em]">{s.t}</div>
                <p className="mt-1.5 text-[14.5px] text-fg/60">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-end">
            <Link
              href="/how-it-works"
              className="group inline-flex items-center gap-2 text-[14.5px] font-medium text-fg/80 transition-colors hover:text-fg"
            >
              See the full setup
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
