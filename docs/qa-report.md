# QA Report: Jawa Ginger Chews one-page site (Wave 5)

**Tester:** Tiara (QA) · **Date:** 2026-12-04 · **Build:** dev server `http://localhost:3000` (Next 16, `next dev`), code as of the test session
**Viewports:** 375×812, 768×1024, 1440×900 (built-in browser pane, Chromium) · **Verdict:** **Ready with known issues.** Fix the one Major (CTA scroll overshoot) before go-live.

> **Test-harness notes (read before reproducing):**
> - The browser pane throttles `requestAnimationFrame` (~1 frame / 500 ms), so Lenis and motion barely run. For the scroll/motion tests I patched `window.requestAnimationFrame` **in the test tab only** with a `setTimeout(…,16)` shim. No project code was touched. Real browsers run rAF normally, and none of the findings below depend on the shim (the root causes are in the code).
> - Programmatic `focus()/blur()` does not fire focus events while the pane document lacks OS focus, so blur validation was driven with synthetic `focusout` events.
> - One `[Fast Refresh] rebuilding` appeared in the console during the session, so someone edited a file while I was testing. Re-run the Major repro after any change.
> - One real inquiry was POSTed to `/api/inquiry` (name "QA Tester", `qa@example.com`, subject "QA test inquiry, please ignore"). It appears in the dev-server terminal log. All other submits were mocked in the page.

---

## 1. Summary

| Area | Result | Notes |
|---|---|---|
| `npm run typecheck` | Pass | `tsc --noEmit` clean |
| Navbar links, dot nav, footer links | Pass | Correct target, `navbar offset = 0`, hash updates, pill and dots follow |
| Hero CTAs, Discover Our Story / Product, Back to top | Pass | |
| "Become Our Partner" (navbar, hero, product, band, mobile menu) | **Fail (Major)** | Scrolls to the form and focuses `#fullName`, but on first use it overshoots by 40 px. At 375 the form heading sits under the navbar (M1) |
| "Contact Our Team" + WhatsApp fallback → `#contact-info` | **Fail (Major)** | Same 40 px overshoot. At 375 the "Contact Information" h3 is half hidden (M1). The WhatsApp button shows/hides correctly and is never a dead link |
| Scrollspy on manual scroll + URL hash | Pass | `replaceState`, clean URL at top, deep links `/#product` and `/#inquiry-form` align |
| Mobile menu | Pass | Opens, focus on Close, Tab/Shift+Tab trapped, Esc closes and returns focus to the burger, Lenis stopped, closes first then scrolls |
| Horizontal overflow | Pass | `scrollWidth == clientWidth` at 375 / 768 / 1440, also during a full-page scroll sweep |
| Hero above the fold at 375 | Pass | h1 80–202 px, photo 511–771 px of 812 |
| Navbar never covers headings | **Fail** at 375 for `#inquiry-form` / `#contact-info` (M1). Pass for all 5 chapters at every width |
| Copy vs PRD | Pass | Hero, intro, Meet…, 12 Packs × 45g / Net Weight: 540g, features, story headline, Let's Grow Together, contact headline/sub, "Send Business Inquiry" are all verbatim |
| Placeholders | Pass | 18 `[data-placeholder]` nodes, all bracketed, none inside `<a>`/`<button>`. No `href="#"`, no empty links, no hash link to a missing id |
| Forbidden words / eyebrows / palette | Pass | Grep over `src/` (lorem, testimonial, certif*, halal, bpom, award, since 19/20, healthy, cure, immun, digest, farm-fresh, hand-picked, recipe): one hit, a code comment in `feature-icons.ts`. No `uppercase` / `tracking-*`. No off-palette hex. Only one `backdrop-blur` (navbar) |
| Semantics | Pass | Exactly one h1. Every chapter is `<section id aria-labelledby>` and the label resolves. Order h1→h2→h3→h4 never skips. Only one `<img>` (hero, meaningful alt), placeholders are `role="img"` with labels, no un-hidden decorative SVGs |
| Keyboard / focus visible | Pass with issue | Skip link appears and moves focus to `<main>`. Every focusable element showed a 2 px outline (forest on light, cream on dark). Focus is lost after "Send another inquiry" (m1) |
| Colour contrast | Fail (1 spot) | Automated scan of every text node after the reveals: one failure (m2) |
| Gallery / lightbox | Pass | Opens from all 4 pills and by card click. ← → wrap, counter "n of 4", Esc + overlay close, focus returns to the card of the last viewed image, `html{overflow:hidden}` + Lenis stopped (wheel moved 0 px), prev/next bar on mobile, side arrows at lg |
| Form validation | Pass | Empty submit → summary (focused) + 6 per-field errors + `aria-invalid` + `aria-describedby`. Summary links scroll and focus the field. Email/phone/message rules behave as designed |
| Form send / success / error / reset | Pass with issues | Sending state (`aria-busy`, fieldset disabled). Success with `{ok:true, delivered:false}`, focus on the heading, heading visible. 500 / network / 429 / non-JSON → `role="alert"` banner, focused, values kept, banner clears on typing. Reset clears all fields, but focus is lost (m1). Copy issue (m3) |
| Honeypot | Pass | `#website` sits off-screen (-9978 px) inside `aria-hidden`, `tabIndex=-1`, never reached by Tab |
| Console | Pass | No errors, no hydration warnings (only React DevTools / HMR info) |
| Performance hints | Pass | Hero `<img>` has `fetchpriority="high"` and `loading="eager"`, plus `<link rel=preload as=image fetchpriority=high>`. LCP = hero img (~0.53 s on dev). Opacity chain = 1 (only a transform Ken Burns). **CLS = 0.0000** on load |
| Reduced motion | Code-reviewed only | See §4 |

