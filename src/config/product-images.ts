/**
 * Real product photos (client-supplied). Until a `src` is set, <ProductImage> renders the labelled placeholder frame.
 *
 * To replace a photo: drop the file in `public/images/product/`, then set `src` and the file's real
 * pixel `width`/`height` below (used for the aspect ratio, so the photo is never distorted).
 */

export type ProductView = "hero" | "philosophy" | "range" | "original" | "mango" | "citrus" | "coffee" | "mint";

export type ProductImageConfig = {
  src: string | null;
  width: number;
  height: number;
};

export const productImages: Record<ProductView, ProductImageConfig> = {
  hero: { src: null, width: 1600, height: 2000 },
  philosophy: { src: "/images/product/philosophy.webp", width: 1199, height: 1312 },
  range: { src: "/images/product/range.webp", width: 1140, height: 1380 },
  original: { src: "/images/product/original.webp", width: 1140, height: 1380 },
  mango: { src: "/images/product/mango.webp", width: 1140, height: 1380 },
  citrus: { src: "/images/product/citrus.webp", width: 1140, height: 1380 },
  coffee: { src: "/images/product/coffee.webp", width: 1140, height: 1380 },
  mint: { src: "/images/product/mint.webp", width: 1140, height: 1380 },
};

/** The flavour variants shown in the gallery, in display order. */
export const galleryViews = ["original", "mango", "citrus", "coffee", "mint"] as const satisfies readonly ProductView[];
