"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { SECTION_IDS, type SectionId } from "@/lib/sections";

/*
 * Scrollspy store shared by Navbar, MobileMenu and DotNav, plus one shared frame loop:
 * the scrollspy and every `useScrollFrame` callback run together in a single rAF per scroll/resize,
 * from one pair of window listeners.
 *
 * Why not IntersectionObserver: chapters are swapped in by other builders (and by HMR), so
 * observed nodes go stale. Measuring by id on each (rAF-throttled) scroll frame always reads the
 * current DOM, and works for chapters of any height.
 *
 * Rule (spec §3.1, rootMargin "-45% 0px -50% 0px"): the active chapter is the last one whose top
 * has crossed 45% of the viewport height.
 */

// Starts at "home": a page opened at the top never changes state, so its URL stays clean.
let active: SectionId = SECTION_IDS[0];
let hashSyncPaused = false;
let resumeTimer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

/** Keep the URL hash in sync without adding history entries or jumping. */
function syncHash(id: SectionId) {
  if (hashSyncPaused) return;
  const current = decodeURIComponent(window.location.hash.slice(1));
  // A more specific anchor inside the active chapter (e.g. #inquiry-form) is kept.
  if (current && current !== id) {
    const currentEl = document.getElementById(current);
    const sectionEl = document.getElementById(id);
    if (currentEl && sectionEl?.contains(currentEl)) return;
  }
  const url = id === SECTION_IDS[0] ? window.location.pathname + window.location.search : `#${id}`;
  if (id === SECTION_IDS[0] ? window.location.hash === "" : current === id) return;
  history.replaceState(history.state, "", url);
}

/* ---------------------------- shared frame loop ---------------------------- */

const frameCallbacks = new Set<() => void>();
let frame = 0;

function runFrame() {
  frame = 0;
  frameCallbacks.forEach((cb) => cb());
}

function scheduleFrame() {
  if (!frame) frame = requestAnimationFrame(runFrame);
}

/** Run `cb` once per animation frame in which the window scrolled or resized. */
function addFrameCallback(cb: () => void) {
  frameCallbacks.add(cb);
  if (frameCallbacks.size === 1) {
    window.addEventListener("scroll", scheduleFrame, { passive: true });
    window.addEventListener("resize", scheduleFrame);
  }
  return () => {
    frameCallbacks.delete(cb);
    if (frameCallbacks.size === 0) {
      window.removeEventListener("scroll", scheduleFrame);
      window.removeEventListener("resize", scheduleFrame);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}

/* -------------------------------- scrollspy -------------------------------- */

function measure() {
  const line = window.innerHeight * 0.45;
  let next: SectionId = SECTION_IDS[0];
  let found = 0;
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) continue;
    found++;
    if (el.getBoundingClientRect().top <= line) next = id;
  }
  // Chapters not in the DOM (error page, mid-HMR swap): keep the last state, never wipe the hash.
  if (found === 0) return;
  if (next === active) return;
  active = next;
  syncHash(next);
  listeners.forEach((l) => l());
}

let removeMeasure: (() => void) | undefined;

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) removeMeasure = addFrameCallback(measure);
  scheduleFrame();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      removeMeasure?.();
      removeMeasure = undefined;
    }
  };
}

/** Id of the chapter currently in view ("home" during SSR). */
export function useActiveSection(): SectionId {
  return useSyncExternalStore(
    subscribe,
    () => active,
    () => SECTION_IDS[0],
  );
}

/**
 * Pause hash syncing while a programmatic smooth scroll passes through other chapters, so the
 * hash written by scrollToSection() (e.g. #inquiry-form) is not overwritten on the way.
 * Auto-resumes after `maxMs` in case the scroll is interrupted.
 */
export function pauseHashSync(maxMs = 2500) {
  hashSyncPaused = true;
  clearTimeout(resumeTimer);
  resumeTimer = setTimeout(resumeHashSync, maxMs);
}

export function resumeHashSync() {
  clearTimeout(resumeTimer);
  hashSyncPaused = false;
}

/**
 * Run `callback` on mount and on every scroll/resize, at most once per animation frame
 * (in the shared frame loop above, together with the scrollspy).
 * The latest callback is always used, so it can read fresh props/state.
 */
export function useScrollFrame(callback: () => void) {
  const cb = useRef(callback);
  useEffect(() => {
    cb.current = callback;
  });

  useEffect(() => {
    const run = () => cb.current();
    run();
    return addFrameCallback(run);
  }, []);
}

/**
 * Surface ("light" | "dark") of the page content under a viewport point, ignoring `ignore`
 * (the floating element itself). Reads the nearest `data-surface` attribute.
 */
export function surfaceAt(x: number, y: number, ignore?: Element | null): "light" | "dark" {
  for (const el of document.elementsFromPoint(x, y)) {
    if (ignore && ignore.contains(el)) continue;
    const marked = el.closest("[data-surface]");
    if (marked && !(ignore && ignore.contains(marked))) {
      return marked.getAttribute("data-surface") === "dark" ? "dark" : "light";
    }
  }
  return "light";
}
