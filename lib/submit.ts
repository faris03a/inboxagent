export type LeadType = "trial" | "demo" | "login" | "contact";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Posts a lead to /api/lead. Holds the spinner for a beat so it never flickers. */
export async function submitLead(type: LeadType, data: Record<string, string | undefined>) {
  const payload: Record<string, string> = { type };
  for (const [k, v] of Object.entries(data)) if (typeof v === "string" && v.trim()) payload[k] = v.trim();

  const [res] = await Promise.all([
    fetch("/api/lead", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => null),
    new Promise((r) => setTimeout(r, 650)),
  ]);

  if (!res) throw new Error("You seem to be offline. Check your connection and try again.");
  const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !json.ok) throw new Error(json.error ?? "Something went wrong. Please try again.");
}
