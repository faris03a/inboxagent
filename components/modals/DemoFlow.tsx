"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, Calendar, Download, Globe } from "@/components/ui/Icon";
import Stamp from "@/components/ui/Stamp";
import { cn } from "@/lib/cn";
import { EMAIL_RE, submitLead } from "@/lib/submit";
import { Choice, FormError, Honeypot, StepDots, SubmitButton, TextArea, TextField, panelMotion, useStepFocus } from "./Field";

const SLOT_MINUTES = Array.from({ length: 16 }, (_, i) => 9 * 60 + i * 30); // 9:00 to 16:30

function businessDays(count: number) {
  const days: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) days.push(new Date(d));
  }
  return days;
}

/** Deterministic "calendar is partly booked" pattern so the picker feels real. */
function isTaken(day: Date, slot: number) {
  const seed = day.getDate() * 31 + day.getMonth() * 7 + slot;
  return (seed * 2654435761) % 7 < 2;
}

const timeLabel = (mins: number) => {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

function downloadIcs(start: Date, email: string) {
  const end = new Date(start.getTime() + 20 * 60_000);
  const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//InboxAgent//Demo//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${start.getTime()}-${email.replace(/[^a-z0-9]/gi, "")}@inboxagent`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    "SUMMARY:InboxAgent live demo (20 min)",
    "DESCRIPTION:A live walkthrough of InboxAgent on your own support tickets. Video link to follow by email.",
    "LOCATION:Video call",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "inboxagent-demo.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export default function DemoFlow({ onDone }: { onDone: () => void }) {
  const days = useMemo(() => businessDays(6), []);
  const tz = useMemo(() => Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, " "), []);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [dayIdx, setDayIdx] = useState(0);
  const [slot, setSlot] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useStepFocus(step);
  const day = days[dayIdx];
  const start = useMemo(() => {
    if (slot === null) return null;
    const d = new Date(day);
    d.setHours(Math.floor(slot / 60), slot % 60, 0, 0);
    return d;
  }, [day, slot]);

  const longDate = start?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) ?? "";

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!name.trim()) next.name = "Who are we meeting?";
    if (!EMAIL_RE.test(email.trim())) next.email = "We need a valid email for the invite.";
    setErrors(next);
    if (Object.keys(next).length || !start) return;
    setLoading(true);
    setFormError(null);
    try {
      await submitLead("demo", {
        name,
        email,
        company,
        notes,
        slot: start.toISOString(),
        timezone: tz,
        website: trap,
      });
      setStep(3);
    } catch (err) {
      setFormError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative px-6 pb-7 pt-7 sm:px-8 sm:pb-8 sm:pt-8">
      <AnimatePresence mode="wait" initial={false}>
        {step === 1 && (
          <motion.div key="d1" {...panelMotion}>
            <div className="flex items-center justify-between pr-10">
              <span className="kicker">Live demo · 20 min</span>
              <StepDots step={1} total={2} />
            </div>
            <h2 id="modal-title" tabIndex={-1} className="outline-none mt-5 text-[28px] font-semibold leading-[1.08] tracking-[-0.035em]">
              See it work on <span className="font-serif text-[1.12em] font-normal italic">your</span> tickets.
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
              A product specialist runs the agent against real examples from your inbox. No slides.
            </p>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[13px] font-medium text-fg/80">Pick a day</span>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
                  <Globe size={13} /> {tz}
                </span>
              </div>
              <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
                {days.map((d, i) => {
                  const selected = i === dayIdx;
                  return (
                    <button
                      key={d.toISOString()}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => {
                        setDayIdx(i);
                        setSlot(null);
                      }}
                      className={cn(
                        "flex min-w-[68px] flex-1 flex-col items-center rounded-2xl border py-2.5 transition-all duration-200",
                        selected ? "border-fg bg-fg text-bg" : "border-fg/15 bg-raised hover:border-fg/35"
                      )}
                    >
                      <span className={cn("font-mono text-[10.5px] uppercase tracking-[0.12em]", selected ? "text-bg/70" : "text-muted")}>
                        {d.toLocaleDateString("en-US", { weekday: "short" })}
                      </span>
                      <span className="mt-0.5 text-[20px] font-semibold tracking-[-0.03em]">{d.getDate()}</span>
                      <span className={cn("text-[11px]", selected ? "text-bg/70" : "text-muted")}>
                        {d.toLocaleDateString("en-US", { month: "short" })}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <span className="mb-2 block text-[13px] font-medium text-fg/80">Pick a time</span>
              <div className="grid grid-cols-4 gap-2">
                {SLOT_MINUTES.map((m) => {
                  const taken = isTaken(day, m);
                  return (
                    <Choice
                      key={m}
                      selected={slot === m}
                      disabled={taken}
                      onSelect={() => setSlot(m)}
                      className="h-10 px-1 text-[12.5px] tabular-nums"
                    >
                      {timeLabel(m).replace(" ", " ")}
                    </Choice>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              disabled={slot === null}
              onClick={() => setStep(2)}
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-fg text-[15px] font-medium text-bg transition-colors hover:bg-fg/85 disabled:cursor-not-allowed disabled:bg-fg/15 disabled:text-fg/40"
            >
              {slot === null ? "Choose a time to continue" : `Continue with ${timeLabel(slot)}`}
            </button>
          </motion.div>
        )}

        {step === 2 && start && (
          <motion.form key="d2" {...panelMotion} onSubmit={submit} noValidate className="relative">
            <Honeypot value={trap} onChange={setTrap} />
            <div className="flex items-center justify-between pr-10">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="-ml-1 inline-flex items-center gap-1.5 rounded-full px-1 text-[13px] text-muted transition-colors hover:text-fg"
              >
                <ArrowLeft size={15} /> Change time
              </button>
              <StepDots step={2} total={2} />
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-fg/10 bg-raised p-3.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent">
                <Calendar size={19} />
              </span>
              <div>
                <div className="text-[14.5px] font-semibold">{longDate}</div>
                <div className="text-[13px] text-muted">
                  {timeLabel(slot!)} · 20 minutes · {tz}
                </div>
              </div>
            </div>
            <h2 id="modal-title" tabIndex={-1} className="outline-none mt-6 text-[24px] font-semibold leading-[1.1] tracking-[-0.03em]">
              Who should we send the invite to?
            </h2>
            <div className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="Name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={errors.name} data-autofocus />
                <TextField label="Company" optional autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
              </div>
              <TextField
                label="Work email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />
              <TextArea
                label="Anything we should prepare?"
                optional
                placeholder="e.g. we use Gorgias and get a lot of refund requests"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
            <div className="mt-5">
              <FormError message={formError} />
            </div>
            <div className="mt-5">
              <SubmitButton loading={loading}>Confirm booking</SubmitButton>
            </div>
          </motion.form>
        )}

        {step === 3 && start && (
          <motion.div key="d3" {...panelMotion} aria-live="polite">
            <div className="flex h-24 items-center">
              <Stamp label="Booked" sub={start.toLocaleDateString("en-US", { month: "short", day: "numeric" })} rotate={-7} />
            </div>
            <h2 id="modal-title" tabIndex={-1} className="outline-none text-[28px] font-semibold leading-[1.08] tracking-[-0.035em]">
              See you {start.toLocaleDateString("en-US", { weekday: "long" })}.
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
              {longDate} at {timeLabel(slot!)} ({tz}). The invite and video link are on their way to{" "}
              <span className="font-medium text-fg">{email}</span>.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => downloadIcs(start, email)}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-fg/15 text-[14.5px] font-medium transition-colors hover:border-fg/35"
              >
                <Download size={16} /> Add to calendar
              </button>
              <button
                type="button"
                onClick={onDone}
                className="h-12 rounded-full bg-fg text-[14.5px] font-medium text-bg transition-colors hover:bg-fg/85"
              >
                Done
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
