import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { productImages, type ProductView } from "@/config/product-images";
import { en } from "@/content/en";
import { cn, fill } from "@/lib/utils";

export type ProductImageProps = {
  view: ProductView;
  /** Alt text for the real photo, from en.ts (e.g. `en.gallery.views[0].alt`). */
  alt: string;
  /** next/image `sizes`, e.g. "(min-width: 1024px) 400px, 70vw". */
  sizes: string;
  /** LCP image (hero): preloaded with high fetch priority. Never animate its opacity from 0. */
  priority?: boolean;
  /** Classes for the frame box. Default aspect is 4:5; size it with width classes. */
  className?: string;
};

/**
 * Human label for each view, used in the placeholder ("Product photo — Front View").
 * Gallery views come from `en.gallery.views`. The hero has no view title in en.ts yet, so it
 * falls back to the product name (see report: missing copy key).
 */
function viewLabel(view: ProductView): string {
  const galleryView = en.gallery.views.find((v) => v.id === view);
  return galleryView ? galleryView.title : en.product.highlight.name;
}

/**
 * Product photo slot. With a configured `src` (src/config/product-images.ts) it renders
 * next/image with object-contain (never cropped or distorted). Without one it renders the
 * labelled hatch frame (spec §3.8), which intentionally does NOT draw a package.
 *
 * @example <ProductImage view="hero" alt={en.hero.imageAlt} sizes="(min-width:1024px) 400px, 60vw" priority className="w-[400px]" />
 */
export function ProductImage({ view, alt, sizes, priority = false, className }: ProductImageProps) {
  const config = productImages[view];

  if (config.src) {
    return (
      <div className={cn("relative", className)} style={{ aspectRatio: `${config.width} / ${config.height}` }}>
        <Image
          src={config.src}
          alt={alt}
          width={config.width}
          height={config.height}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  const label = fill(en.common.placeholder.photo, { view: viewLabel(view) });

  return (
    <div
      role="img"
      aria-label={label}
      data-placeholder={`product-photo.${view}`}
      className={cn(
        "hatch-frame relative flex aspect-[4/5] flex-col items-center justify-center gap-3 rounded-card",
        "border-[1.5px] border-dashed border-ginger/50 bg-white p-6 text-center",
        className,
      )}
    >
      <ImageIcon aria-hidden className="size-7 text-ginger" strokeWidth={1.5} />
      <span aria-hidden className="max-w-[16rem] text-small text-charcoal/75">
        {label}
      </span>
    </div>
  );
}
