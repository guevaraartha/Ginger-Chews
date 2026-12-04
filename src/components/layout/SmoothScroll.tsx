"use client";

import { useCallback, useEffect, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { ReactLenis, useLenis } from "lenis/react";
import type Lenis from "lenis";
import { lenisOptions } from "@/lib/motion";
import { anchorFallback } from "@/lib/sections";
import { mediaQueries, useMediaQuery } from "@/lib/hooks";
import { pauseHashSync, resumeHashSync } from "@/components/layout/active-section";

export type ScrollToSectionOptions = {
  /**
   * Element to focus once the scroll ends, instead of the target itself.
   * e.g. "#fullName" for "Become Our Partner" (contract in docs/tasks.md).
   */
  focusSelector?: string;
  /** Jump without animation (used for the initial hash on load). */
  immediate?: boolean;
  /** Move keyboard focus after scrolling. Default true. */
  focus?: boolean;
  /** Write `#id` into the URL with history.replaceState. Default true. */
  updateHash?: boolean;
};

/** Current fixed-navbar height from the `--nav-h` CSS variable (64px / 72px from lg). */
function navOffset(): number {
  const value = getComputedStyle(document.documentElement).getPropertyValue("--nav-h");
  const px = Number.parseFloat(value);
  return Number.isFinite(px) ? px : 72;
}

function resolveTarget(id: string): HTMLElement | null {
  const el = document.getElementById(id);
  if (el) return el;
  const fallback = anchorFallback[id];
  return fallback ? document.getElementById(fallback) : null;
}

/** Focus without a second scroll. Non-focusable targets (sections, main) get tabindex=-1. */
function focusWithoutScroll(el: HTMLElement) {
  const focusable = el.matches("a[href], button, input, select, textarea, [tabindex]");
  if (!focusable) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

/**
 * Pure scroll routine shared by the hook and the global link handler.
 * Returns false when nothing matching `id` (or its fallback chapter) exists.
 */
function scrollToTarget(
  id: string,
  options: ScrollToSectionOptions,
  lenis: Lenis | undefined,
  reduced: boolean,
): boolean {
  const target = resolveTarget(id);
  if (!target) {
    if (process.env.NODE_ENV !== "production") console.warn(`scrollToSection: #${id} not found`);
    return false;
  }

  const { focusSelector, immediate = false, focus = true, updateHash = true } = options;

  if (updateHash) {
    // replaceState: shareable URL, no history spam, no native jump.
    history.replaceState(history.state, "", `#${target.id}`);
  }

  // Explicit numeric position so CSS scroll-padding/scroll-margin never double the offset.
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - navOffset());

  const onDone = () => {
    if (!focus) return;
    const focusEl = (focusSelector && document.querySelector<HTMLElement>(focusSelector)) || target;
    focusWithoutScroll(focusEl);
  };

  if (lenis && !reduced && !immediate) {
    // The scrollspy must not rewrite the hash while we pass through other chapters.
    if (updateHash) pauseHashSync();
    // force: still scroll if Lenis is stopped (e.g. a dialog just closed and has not restarted it yet).
    lenis.scrollTo(top, {
      force: true,
      onComplete: () => {
        resumeHashSync();
        onDone();
      },
    });
  } else if (lenis && !reduced) {
    lenis.scrollTo(top, { immediate: true, force: true });
    onDone();
  } else {
    window.scrollTo({ top, behavior: "instant" });
    onDone();
  }
  return true;
}

/**
 * `scrollToSection(id, { focusSelector? })`: smooth-scroll (Lenis) to a chapter or anchor with the
 * navbar offset, update the hash, then move focus. Instant jump when reduced motion is on.
 *
 * @example
 * const scrollToSection = useScrollToSection();
 * scrollToSection("inquiry-form", { focusSelector: "#fullName" });
 */
export function useScrollToSection() {
  const lenis = useLenis();
  const reduced = useMediaQuery(mediaQueries.reducedMotion);
  return useCallback(
    (id: string, options: ScrollToSectionOptions = {}) => scrollToTarget(id, options, lenis, reduced),
    [lenis, reduced],
  );
}

/** Global behaviours: in-page link interception + scroll to the hash on first load. */
function ScrollBehaviours() {
  const scrollToSection = useScrollToSection();

  // Any `<a href="#id">` on the page smooth-scrolls. `data-focus-target` picks what gets focus.
  // Components that need custom timing (e.g. MobileMenu) call preventDefault() and are skipped.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || anchor.target === "_blank") return;
      const id = decodeURIComponent(anchor.getAttribute("href")!.slice(1));
      if (!id) return;
      const handled = scrollToSection(id, { focusSelector: anchor.dataset.focusTarget || undefined });
      if (handled) event.preventDefault();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [scrollToSection]);

  // Shared link (/#product): re-align once after hydration, since fonts/layout may have shifted
  // the native jump. No focus move on load.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const frame = requestAnimationFrame(() =>
      scrollToSection(id, { immediate: true, focus: false, updateHash: false }),
    );
    return () => cancelAnimationFrame(frame);
    // Intentionally once on mount: re-running when Lenis appears would jump again.
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return null;
}

/**
 * Root provider (layout.tsx). Mounts Lenis as the global root instance unless the user prefers
 * reduced motion, and sets `MotionConfig reducedMotion="user"` so motion skips transform
 * animations for those users. Lenis is a sibling, so toggling it never remounts the page.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useMediaQuery(mediaQueries.reducedMotion);

  return (
    <MotionConfig reducedMotion="user">
      {!reduced && <ReactLenis root options={lenisOptions} />}
      <ScrollBehaviours />
      {children}
    </MotionConfig>
  );
}
