/**
 * Server-safe icon data for the feature band (no "use client"), so server components can
 * narrow ids with `isFeatureIconId` before rendering the client `FeatureIcon`.
 */
/**
 * Path data copied from lucide (ISC License, https://lucide.dev/license): Gem, FlaskConicalOff,
 * WheatOff, DnaOff. Copied rather than imported so every path can be a `motion.path` whose
 * `pathLength` draws on enter (spec §4.3 B). No award/medal/badge icons: they imply certification.
 */
export const FEATURE_ICONS = {
  premiumQuality: [
    "M10.5 3 8 9l4 13 4-13-2.5-6",
    "M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z",
    "M2 9h20",
  ],
  noAddedPreservatives: [
    "M10 2v2.343",
    "M14 2v6.343",
    "m2 2 20 20",
    "M20 20a2 2 0 0 1-2 2H6a2 2 0 0 1-1.755-2.96l5.227-9.563",
    "M6.453 15H15",
    "M8.5 2h7",
  ],
  glutenFree: [
    "m2 22 10-10",
    "m16 8-1.17 1.17",
    "M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94",
    "m8 8-.53.53a3.5 3.5 0 0 0 0 4.94L9 15l1.53-1.53c.55-.55.88-1.25.98-1.97",
    "M10.91 5.26c.15-.26.34-.51.56-.73L13 3l1.53 1.53a3.5 3.5 0 0 1 .28 4.62",
    "M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4",
    "M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0",
    "m16 16-.53.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 1.97-.98",
    "M18.74 13.09c.26-.15.51-.34.73-.56L21 11l-1.53-1.53a3.5 3.5 0 0 0-4.62-.28",
    "m2 2 20 20",
  ],
  nonGmo: [
    "M15 2c-1.35 1.5-2.092 3-2.5 4.5L14 8",
    "m17 6-2.891-2.891",
    "M2 15c3.333-3 6.667-3 10-3",
    "m2 2 20 20",
    "m20 9 .891.891",
    "M22 9c-1.5 1.35-3 2.092-4.5 2.5l-1-1",
    "M3.109 14.109 4 15",
    "m6.5 12.5 1 1",
    "m7 18 2.891 2.891",
    "M9 22c1.35-1.5 2.092-3 2.5-4.5L10 16",
  ],
} as const;

export type FeatureIconId = keyof typeof FEATURE_ICONS;

export function isFeatureIconId(id: string): id is FeatureIconId {
  return Object.prototype.hasOwnProperty.call(FEATURE_ICONS, id);
}
