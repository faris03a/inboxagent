import { Check, Minus } from "@/components/ui/Icon";

type Cell = string | boolean;

const GROUPS: { title: string; rows: { label: string; values: [Cell, Cell, Cell] }[] }[] = [
  {
    title: "Usage",
    rows: [
      { label: "Tickets included / month", values: ["500", "5,000", "25,000"] },
      { label: "Extra tickets", values: ["$12 / 100", "$12 / 100", "$9 / 100"] },
      { label: "Inboxes", values: ["1", "5", "Unlimited"] },
      { label: "Brands / storefronts", values: ["1", "3", "Unlimited"] },
      { label: "Team seats", values: ["Unlimited", "Unlimited", "Unlimited"] },
    ],
  },
  {
    title: "Agent",
    rows: [
      { label: "Autopilot replies", values: [true, true, true] },
      { label: "Drafts & one-click approvals", values: [true, true, true] },
      { label: "Shadow mode", values: [true, true, true] },
      { label: "Custom intents & policies", values: ["5 intents", "Unlimited", "Unlimited"] },
      { label: "Brand-voice training", values: [false, true, true] },
      { label: "Languages", values: ["English", "30+", "30+"] },
    ],
  },
  {
    title: "Actions & channels",
    rows: [
      { label: "Shopify order actions", values: [true, true, true] },
      { label: "Stripe & PayPal refunds", values: [true, true, true] },
      { label: "Returns, exchanges & subscriptions", values: [false, true, true] },
      { label: "Instagram, WhatsApp & Messenger", values: [false, true, true] },
      { label: "Slack alerts & morning report", values: [false, true, true] },
      { label: "REST API & webhooks", values: [false, true, true] },
    ],
  },
  {
    title: "Security & support",
    rows: [
      { label: "Audit log", values: ["30 days", "1 year", "Unlimited + export"] },
      { label: "SSO / SAML & SCIM", values: [false, false, true] },
      { label: "EU data residency", values: [false, false, true] },
      { label: "Custom DPA & security review", values: [false, false, true] },
      { label: "Support", values: ["Email", "Priority", "Dedicated engineer"] },
      { label: "Uptime SLA", values: [false, "99.9%", "99.99%"] },
    ],
  },
];

function Value({ v }: { v: Cell }) {
  if (v === true) return <Check size={17} className="mx-auto text-fg" aria-label="Included" />;
  if (v === false) return <Minus size={17} className="mx-auto text-fg/25" aria-label="Not included" />;
  return <span className="text-[14px] text-fg/80">{v}</span>;
}

export default function CompareTable() {
  return (
    <section className="day bg-bg py-28 sm:py-36" aria-labelledby="compare-title">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <span className="kicker">Compare plans</span>
        <h2 id="compare-title" className="mt-5 text-[clamp(2.2rem,4.6vw,3.6rem)] font-semibold leading-none tracking-[-0.045em]">
          Everything, <span className="font-serif font-normal italic tracking-[-0.02em]">side by side.</span>
        </h2>

        <div className="-mx-5 mt-12 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[680px] border-separate border-spacing-0 text-left">
            <caption className="sr-only">Feature comparison of the Starter, Growth and Scale plans</caption>
            <thead>
              <tr>
                <th scope="col" className="sticky top-0 w-[40%] bg-bg pb-5 text-[13px] font-normal text-muted">
                  Feature
                </th>
                {["Starter", "Growth", "Scale"].map((t) => (
                  <th
                    key={t}
                    scope="col"
                    className="sticky top-0 bg-bg pb-5 text-center text-[17px] font-semibold tracking-[-0.02em]"
                  >
                    {t}
                    {t === "Growth" && <span className="ml-2 inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-accent" />}
                  </th>
                ))}
              </tr>
            </thead>
            {GROUPS.map((g) => (
              <tbody key={g.title}>
                <tr>
                  <th
                    scope="colgroup"
                    colSpan={4}
                    className="border-b border-fg/15 pb-3 pt-10 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-muted"
                  >
                    {g.title}
                  </th>
                </tr>
                {g.rows.map((r) => (
                  <tr key={r.label} className="group">
                    <th scope="row" className="border-b border-fg/[0.08] py-4 pr-4 text-[15px] font-normal text-fg/85 group-hover:text-fg">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td
                        key={i}
                        className={`border-b border-fg/[0.08] py-4 text-center ${i === 1 ? "bg-fg/[0.025]" : ""}`}
                      >
                        <Value v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </div>
    </section>
  );
}
