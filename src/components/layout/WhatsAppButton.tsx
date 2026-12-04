"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { en } from "@/content/en";
import { whatsappHref } from "@/config/site";
import { anchorFallback, anchors, SECTION_IDS } from "@/lib/sections";
import { useMotionPrefs } from "@/lib/hooks";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { useScrollToSection } from "@/components/layout/SmoothScroll";
import { surfaceAt, useScrollFrame } from "@/components/layout/active-section";

/**
 * Floating WhatsApp button (spec §3.5).
 * - `site.whatsapp` set → wa.me link in a new tab. Null → a button that scrolls to the contact info
 *   (falls back to #contact), labelled `common.whatsapp.fallbackLabel`. Never a dead link.
 * - Appears once 60% of the hero has scrolled by; hides while #contact is on screen, so it never
 *   covers the form or its submit button. Hidden = `inert` (not focusable, not clickable).
 */
/** The hero chapter (first in the registry) and the chapter that holds the contact info. */
const HERO_ID = SECTION_IDS[0];
const CONTACT_ID = anchorFallback[anchors.contactInfo];

export function WhatsAppButton() {
  const scrollToSection = useScrollToSection();
  const { reduced } = useMotionPrefs();
  const wrapRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [surface, setSurface] = useState<"light" | "dark">("light");
  const href = whatsappHref();
  const label = href ? en.common.whatsapp.label : en.common.whatsapp.fallbackLabel;

  useScrollFrame(() => {
    const home = document.getElementById(HERO_ID);
    const contact = document.getElementById(CONTACT_ID);
    const vh = window.innerHeight;
    const pastHero = home ? window.scrollY > home.offsetHeight * 0.6 : window.scrollY > vh * 0.6;
    let contactOnScreen = false;
    if (contact) {
      const r = contact.getBoundingClientRect();
      contactOnScreen = r.top < vh && r.bottom > 0;
    }
    const next = pastHero && !contactOnScreen;
    setVisible((prev) => (prev === next ? prev : next));

    const wrap = wrapRef.current;
    if (wrap) {
      const r = wrap.getBoundingClientRect();
      const s = surfaceAt(r.left + r.width / 2, r.top + r.height / 2, wrap);
      setSurface((prev) => (prev === s ? prev : s));
    }
  });

  const circle =
    "relative inline-flex size-14 items-center justify-center rounded-full bg-forest text-cream shadow-soft";
  const icon = <MessageCircle aria-hidden className="size-6" strokeWidth={1.75} />;

  return (
    <motion.div
      ref={wrapRef}
      data-surface={surface}
      inert={!visible}
      className={cn(
        "group fixed right-4 bottom-[max(16px,env(safe-area-inset-bottom))] z-40 flex items-center lg:right-6 lg:bottom-6",
        !visible && "pointer-events-none",
      )}
      initial={false}
      animate={visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
      transition={{ duration: reduced ? 0 : 0.3, ease }}
    >
      {/* Hover label (lg+, mouse). The control itself carries the accessible name. */}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute right-full mr-3 hidden h-10 items-center rounded-full bg-forest px-4 text-small whitespace-nowrap text-cream lg:inline-flex",
          "translate-x-2 opacity-0 transition-[opacity,translate] duration-200 ease-brand",
          "group-hover:translate-x-0 group-hover:opacity-100",
        )}
      >
        {label}
      </span>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={circle}>
          {icon}
        </a>
      ) : (
        <button
          type="button"
          aria-label={label}
          className={circle}
          onClick={() => scrollToSection(anchors.contactInfo)}
        >
          {icon}
        </button>
      )}
    </motion.div>
  );
}
