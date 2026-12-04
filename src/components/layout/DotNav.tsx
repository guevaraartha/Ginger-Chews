"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { en } from "@/content/en";
import { spring } from "@/lib/motion";
import { sections } from "@/lib/sections";
import { useMotionPrefs } from "@/lib/hooks";
import { cn, fill } from "@/lib/utils";
import { surfaceAt, useActiveSection, useScrollFrame } from "@/components/layout/active-section";

/**
 * Chapter dots on the right edge, xl+ only (spec §3.3). Synced with the scrollspy.
 * Colour adapts to the surface under the viewport centre (`data-surface`), and the nav sets
 * its own `data-surface` so the global focus ring switches to cream on dark bands.
 */
export function DotNav() {
  const activeId = useActiveSection();
  const { reduced } = useMotionPrefs();
  const navRef = useRef<HTMLElement>(null);
  const [surface, setSurface] = useState<"light" | "dark">("light");

  useScrollFrame(() => {
    const nav = navRef.current;
    if (!nav) return;
    const rect = nav.getBoundingClientRect();
    // Skip the work while the nav is hidden (< xl: display none → empty rect).
    if (rect.width === 0) return;
    const next = surfaceAt(rect.left + rect.width / 2, window.innerHeight / 2, nav);
    setSurface((prev) => (prev === next ? prev : next));
  });

  const dark = surface === "dark";

  return (
    <nav
      ref={navRef}
      aria-label={en.nav.a11y.chapterNav}
      data-surface={surface}
      className={cn(
        "fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 xl:block",
        "transition-colors duration-300",
        dark ? "text-cream/70" : "text-charcoal/50",
      )}
    >
      <ul className="flex flex-col">
        {sections.map((s) => {
          const isActive = s.id === activeId;
          return (
            <li key={s.id}>
              <a
                href={s.href}
                aria-label={fill(en.nav.a11y.goToSection, { section: s.label })}
                aria-current={isActive ? "true" : undefined}
                className="group relative flex size-11 items-center justify-center rounded-full"
              >
                <motion.span
                  aria-hidden
                  className={cn(
                    "block size-2 rounded-full border-[1.5px] border-current transition-colors duration-300",
                    isActive && (dark ? "border-cream bg-cream" : "border-ginger bg-ginger"),
                  )}
                  animate={{ scale: isActive ? 1.5 : 1 }}
                  transition={reduced ? { duration: 0 } : spring.pill}
                />
                {/* Label on hover / keyboard focus. Decorative: the link already has an aria-label. */}
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute right-full mr-3 inline-flex h-7 items-center rounded-full bg-charcoal px-3 text-small whitespace-nowrap text-cream",
                    "translate-x-1.5 opacity-0 transition-[opacity,translate] duration-200 ease-brand",
                    "group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100",
                  )}
                >
                  {s.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
