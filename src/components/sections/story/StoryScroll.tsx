"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useScroll } from "motion/react";
import { dur, ease, easeInOut, exitDuration } from "@/lib/motion";
import { mediaQueries, useMediaQuery, useMotionPrefs } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { StoryParallaxContext, type StoryParallax } from "./StoryLayer";

export type StoryChapterCopy = { id: string; title: string; text: string };

export type StoryScrollProps = {
  chapters: readonly StoryChapterCopy[];
  /** One scene per chapter, same order (rendered by the server with `Layer={StoryLayer}`). */
  scenes: readonly ReactNode[];
};

/** Sticky panel: layers spread one scroll range over four scenes, so they travel further. */
const STICKY_PARALLAX_SCALE = 2;
/** Stacked panels (<lg): each layer tracks its own panel. */
const STACKED_PARALLAX: StoryParallax = { target: null, scale: 1.5 };

/**
 * Story body (spec §4.4).
 * lg+: sticky cream panel on the left cross-fades between the 4 scenes as the matching block on the
 * right reaches the viewport centre; a ginger rail fills with progress; inactive blocks dim.
 * <lg: no sticky; every block carries its own 4:3 scene panel. Layout switches in CSS (no hydration
 * flash); only the dimming waits for the desktop media query.
 */
export function StoryScroll({ chapters, scenes }: StoryScrollProps) {
  const prefs = useMotionPrefs();
  // Server value false: SSR never ships dimmed text to phones; desktop dims right after hydration.
  const desktop = useMediaQuery(mediaQueries.desktop, false);
  const [active, setActive] = useState(0);

  const areaRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: blocksRef, offset: ["start center", "end center"] });

  const stickyParallax = useMemo<StoryParallax>(() => ({ target: areaRef, scale: STICKY_PARALLAX_SCALE }), []);
  const sceneEnter = prefs.reduced
    ? { opacity: 1, transition: { duration: dur.fast } }
    : { opacity: 1, scale: 1, transition: { duration: dur.slow, ease } };
  const sceneExit = prefs.reduced
    ? { opacity: 0, transition: { duration: dur.fast } }
    : { opacity: 0, transition: { duration: 0.35, ease: easeInOut } };

  return (
    <div ref={areaRef} className="mt-14 md:mt-16 lg:mt-20 lg:grid lg:grid-cols-12 lg:gap-8">
      {/* Sticky scene panel (lg+) */}
      <div className="hidden lg:col-span-6 lg:block">
        <div
          aria-hidden="true"
          className="sticky top-[112px] h-[min(640px,calc(100svh-152px))] overflow-hidden rounded-panel bg-cream"
        >
          {/* Scenes mount in ONE place only: here on desktop, in each block below lg (no hidden parallax work). */}
          {desktop ? (
            <StoryParallaxContext.Provider value={stickyParallax}>
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={prefs.reduced ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                  animate={sceneEnter}
                  exit={sceneExit}
                >
                  {scenes[active]}
                </motion.div>
              </AnimatePresence>
            </StoryParallaxContext.Provider>
          ) : null}

          <div className="absolute bottom-6 left-6 flex gap-2">
            {chapters.map((c, i) => (
              <span
                key={c.id}
                className={cn(
                  "size-2 rounded-full transition-colors duration-300",
                  i === active ? "bg-ginger" : "bg-charcoal/25",
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Blocks */}
      <div ref={blocksRef} className="relative lg:col-span-5 lg:col-start-8">
        <div aria-hidden="true" className="absolute inset-y-0 -left-8 hidden w-0.5 bg-charcoal/12 lg:block">
          <motion.div
            className="h-full w-full origin-top bg-ginger"
            style={{ scaleY: scrollYProgress, willChange: "transform" }}
          />
        </div>

        <StoryParallaxContext.Provider value={STACKED_PARALLAX}>
          <div className="flex flex-col gap-14 md:gap-18 lg:gap-0">
            {chapters.map((chapter, i) => (
              <StoryBlock
                key={chapter.id}
                index={i}
                chapter={chapter}
                scene={desktop ? null : scenes[i]}
                dimmed={desktop && i !== active}
                onActive={setActive}
              />
            ))}
          </div>
        </StoryParallaxContext.Provider>
      </div>
    </div>
  );
}

type StoryBlockProps = {
  index: number;
  chapter: StoryChapterCopy;
  /** Null on desktop (the sticky panel shows the scenes there); the box stays so nothing shifts. */
  scene: ReactNode;
  dimmed: boolean;
  onActive: (index: number) => void;
};

function StoryBlock({ index, chapter, scene, dimmed, onActive }: StoryBlockProps) {
  const ref = useRef<HTMLElement>(null);
  // Active while the block crosses a thin band at the vertical centre of the viewport.
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <article
      ref={ref}
      aria-labelledby={`story-${chapter.id}`}
      className="lg:flex lg:min-h-[75svh] lg:flex-col lg:justify-center"
    >
      {/* Own scene panel below lg */}
      <div
        aria-hidden="true"
        className="relative mb-7 aspect-[4/3] w-full max-w-[560px] overflow-hidden rounded-card bg-cream md:mb-8 lg:hidden"
      >
        {scene}
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: dimmed ? 0.35 : 1 }}
        transition={{ duration: dimmed ? exitDuration(dur.base) : dur.base, ease }}
      >
        <h3 id={`story-${chapter.id}`} className="text-h3 text-charcoal">
          {chapter.title}
        </h3>
        <p className="mt-4 max-w-[42ch] text-body text-charcoal/80">{chapter.text}</p>
      </motion.div>
    </article>
  );
}