**Counts:** Blocker 0 · Major 1 · Minor 4 · Nit 13

---

## 2. Findings

### Blocker
None.

### Major

**M1. CTA scroll lands 40 px too far on first use for `#inquiry-form` and `#contact-info`, so at 375 the navbar covers their headings**
- **Viewport:** all widths. Visible damage at 375/768: at 375, h3 top is −15 px (form) and −16 px (info) relative to the navbar bottom. At 1440 the overshoot is the same 40 px, but the h3 still clears the navbar by about 9 px.
- **Affects:** every "Become Our Partner" CTA (navbar, hero, product CTA band, partnership band, mobile menu), "Contact Our Team", and the floating WhatsApp fallback button. These are the P0 conversion paths.
- **Steps:**
  1. Load `http://localhost:3000/` fresh at 375×812 (do not scroll to Contact first).
  2. Tap the hero "Become Our Partner".
  3. When the scroll stops, look at the top of the form card.
  4. Repeat on a fresh load: scroll past the hero, then tap the floating chat button (or "Contact Our Team").
- **Expected:** the card top sits exactly at the navbar's bottom edge (`--nav-h`), with the h3 "Interested in Jawa Ginger Chews?" / "Contact Information" fully visible (the PRD/brief rule: the navbar never covers headings after a nav click).
- **Actual:** the card top is 40 px under the navbar. The first line of "Interested in Jawa Ginger Chews?" is cut off, and "Contact Information" is more than half hidden. A second click lands correctly, because the reveal has already played.
- **Evidence:** form `top+scrollY` = 11501 at click time and 11461 after the scroll. `#contact-info`: 13121 → 13081 (375). Screenshot crop showed "Interested in Jawa" clipped under the navbar.
- **Cause:** in `src/components/sections/contact/ContactChapter.tsx` the ids `inquiry-form` / `contact-info` sit on `<Reveal y={40}>` itself, so the element is still `translateY(40px)` when `scrollToTarget()` in `src/components/layout/SmoothScroll.tsx` measures `getBoundingClientRect().top` (which includes transforms). The reveal then plays and the box moves up 40 px under the navbar.
- **Fix hint (Bima):** put the id on a non-animated wrapper (or the inner card) instead of the Reveal, **or** measure transform-free in `scrollToTarget` (offsetTop chain, or subtract the current transform). Then check every other anchor that wraps a Reveal/Stagger (product-gallery was fine).

### Minor

