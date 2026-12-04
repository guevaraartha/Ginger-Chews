"use client";

import { useEffect, useRef, type KeyboardEvent, type MouseEvent, type RefObject } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { useLenis } from "lenis/react";
import { X } from "lucide-react";
import { en } from "@/content/en";
import { mailtoHref, site } from "@/config/site";
import { ease } from "@/lib/motion";
import { partnerCta, sections } from "@/lib/sections";
import { mediaQueries, useMediaQuery } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Placeholder } from "@/components/ui/Placeholder";
import { LeafBranch } from "@/components/illustrations";
import { useActiveSection } from "@/components/layout/active-section";
import { useScrollToSection } from "@/components/layout/SmoothScroll";
import { Wordmark } from "@/components/layout/Wordmark";

export const MOBILE_MENU_ID = "mobile-menu";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  /** The hamburger: gets focus back when the menu closes without navigating. */
  returnFocusRef: RefObject<HTMLButtonElement | null>;
};

const panel: Variants = {
  hidden: { opacity: 0, y: -16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
  exit: { opacity: 0, transition: { duration: 0.22, ease } },
};

const list: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
};

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen menu below lg (spec §3.2): dialog semantics, focus trap, Esc to close, page scroll
 * locked (Lenis stop / overflow hidden). Tapping a link closes the panel FIRST, then scrolls
 * once the exit animation has finished (AnimatePresence onExitComplete).
 */
export function MobileMenu({ open, onClose, returnFocusRef }: MobileMenuProps) {
  const lenis = useLenis();
  const scrollToSection = useScrollToSection();
  const activeId = useActiveSection();
  const isDesktop = useMediaQuery(mediaQueries.desktop);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pending = useRef<{ id: string; focusSelector?: string } | null>(null);

  // Lock page scroll while open.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    if (lenis) lenis.stop();
    else root.style.overflow = "hidden";
    return () => {
      if (lenis) lenis.start();
      else root.style.overflow = previousOverflow;
    };
  }, [open, lenis]);

  // Initial focus + Esc.
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Growing past lg while open (rotation, resize): the menu no longer applies.
  useEffect(() => {
    if (open && isDesktop) onClose();
  }, [open, isDesktop, onClose]);

  const trapFocus = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const nodes = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (nodes.length === 0) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  /** Close first, scroll after the exit animation. */
  const navigate = (e: MouseEvent<HTMLAnchorElement>, id: string, focusSelector?: string) => {
    e.preventDefault(); // SmoothScroll's global handler skips prevented clicks.
    pending.current = { id, focusSelector };
    onClose();
  };

  const onExitComplete = () => {
    const target = pending.current;
    pending.current = null;
    if (target) scrollToSection(target.id, { focusSelector: target.focusSelector });
    else returnFocusRef.current?.focus();
  };

  const emailHref = mailtoHref();

  return (
    <AnimatePresence onExitComplete={onExitComplete}>
      {open && (
        <motion.div
          key="mobile-menu"
          ref={panelRef}
          id={MOBILE_MENU_ID}
          role="dialog"
          aria-modal="true"
          aria-label={en.nav.a11y.mainNav}
          data-surface="light"
          data-lenis-prevent
          className="paper-grain fixed inset-0 z-60 flex flex-col overflow-y-auto overscroll-contain bg-cream lg:hidden"
          variants={panel}
          initial="hidden"
          animate="visible"
          exit="exit"
          onKeyDown={trapFocus}
        >
          <Container className="flex h-(--nav-h) shrink-0 items-center justify-between">
            <a href="#home" aria-label={en.nav.a11y.logo} onClick={(e) => navigate(e, "home")}>
              <Wordmark />
            </a>
            <button
              ref={closeRef}
              type="button"
              aria-label={en.nav.a11y.closeMenu}
              onClick={onClose}
              className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-beige/35"
            >
              <X aria-hidden className="size-6" strokeWidth={1.75} />
            </button>
          </Container>

          <Container as="nav" aria-label={en.nav.a11y.mainNav} className="relative z-10 mt-10 flex-1">
            <motion.ul variants={list} initial="hidden" animate="visible">
              {sections.map((s) => {
                const isActive = s.id === activeId;
                return (
                  <motion.li key={s.id} variants={item}>
                    <a
                      href={s.href}
                      aria-current={isActive ? "true" : undefined}
                      onClick={(e) => navigate(e, s.id)}
                      className={cn(
                        "relative flex min-h-16 items-center pl-6 font-display text-[40px] leading-[1.1] font-medium transition-colors",
                        isActive ? "text-ginger" : "text-charcoal hover:text-ginger",
                      )}
                    >
                      {isActive && <span aria-hidden className="absolute left-0 size-2 rounded-full bg-ginger" />}
                      {s.label}
                    </a>
                  </motion.li>
                );
              })}
            </motion.ul>
          </Container>

          <Container className="relative z-10 flex shrink-0 flex-col items-start gap-4 pt-8 pb-[max(24px,env(safe-area-inset-bottom))]">
            <Button
              href={partnerCta.href}
              focusTarget={partnerCta.focusTarget}
              fullWidth
              onClick={(e) => navigate(e, partnerCta.href.slice(1), partnerCta.focusTarget)}
            >
              {en.nav.cta}
            </Button>
            {emailHref ? (
              <a href={emailHref} className="text-body font-semibold text-charcoal underline decoration-charcoal/25 underline-offset-6">
                {site.email}
              </a>
            ) : (
              <Placeholder label={en.contact.info.email} dataKey="company.email" />
            )}
          </Container>

          <LeafBranch className="pointer-events-none absolute right-0 bottom-24 w-60 text-forest/25" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
