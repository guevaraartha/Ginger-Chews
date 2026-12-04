"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { Maximize2 } from "lucide-react";
import { en } from "@/content/en";
import { galleryViews, type ProductView } from "@/config/product-images";
import { ease, spring } from "@/lib/motion";
import { useMotionPrefs } from "@/lib/hooks";
import { fill } from "@/lib/utils";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ProductImage } from "@/components/product/ProductImage";
import { Lightbox, frameLayoutId, type GalleryItem } from "@/components/product/Lightbox";

const g = en.gallery;

/** The four angles in display order, with their copy from en.gallery.views. */
const items: GalleryItem[] = galleryViews.flatMap((id) => {
  const view = g.views.find((v) => v.id === id);
  return view ? [{ id, title: view.title, alt: view.alt }] : [];
});

/**
 * Short visible label for the card button ("View"). Not in en.ts yet (requested from Sinta as
 * `gallery.viewCta`); until it exists the pill shows only the expand icon. The accessible name
 * always comes from `gallery.lightbox.open`.
 */
const viewCta: string | undefined = (g as { viewCta?: string }).viewCta;

const arcVariants: Variants = {
  rest: { scale: 1, transition: { duration: 0.5, ease } },
  hover: { scale: 1.04, transition: { duration: 0.5, ease } },
};
const imageVariants: Variants = {
  rest: { scale: 1, transition: { duration: 0.5, ease } },
  hover: { scale: 1.06, transition: { duration: 0.5, ease } },
};
const still: Variants = { rest: {}, hover: {} };

type LightboxState = { index: number; originId: ProductView; direction: number } | null;

/**
 * Product gallery grid (spec §4.3 C + §8, ref-1 product grid): four cards, each with soft arcs
 * behind the photo, the view name and a pill that opens the lightbox (never "add to cart").
 * One tab stop per card (the pill); pointer users can click anywhere on the card.
 */
export function ProductGallery() {
  const { reduced, canHover } = useMotionPrefs();
  const [state, setState] = useState<LightboxState>(null);
  const triggers = useRef<Array<HTMLButtonElement | null>>([]);
  const total = items.length;

  const open = (index: number) => setState({ index, originId: items[index].id, direction: 0 });

  // Latest state for callbacks that must not run side effects inside a state updater.
  const stateRef = useRef<LightboxState>(null);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const close = useCallback(() => {
    const index = stateRef.current?.index;
    setState(null);
    // Return focus to the card of the view that was on screen.
    if (index !== undefined) requestAnimationFrame(() => triggers.current[index]?.focus({ preventScroll: true }));
  }, []);

  const step = useCallback(
    (delta: number) =>
      setState((current) =>
        current ? { ...current, index: (current.index + delta + total) % total, direction: delta } : current,
      ),
    [total],
  );
  const prev = useCallback(() => step(-1), [step]);
  const next = useCallback(() => step(1), [step]);

  const hoverVariants = (v: Variants) => (reduced || !canHover ? still : v);

  return (
    <>
      <Stagger as="ul" className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-5 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-6" stagger={0.08}>
        {items.map((item, i) => (
          <StaggerItem as="li" key={item.id}>
            {/* Pointer users can click anywhere on the card; keyboard and screen readers use the pill button. */}
            <motion.div
              className="relative flex h-full cursor-pointer flex-col"
              initial="rest"
              animate="rest"
              whileHover="hover"
              onClick={(event) => {
                if (!(event.target as Element).closest("button")) open(i);
              }}
            >
              <div className="relative aspect-[4/5]">
                {/* Soft arcs behind the photo, cut flat at the bottom (ref-1). */}
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[4%] overflow-hidden">
                  <motion.div variants={hoverVariants(arcVariants)} className="absolute inset-0 origin-bottom">
                    <div className="absolute inset-x-0 top-0 aspect-square rounded-full border-[1.5px] border-ginger/25" />
                    <div className="absolute inset-x-[7%] top-[5.5%] aspect-square rounded-full bg-beige/60" />
                    <div className="absolute inset-x-[19%] top-[17%] aspect-square rounded-full border-[1.5px] border-cream" />
                  </motion.div>
                </div>

                <motion.div
                  layoutId={reduced ? undefined : frameLayoutId(item.id)}
                  transition={spring.lightbox}
                  className="absolute bottom-0 left-[6%] right-[6%] overflow-hidden rounded-card bg-white"
                >
                  <motion.div variants={hoverVariants(imageVariants)}>
                    <ProductImage
                      view={item.id}
                      alt={item.alt}
                      sizes="(min-width: 1024px) 200px, (min-width: 768px) 260px, 34vw"
                      className="w-full"
                    />
                  </motion.div>
                </motion.div>
              </div>

              <h4 className="mt-5 text-body font-semibold text-charcoal">{item.title}</h4>

              <button
                ref={(el) => {
                  triggers.current[i] = el;
                }}
                type="button"
                aria-haspopup="dialog"
                aria-label={fill(g.lightbox.open, { title: item.title })}
                onClick={() => open(i)}
                className="group/view relative isolate mt-3 inline-flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-ginger text-button text-white"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-charcoal/12 opacity-0 transition-opacity duration-200 group-hover/view:opacity-100"
                />
                {viewCta ? <span>{viewCta}</span> : null}
                <Maximize2 aria-hidden className="size-4" strokeWidth={1.75} />
              </button>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>

      <AnimatePresence>
        {state ? (
          <Lightbox
            key="lightbox"
            items={items}
            index={state.index}
            originId={state.originId}
            direction={state.direction}
            reduced={reduced}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
