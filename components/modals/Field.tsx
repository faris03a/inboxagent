"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  useEffect,
  useId,
  useRef,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";

/**
 * When a multi-step flow advances, move focus to the new step's first field
 * (or its heading) so keyboard and screen-reader users land in the right place.
 */
export function useStepFocus(step: unknown) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const t = window.setTimeout(() => {
      const dialog = document.querySelector<HTMLElement>('[role="dialog"]');
      const target =
        dialog?.querySelector<HTMLElement>("[data-autofocus]") ?? dialog?.querySelector<HTMLElement>("#modal-title");
      target?.focus({ preventScroll: true });
    }, 450);
    return () => window.clearTimeout(t);
  }, [step]);
}
import { cn } from "@/lib/cn";
import { Alert, Spinner, ArrowRight } from "@/components/ui/Icon";

const control =
  "w-full rounded-xl border bg-raised px-4 text-[16px] text-fg outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-fg/35 focus:border-fg/45 focus:ring-4 focus:ring-accent/15 sm:text-[15px]";

type BaseProps = { label: string; error?: string; hint?: string; optional?: boolean };

export function TextField({
  label,
  error,
  hint,
  optional,
  className,
  ...props
}: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-[13px] font-medium text-fg/80">
        {label}
        {optional && <span className="text-[12px] font-normal text-muted">Optional</span>}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined}
        className={cn(control, "h-12", error ? "border-[#D9381E]/70" : "border-fg/15")}
        {...props}
      />
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 text-[12.5px] text-[#C2361B]">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[12.5px] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function TextArea({
  label,
  error,
  optional,
  className,
  ...props
}: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-[13px] font-medium text-fg/80">
        {label}
        {optional && <span className="text-[12px] font-normal text-muted">Optional</span>}
      </label>
      <textarea
        id={id}
        rows={3}
        aria-invalid={error ? true : undefined}
        className={cn(control, "resize-none py-3", error ? "border-[#D9381E]/70" : "border-fg/15")}
        {...props}
      />
      {error && <p className="mt-1.5 text-[12.5px] text-[#C2361B]">{error}</p>}
    </div>
  );
}

export function Choice({
  selected,
  onSelect,
  children,
  className,
  disabled,
}: {
  selected: boolean;
  onSelect: () => void;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      disabled={disabled}
      onClick={onSelect}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl border text-[14px] font-medium transition-all duration-200",
        disabled
          ? "cursor-not-allowed border-dashed border-fg/15 bg-transparent text-fg/30 line-through"
          : selected
            ? "border-fg bg-fg text-bg shadow-[0_6px_16px_-8px_rgba(0,0,0,.5)]"
            : "border-fg/15 bg-raised text-fg hover:border-fg/35",
        className
      )}
    >
      {children}
    </button>
  );
}

export function FormError({ message }: { message: string | null }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.div
          role="alert"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden"
        >
          <div className="flex items-start gap-2 rounded-xl bg-[#D9381E]/[0.08] px-3.5 py-3 text-[13.5px] text-[#A82D16]">
            <Alert size={16} className="mt-px shrink-0" />
            {message}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SubmitButton({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="group relative inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-fg text-[15px] font-medium text-bg transition-[background-color,transform] duration-200 hover:bg-fg/85 active:scale-[0.98] disabled:cursor-progress disabled:opacity-80"
    >
      {loading ? (
        <>
          <Spinner size={18} />
          <span>Working on it…</span>
        </>
      ) : (
        <>
          {children}
          <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </>
      )}
    </button>
  );
}

export function StepDots({ step, total }: { step: number; total: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`Step ${step} of ${total}`}>
      {Array.from({ length: total }, (_, i) => (
        <span
          key={i}
          className={cn(
            "h-1 rounded-full transition-all duration-500 ease-out-expo",
            i < step ? "w-7 bg-fg" : "w-3 bg-fg/15"
          )}
        />
      ))}
    </div>
  );
}

export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Website
        <input tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

export const panelMotion = {
  initial: { opacity: 0, x: 24 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -24 },
  transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
};
