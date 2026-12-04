"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "motion/react";
import { Menu } from "lucide-react";
import { en } from "@/content/en";
import { spring } from "@/lib/motion";
import { partnerCta, sections } from "@/lib/sections";
import { useMotionPrefs } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DotNav } from "@/components/layout/DotNav";
import { MobileMenu, MOBILE_MENU_ID } from "@/components/layout/MobileMenu";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Wordmark } from "@/components/layout/Wordmark";
import { useActiveSection, useScrollFrame } from "@/components/layout/active-section";

/** Scroll distance after which the navbar switches to its solid state (spec §3.1). */
const SCROLLED_AT = 24;

/**
 * Fixed navbar (spec §3.1). Height is fixed (`--nav-h`) and never animates.
 * - Over the hero: transparent. After 24px: a cream/90 blurred panel fades in behind the row and the
 *   wordmark scales to 0.9 (opacity + transform only). The navbar never hides.
 *   Because the solid panel is always light, link contrast never depends on the section below; the
 *   transparent state only exists over the sage photo hero (charcoal text on sage).
 * - Active chapter from the shared scrollspy, shown by a sliding pill (layoutId).
 * - Also renders the MobileMenu (<lg) and DotNav (xl+), which share its state.
 */
export function Navbar() {
  const activeId = useActiveSection();
  const { reduced } = useMotionPrefs();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useScrollFrame(() => {
    const next = window.scrollY > SCROLLED_AT;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-(--nav-h)">
        {/* Solid state panel: an absolute layer so only its opacity animates. */}
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 border-b border-charcoal/8 bg-cream/90 shadow-soft backdrop-blur-[10px]",
            "transition-opacity duration-300 ease-brand",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />

        <Container className="relative flex h-full items-center justify-between gap-6">
          <a
            href="#home"
            aria-label={en.nav.a11y.logo}
            className={cn(
              "inline-flex min-h-11 origin-left items-center transition-transform duration-300 ease-brand",
              scrolled && "scale-90",
            )}
          >
            <Wordmark />
          </a>

          <nav aria-label={en.nav.a11y.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {sections.map((s) => {
                const isActive = s.id === activeId;
                return (
                  <li key={s.id}>
                    <a
                      href={s.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "relative inline-flex h-11 items-center rounded-full px-4 text-nav transition-colors duration-200",
                        isActive ? "text-charcoal" : "text-charcoal/80 hover:bg-beige/35 hover:text-charcoal",
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          aria-hidden
                          className="absolute inset-0 rounded-full bg-beige"
                          transition={reduced ? { duration: 0 } : spring.pill}
                        />
                      )}
                      {/* Bold ghost reserves the semibold width, so the row never shifts when the active link changes. */}
                      <span className="relative grid">
                        <span aria-hidden className="invisible col-start-1 row-start-1 font-semibold">
                          {s.label}
                        </span>
                        <span className={cn("col-start-1 row-start-1 text-center", isActive && "font-semibold")}>
                          {s.label}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Button
            size="sm"
            href={partnerCta.href}
            focusTarget={partnerCta.focusTarget}
            className="hidden lg:inline-flex"
          >
            {en.nav.cta}
          </Button>

          <button
            ref={burgerRef}
            type="button"
            aria-label={en.nav.a11y.openMenu}
            aria-expanded={menuOpen}
            aria-controls={MOBILE_MENU_ID}
            onClick={() => setMenuOpen(true)}
            className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-beige/35 lg:hidden"
          >
            <Menu aria-hidden className="size-6" strokeWidth={1.75} />
          </button>
        </Container>

        <ScrollProgress className="absolute inset-x-0 bottom-0" />
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} returnFocusRef={burgerRef} />
      <DotNav />
    </>
  );
}
