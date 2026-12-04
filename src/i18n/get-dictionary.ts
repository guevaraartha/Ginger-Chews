import { en, type Dictionary } from "@/content/en";
import { defaultLocale, type Locale } from "@/i18n/config";

/** Every locale must provide the full English shape. Add `id: id` once `content/id.ts` exists. */
const dictionaries: Record<Locale, Dictionary> = {
  en,
};

/** Copy for a locale (falls back to the default locale). Synchronous so client leaves can use it too. */
export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export type { Dictionary };
