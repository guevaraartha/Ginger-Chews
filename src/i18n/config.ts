/**
 * Locale setup. English only for now.
 * To add Indonesian: create `src/content/id.ts` typed as `Dictionary`, add "id" below,
 * and register it in `get-dictionary.ts`.
 */
export const locales = ["en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
