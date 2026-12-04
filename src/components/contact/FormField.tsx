"use client";

import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleAlert } from "lucide-react";
import { en } from "@/content/en";
import { dur, ease, exitDuration } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** ARIA wiring the field passes down to its control. */
export type FieldControlProps = {
  id: string;
  "aria-invalid": boolean;
  "aria-describedby"?: string;
  "aria-required"?: boolean;
};

export type FormFieldProps = {
  id: string;
  label: string;
  required: boolean;
  /** Error message (already resolved to copy). */
  error?: string;
  /** Extra text under the control on the right, e.g. the character counter. */
  aside?: ReactNode;
  /** id of `aside`, added to aria-describedby. */
  asideId?: string;
  className?: string;
  children: (control: FieldControlProps) => ReactNode;
};

/**
 * Label above, control, then error (left) + aside (right). Spec §4.5 "Field spec".
 * The wrapper carries `data-invalid` so the form can shake invalid fields on submit.
 * Errors are ginger + icon + text, never colour alone.
 */
export function FormField({ id, label, required, error, aside, asideId, className, children }: FormFieldProps) {
  const errorId = `${id}-error`;
  const describedBy = [error ? errorId : null, asideId ?? null].filter(Boolean).join(" ") || undefined;

  return (
    <div data-field={id} data-invalid={error ? "true" : "false"} className={className}>
      <label htmlFor={id} className="mb-2 block text-small font-semibold text-charcoal">
        {label}
        {required ? (
          <>
            <span aria-hidden className="ml-0.5 text-ginger">
              *
            </span>
            <span className="sr-only"> ({en.contact.form.requiredMark})</span>
          </>
        ) : (
          <span className="ml-1.5 font-medium text-charcoal/75">({en.contact.form.optionalMark})</span>
        )}
      </label>

      {children({
        id,
        "aria-invalid": Boolean(error),
        "aria-describedby": describedBy,
        "aria-required": required || undefined,
      })}

      {error || aside ? (
        <div className="mt-2 flex items-start justify-between gap-4">
          <AnimatePresence initial={false}>
            {error ? (
              <motion.p
                key="error"
                id={errorId}
                className="flex items-start gap-1.5 text-small text-ginger"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0, transition: { duration: dur.fast, ease } }}
                exit={{ opacity: 0, transition: { duration: exitDuration(dur.fast) } }}
              >
                <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
                <span>{error}</span>
              </motion.p>
            ) : null}
          </AnimatePresence>
          {aside ? (
            <span id={asideId} className="ml-auto shrink-0 text-small text-charcoal/75 tabular-nums">
              {aside}
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

/** Shared control classes (input / select / textarea). */
export function controlClass(invalid: boolean, extra?: string) {
  return cn(
    "block w-full rounded-field bg-white text-body text-charcoal placeholder:text-charcoal/55",
    "transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest",
    invalid
      ? // 2px border; padding trimmed by 1px so the text does not shift.
        "border-2 border-ginger px-[15px] focus-visible:border-ginger"
      : "border border-charcoal/55 px-4 hover:border-charcoal/80 focus-visible:border-forest",
    extra,
  );
}
