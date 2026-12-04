"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useIsPresent, type PanInfo, type Variants } from "motion/react";
import { useLenis } from "lenis/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { en } from "@/content/en";
import { dur, ease, exitDuration, spring } from "@/lib/motion";
import { cn, fill } from "@/lib/utils";
import { ProductImage } from "@/components/product/ProductImage";
import type { ProductView } from "@/config/product-images";

export type GalleryItem = {
  id: ProductView;
  title: string;
  alt: string;
};

export type LightboxProps = {
  items: readonly GalleryItem[];
  /** Index of the view on screen. */
  index: number;
  /** id of the thumb the lightbox opened from: its frame shares this layoutId. */
  originId: ProductView;
  /** -1 = moved to the previous view, 1 = next. Drives the slide direction. */
  direction: number;
  /** Reduced motion: fade only, no layoutId morph, no slide. */
  reduced: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

const lb = en.gallery.lightbox;

/** Shared layoutId of a gallery frame (thumb ↔ lightbox). */
export const frameLayoutId = (id: ProductView) => `gallery-frame-${id}`;

/** Swipe threshold (spec §4.3 C). */
const SWIPE_OFFSET = 80;
const SWIPE_VELOCITY = 500;

const FOCUSABLE = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

const SLIDE = 0.35;
const OVERLAY = 0.3;

function slideVariants(reduced: boolean): Variants {
  const distance = reduced ? 0 : 40;
  return {
    enter: (d: number) => ({ x: d * distance, opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: reduced ? dur.fast : SLIDE, ease } },
    exit: (d: number) => ({
      x: d * -distance,
      opacity: 0,
      transition: { duration: exitDuration(reduced ? dur.fast : SLIDE), ease },
    }),
  };
}

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: OVERLAY, ease } },
  exit: { opacity: 0, transition: { duration: exitDuration(OVERLAY) } },
};

/**
 * Full-screen product photo viewer (spec §4.3 C). Rendered in a portal on <body>.
 * - The white frame morphs from the thumb that opened it (shared layoutId, spring 260/30).
 * - ← → change view, Esc closes, Tab stays inside, swipe/drag on touch.
 * - Lenis is stopped and the page cannot scroll while it is open.
 * The parent owns state and returns focus to the thumb after `onClose`.
 */
export function Lightbox({ items, index, originId, direction, reduced, onClose, onPrev, onNext }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isPresent = useIsPresent();
  const lenis = useLenis();
  const item = items[index] ?? items[0];
  const total = items.length;

  // Scroll lock: Lenis (smooth scroll) and native overflow (reduced motion has no Lenis).
  useEffect(() => {
    lenis?.stop();
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
      lenis?.start();
    };
  }, [lenis]);

  // Initial focus on the close button.
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  // Keyboard: Esc, ← →, and the focus trap. Disabled while the exit animation runs,
  // so focus can return to the thumb without being pulled back in.
  useEffect(() => {
    if (!isPresent) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrev();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (!dialogRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isPresent, onClose, onPrev, onNext]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_OFFSET || info.velocity.x < -SWIPE_VELOCITY) onNext();
    else if (info.offset.x > SWIPE_OFFSET || info.velocity.x > SWIPE_VELOCITY) onPrev();
  };

  const counter = fill(lb.counter, { current: index + 1, total });
  const variants = slideVariants(reduced);

  const navButton =
    "grid size-12 shrink-0 place-items-center rounded-full bg-cream text-charcoal transition-colors duration-200 hover:bg-white [&_svg]:size-5 [&_svg]:stroke-[1.75]";

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={lb.dialogLabel}
      data-surface="dark"
      className={cn("fixed inset-0 z-70 flex items-center justify-center", !isPresent && "pointer-events-none")}
    >
      {/* Overlay: click outside the photo closes. */}
      <motion.div aria-hidden="true" className="absolute inset-0 bg-charcoal/85" onClick={onClose} {...fade} />

      <motion.button
        ref={closeRef}
        type="button"
        aria-label={lb.close}
        onClick={onClose}
        className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-full bg-cream text-charcoal transition-colors duration-200 hover:bg-white [&_svg]:size-5 [&_svg]:stroke-[1.75]"
        {...fade}
      >
        <X aria-hidden />
      </motion.button>

      {/* Prev / next on the screen edges (lg+). */}
      <motion.button
        type="button"
        aria-label={lb.previous}
        onClick={onPrev}
        className={cn(navButton, "absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 lg:grid")}
        {...fade}
      >
        <ChevronLeft aria-hidden />
      </motion.button>
      <motion.button
        type="button"
        aria-label={lb.next}
        onClick={onNext}
        className={cn(navButton, "absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 lg:grid")}
        {...fade}
      >
        <ChevronRight aria-hidden />
      </motion.button>

      <div className="pointer-events-none relative z-10 flex w-full flex-col items-center gap-5 px-4">
        <motion.div
          layoutId={reduced ? undefined : frameLayoutId(originId)}
          transition={spring.lightbox}
          className="pointer-events-auto relative w-[min(92vw,calc(68svh*0.8),640px)] overflow-hidden rounded-card bg-white shadow-lift"
          {...(reduced ? fade : {})}
        >
          <div className="grid">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={item.id}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={onDragEnd}
                className="[grid-area:1/1] cursor-grab touch-pan-y active:cursor-grabbing"
              >
                <ProductImage
                  view={item.id}
                  alt={item.alt}
                  sizes="(min-width: 1024px) 640px, 92vw"
                  className="pointer-events-none w-full select-none"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div className="pointer-events-auto flex items-center gap-4" {...fade}>
          <button type="button" aria-label={lb.previous} onClick={onPrev} className={cn(navButton, "lg:hidden")}>
            <ChevronLeft aria-hidden />
          </button>
          <p aria-live="polite" aria-atomic="true" className="min-w-36 text-center text-small text-cream">
            <span className="block font-semibold">{item.title}</span>
            <span className="block text-cream/80">{counter}</span>
          </p>
          <button type="button" aria-label={lb.next} onClick={onNext} className={cn(navButton, "lg:hidden")}>
            <ChevronRight aria-hidden />
          </button>
        </motion.div>
      </div>
    </div>,
    document.body,
  );
}