**m1. "Send another inquiry" drops keyboard focus to `<body>` instead of `#fullName`**
- **Viewport:** all. **Steps:** submit a valid inquiry → success panel → activate "Send another inquiry" (keyboard or click).
- **Expected:** the form returns empty, with focus in Full Name (that is the code's own intent: `focusFirstFieldOnReturn`).
- **Actual:** the fields are cleared, but `document.activeElement` is `BODY` the whole time (polled every 75 ms for 1.5 s, and `#fullName` existed after about 75 ms). Keyboard and screen-reader users are thrown back to the top of the document.
- **Cause:** `src/components/contact/InquiryForm.tsx`, the `useEffect` on `[status]` runs `getElementById("fullName")?.focus()` right when status becomes `idle`. With `<AnimatePresence mode="wait">` the form has not mounted yet (the success panel is still exiting), so the lookup returns null.
- **Fix hint:** focus on mount of the form (ref callback / effect inside the form branch), or from `AnimatePresence onExitComplete`.

**m2. Text contrast below AA in the product CTA band**
- **Viewport:** all. **Where:** "Share a few details about your business and our team will be in touch." (`en.product.cta.text`), 16 px regular, `text-white/85` on ginger `#9A6037`.
- **Expected:** ≥ 4.5:1 (WCAG 1.4.3; design-spec §7.9). **Actual:** **4.20:1.** Solid white on ginger is 5.12:1.
- **File:** `src/components/sections/product/ProductChapter.tsx` (around line 54). **Fix:** `text-white`.
- This was the only failure in a full-page automated scan (hero/sage, marquee, footer cream/60 = 5.49, about values, feature band and form all pass).

**m3. One error message for every failure, and it blames the user's connection**
- **Steps:** in DevTools override `window.fetch` so `/api/inquiry` returns 429 (or 503 `not_configured`, or 502 `delivery_failed`), then submit a valid form.
- **Expected:** honest copy per case (e.g. "too many requests, try again in a few minutes"), plus a fallback way to reach the team.
- **Actual:** always "Please check your connection and try again in a moment." For 429 that is wrong, and for 503 in production (webhook not set) the user retries forever. Every contact fact is a placeholder, so there is no fallback either.
- **Files:** `src/components/contact/InquiryForm.tsx` (status `error`), `src/content/en.ts` `contact.form.error`. **Owner:** Sinta for copy, Bima for the status mapping.

**m4. Footer copyright states the brand as the legal entity instead of a placeholder**
- **Viewport:** all. **Actual:** "© 2026 Jawa Ginger Chews. All rights reserved." `site.legalName` is null, so `Footer.tsx` falls back to `site.brandName`.
- **Expected (design-spec §4.6):** `© {year} [Company Name]` chip while the legal name is unknown. PRD §8: no placeholder may appear as a company fact.
- **File:** `src/components/layout/Footer.tsx` (`const company = site.legalName ?? site.brandName`).

### Nit

1. **Chapter heading lands low after nav clicks on small screens.** About h2 at 619/812 px (375) and 792/1024 px (768). Product h2 at 576/812 and 736/1024. It isn't covered, but the first screen is mostly padding plus the circle visual or photo frame. Design call (Laras).
2. **Floating chat button covers body text on mobile** (e.g. the About lead paragraph at 375, right edge). This is common for FABs; consider `pb` / safe zone or hiding it over long text. Design call.
3. **Target sizes vs spec §7.10 ("all targets ≥ 44×44").** Desktop nav links are 40 px tall, dot nav 32×32 and footer links 22 px tall (and the logo link is 40 px when scaled 0.9). All pass WCAG 2.2 AA 2.5.8 thanks to spacing, and §3.1/§3.3 specify these sizes, so the spec contradicts itself. Laras to align.
4. **Brand Story Preview copy.** `en.story.preview.text` is never rendered (dead copy). The PRD headline "Bringing the Taste of Ginger to the World." only appears as the Story closing line, as a `<p>`, and "Discover Our Story" sits in About without it. Nadia/Sinta to confirm this split is intended.
5. **Empty select placeholder contrast.** "Select your business type" is charcoal/55 on white = 3.52:1. It is the control's visible value, so consider charcoal/75.
6. **Error summary semantics.** `#inquiry-errors` is a generic `div` with `aria-labelledby` but no role, and ARIA prohibits naming generic elements. It is still read on focus, but adding `role="group"` (or `alert`) would be cleaner. `InquiryForm.tsx` around line 287.
7. **Double announcement on success.** The `role="status"` live text and the focused success heading carry the same sentence.
8. **URL hash quirks.** Clicking "Home" writes `#home`, while scrolling to the top clears the hash. Error-summary links write `#email` / `#message` into the URL.
9. **Partnership band is centred (h2 + 3 points).** That conflicts with design-spec §4.5 (cols 1–7, left) and §7.8 ("only centred heading is the Story closing line"), but matches the ref-1 "Ready to…" band from §8. The spec needs updating, not the code (Laras).
10. **Category wording differs:** "Soft Ginger Candy" (highlight) vs "Ginger Candy" (info table). Both come from the PRD, but one site should use one label.
11. **Phone copy vs rule.** The local format `0812 3456 7890` is accepted, while the error text says "including your country code". That is fine as a lenient rule, but the hint/placeholder could say "preferably".
12. **Hero source photo is only 1584 px wide.** progres.md Fase 0 asks for ≥ 2000 px, so the full-bleed hero is upscaled on 1920 px or retina desktops. Asset request to the client.
13. **Reduced-motion first paint (code review).** `StoryToContact` server-renders the 140/180 svh zoom wrapper and only swaps to the static version after hydration, so reduced-motion users get a one-time layout jump.

**Known open item (not counted):** the client hero photo shows Halal/BPOM marks on the pack. The site copy never claims them, but the photo does.
Also expected rather than a bug: every product/gallery/story visual is still the labelled "Product photo — … view" frame, because the angle photos have not been supplied. The dev success state says "has been sent" although the dev API answers `delivered:false`. Production answers 503 without `INQUIRY_WEBHOOK_URL`, so set it before launch.

---

## 3. Test details (what was run)

- **Navigation** (1440, scripted clicks with a stable-scroll wait): 5 navbar + 5 dot + 5 footer links, 10 CTAs. Each was checked for `target.top − --nav-h`, chapter h1/h2 top ≥ nav height, `location.hash`, active `aria-current`, and the focused element. Manual scroll: the active pill/dot and hash were correct for all 5 chapters, and the URL was clean at the top. The mobile menu was checked the same way at 375 and 768 (6 links + CTA).
- **Layout:** full-page scroll sweep at each width, tracking `document.documentElement.scrollWidth`. Off-screen element scan (only the honeypot wrapper is off-screen, by design). Text-overflow scan.
- **Form inputs tried:** email `abc`, `a@b`, `a@b.c`, `a..b@c.com`, `name @x.com` rejected. `name@company.com`, `nama@perusahaan.co.id` and `ü@exämple.de` accepted. Phone `12345`, `abc123456`, `++6281234567`, 16 digits and a trailing `x` rejected. `+62 812-3456-7890`, `0812 3456 7890` and `+1 (555) 123-4567` accepted, and empty is accepted (optional). Message 9 / 19 chars, and 19 chars padded with spaces → "at least 20 characters". 20 chars passes.
- **Lightbox:** 4 entry points × (→, ←, ← wrap, Esc), card click, overlay click, wheel while open, mobile and desktop arrows.
- **Contrast:** scripted WCAG ratio over every visible text node (alpha and opacity blended onto the resolved background), plus manual pairs for the hero (charcoal/85 on sage 5.14, h1 6.93).

## 4. Reduced motion (code-reviewed only, not emulated)

`SmoothScroll` drops Lenis and jumps instantly. `MotionConfig reducedMotion="user"`. `useMotionPrefs()` zeroes parallax/zoom/float/reveal distance. `Reveal`/`Stagger`/`LineReveal` use opacity only. `HeroScene` and the hero CSS keyframes are static (with an `@media (prefers-reduced-motion)` block). `Marquee` renders a static wrapped list. `StoryToContact` renders the static line + wave. `Lightbox` fades without slide or `layoutId`. `FeatureIcon`, `ScrollProgress` and the nav pill/dots skip their springs. A global CSS rule shortens transitions/animations. The paths look complete, apart from nit 13.

## 5. Not verified

- Real `prefers-reduced-motion` emulation, and real touch swipe in the lightbox (drag code reviewed only).
- Real smooth-scroll feel and timing (rAF shim). Other browsers (Safari/iOS, Firefox) and real devices.
- Widths 414 / 1024 / 1920 (progres Fase 11 lists them). Only 375 / 768 / 1440 were tested.
- Screen readers (NVDA/VoiceOver): only ARIA attributes and focus were inspected.
- `npm run build` (skipped so it would not disturb the running dev server's `.next`), Lighthouse scores, production image sizes/AVIF.
- Webhook delivery, the real 429/503 paths (simulated client-side only), server logs.
- OG image rendering, `sitemap.xml`, `robots.txt`, JSON-LD validity (only spot-checked: Organization/WebSite/Product present, canonical and OG URL resolve to `NEXT_PUBLIC_SITE_URL`).
- Hover/tilt states and visual polish in detail: the browser pane was small, so screenshots were low resolution and layout was verified mostly by script.

— Tiara
