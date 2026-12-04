import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge only knows Tailwind's default scale. Without this, custom tokens collide:
 * `text-display` would be treated as a text *colour* and dropped next to `text-charcoal`,
 * `shadow-soft` as a shadow colour, etc. Keep these lists in sync with `@theme` in globals.css.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      color: ["cream", "ginger", "forest", "beige", "charcoal", "white", "sage"],
      text: ["display", "h2", "h3", "marquee", "lead", "body", "small", "button", "nav"],
      font: ["display", "sans"],
      radius: ["chip", "field", "card", "panel"],
      shadow: ["soft", "lift"],
      container: ["measure", "narrow"],
      ease: ["brand", "inout"],
    },
  },
});

/** Merge class names; later Tailwind classes win over earlier conflicting ones. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Replace `{token}` placeholders used in `src/content/en.ts`.
 * Unknown tokens are left untouched so a missing variable is visible instead of silently blank.
 *
 * @example fill("Go to {section}", { section: "About Us" }) // "Go to About Us"
 */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match,
  );
}
