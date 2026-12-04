import { cn, fill } from "@/lib/utils";
import { en } from "@/content/en";

export type PlaceholderProps = {
  /** What is missing, from en.ts, e.g. `en.contact.info.address` → renders "[Company Address]". */
  label: string;
  /** "text" = inline chip (default); "block" = full-width dashed box for missing paragraphs. */
  variant?: "text" | "block";
  /** Surface it sits on. */
  tone?: "light" | "dark";
  /** QA hook, e.g. "company.address" → `data-placeholder="company.address"`. */
  dataKey?: string;
  className?: string;
};

const textTone = {
  light: "bg-beige/45 border-ginger/60 text-charcoal",
  dark: "bg-cream/10 border-cream/50 text-cream",
} as const;

const blockTone = {
  light: "border-ginger/60 text-charcoal/75",
  dark: "border-cream/50 text-cream/80",
} as const;

/**
 * Visible marker for information the client has not provided yet (spec §3.7).
 * Never a link, by design. Wording from `en.common.placeholder.template` ("[{label}]").
 *
 * @example <Placeholder label={en.contact.info.address} dataKey="company.address" />
 * @example <Placeholder variant="block" label={en.about.company.overviewPlaceholder} dataKey="company.overview" />
 */
export function Placeholder({ label, variant = "text", tone = "light", dataKey, className }: PlaceholderProps) {
  const text = fill(en.common.placeholder.template, { label });

  if (variant === "block") {
    return (
      <p
        data-placeholder={dataKey}
        className={cn(
          "w-full rounded-field border border-dashed p-4 text-small",
          blockTone[tone],
          className,
        )}
      >
        {text}
      </p>
    );
  }

  return (
    <span
      data-placeholder={dataKey}
      className={cn(
        "inline-flex items-center rounded-chip border border-dashed px-2 py-0.5 text-small font-medium",
        textTone[tone],
        className,
      )}
    >
      {text}
    </span>
  );
}
