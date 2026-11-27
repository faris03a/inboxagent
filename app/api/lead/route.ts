import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const TYPES = new Set(["trial", "demo", "login", "contact"]);
const MAX_FIELD = 2000;

/**
 * Receives every form on the site (trial signup, demo booking, magic-link
 * login, contact). Validates, drops bots, and logs the lead so submissions
 * show up in the deployment's function logs. Swap the log for your CRM or
 * email provider when you're ready.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const type = typeof body.type === "string" ? body.type : "";
  if (!TYPES.has(type)) {
    return NextResponse.json({ ok: false, error: "Unknown request type." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 422 });
  }

  // Honeypot: real people never fill the hidden "website" field.
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const lead: Record<string, string> = {};
  for (const [key, value] of Object.entries(body)) {
    if (key === "website" || typeof value !== "string") continue;
    lead[key.slice(0, 40)] = value.slice(0, MAX_FIELD);
  }

  console.info("[lead]", JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }));

  return NextResponse.json({ ok: true });
}
