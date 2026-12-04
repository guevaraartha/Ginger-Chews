# Design Spec: Jawa Ginger Chews (one-page company profile)

Owner: Laras (UI/UX). Status: v1, 2026-12-04. Sources: `progres.md` (wins on conflict) > `docs/PRD.md` > `docs/references/*`.
Copy lives in `src/content/en.ts` (Sinta). This doc names **content slots** (e.g. `hero.headline`), never final copy.
Anything not specified here: ask Laras before inventing. Never invent a colour, a shadow, or a company fact.

---

## 1. Direction

**"Premium Playful": a spice-merchant's catalogue with a candy-shop pulse.** The page is calm, warm and editorial: cream paper, big Cormorant headlines, lots of air. The energy from the references comes in through *shape and motion only*: concentric rings behind the pack, scalloped colour bands, a tilted collage and a running claims ribbon. One motif ties it all together, **the ginger slice**: the cross-section of a ginger root (a wobbly outer edge, a ring of tiny dots, fibre lines). It is the hero's radial rings, the marquee separator, the gallery arcs, and the circle that zooms open to reveal Contact. That's the one thing people remember. Everything else stays quiet.

| Reference | Taken (structure/energy) | Dropped |
|---|---|---|
| ref-1 snack | Hero with a dominant pack and concentric rings behind it; full-width colour "why choose" band with line icons; scalloped band edges; arc behind each product card; dark CTA band + dark footer | Shop/Sign-in/cart icons, prices, "Add to cart", star ratings, 6-variant grid, testimonials, yellow/maroon/pink palette, emoji in headline, centred heading on every section |
| ref-2 gummy | Row-of-candies divider (becomes the claims marquee); tilted photo collage; big image with an overlapping caption box; alternating saturated bands | Announcement top bar, sticker badges ("Tangy vibes"), chunky cartoon display font, neon lime/orange/pink, carousel product cards with prices, testimonials |

---

## 2. Tokens (paste into `src/app/globals.css`)

### 2.1 Contrast facts (computed, WCAG 2.x) that drive the rules below
| Pair | Ratio | Rule |
|---|---|---|
| charcoal on cream | 12.5:1 | default text |
| charcoal/75 on cream | ~5.9:1 | muted text floor on cream/white. Never below /70 |
| charcoal/80 on beige | ~5.7:1 | muted text floor on beige |
| white on ginger | 5.1:1 | primary button label = **white**, not cream |
| cream on ginger | 4.3:1 | **only** ≥24px text (marquee, band headings) |
| ginger on cream | 4.3:1 | ginger text only ≥24px; small links use charcoal text + ginger arrow |
| ginger on white | 5.1:1 | error text on white form card OK |
| cream on forest | 8.1:1 / white 9.6:1 | feature band, info panel |
| cream/80 on forest | ~5.9:1 | body on forest |
| cream/70 on charcoal | ~6.9:1 | footer body |
| charcoal/55 border on white | ~3.5:1 | input border (1.4.11 non-text ≥3:1) |
| beige on cream | 1.35:1 | decorative only (rings, arcs, hairlines), never a state indicator on its own |

### 2.2 `@theme`
```css
@import "tailwindcss";

/* next/font sets --font-cormorant and --font-manrope on <html> (layout.tsx) */
@theme inline {
  --font-display: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;
  --font-sans: var(--font-manrope), "Manrope", ui-sans-serif, system-ui, sans-serif;
}

@theme {
  /* Palette: ONLY these. Tints via opacity modifiers (bg-beige/40, text-charcoal/75). */
  --color-cream: #F4EBDD;
  --color-ginger: #9A6037;
  --color-forest: #344B35;
  --color-beige: #DCC7A5;
  --color-charcoal: #292820;
  --color-white: #FFFFFF;

  /* Type scale: size + line-height + tracking + weight in one utility (text-display etc.) */
  --text-display: clamp(2.5rem, 1.4rem + 5.1vw, 6rem);           /* 40 → 62 (768) → 96 (1440) */
  --text-display--line-height: 0.98;
  --text-display--letter-spacing: -0.015em;
  --text-display--font-weight: 500;

  --text-h2: clamp(2.25rem, 1.45rem + 3.2vw, 4.25rem);           /* 36 → 48 → 68 */
  --text-h2--line-height: 1.04;
  --text-h2--letter-spacing: -0.01em;
  --text-h2--font-weight: 500;

  --text-h3: clamp(1.5rem, 1.2rem + 1vw, 2rem);                  /* 24 → 28 → 32 */
  --text-h3--line-height: 1.15;
  --text-h3--letter-spacing: 0em;
  --text-h3--font-weight: 600;

  --text-marquee: clamp(1.75rem, 1.2rem + 1.6vw, 2.5rem);        /* 28 → 32 → 40, Cormorant italic */
  --text-marquee--line-height: 1;
  --text-marquee--font-weight: 500;

  --text-lead: clamp(1.0625rem, 0.98rem + 0.35vw, 1.3125rem);    /* 17 → 18.5 → 21, Manrope */
  --text-lead--line-height: 1.6;
  --text-lead--font-weight: 400;

  --text-body: 1rem;                                             /* 16 */
  --text-body--line-height: 1.7;
  --text-body--font-weight: 400;

  --text-small: 0.875rem;                                        /* 14 */
  --text-small--line-height: 1.5;
  --text-small--font-weight: 500;

  --text-button: 0.9375rem;                                      /* 15 */
  --text-button--line-height: 1;
  --text-button--letter-spacing: 0.01em;
  --text-button--font-weight: 600;

  --text-nav: 0.9375rem;                                         /* 15 */
  --text-nav--line-height: 1;
  --text-nav--font-weight: 500;

  /* Layout */
  --container-measure: 36rem;   /* 576px: lead/body max width */
  --container-narrow: 44rem;    /* 704px: h2 max width when not in a grid */
  /* site container = max-w-7xl (80rem, Tailwind default) */

  /* Radii */
  --radius-chip: 0.375rem;      /* 6: placeholder chip */
  --radius-field: 0.75rem;      /* 12: inputs, small panels */
  --radius-card: 1.5rem;        /* 24: cards, frames, form card */
  --radius-panel: 2rem;         /* 32: large media panels, VMV panel */
  /* buttons, pills, dots = rounded-full */

  /* The ONLY two shadows */
  --shadow-soft: 0 1px 2px rgb(41 40 32 / 0.04), 0 8px 24px -12px rgb(41 40 32 / 0.18);
  --shadow-lift: 0 30px 60px -30px rgb(41 40 32 / 0.35);

  /* Motion */
  --ease-brand: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-inout: cubic-bezier(0.45, 0, 0.55, 1);
}

html { scroll-padding-top: 72px; }                 /* 64px below lg, set via media query */
body { @apply bg-cream text-charcoal font-sans text-body antialiased; }
:where(h1, h2, h3) { @apply font-display text-balance; }
::selection { background: rgb(154 96 55 / 0.25); }
```

**Font loading (`layout.tsx`)**: Cormorant Garamond weights `500, 600` + `style: ["normal","italic"]`, `variable: "--font-cormorant"`. Manrope variable font, `variable: "--font-manrope"`. `display: "swap"`. Never set Cormorant below 20px. Never use uppercase + letter-spacing anywhere (that *is* an eyebrow).

**Shadow usage**: `shadow-soft` = scrolled navbar, WhatsApp button, hero product plate, form card. `shadow-lift` = hero pack frame, product highlight frame, lightbox frame. Every other card: no shadow, 1px border.

**Borders**: hairline `1px` `charcoal/12` (spec rows, dividers on light), `1px` `beige` (white cards on cream), `1px` `cream/20` (cards on forest), `1px` `cream/12` (footer rules). Placeholders: `1.5px dashed ginger/60`.

**Breakpoints**: Tailwind defaults (sm 640, md 768, lg 1024, xl 1280, 2xl 1536). Design targets: **375 / 768 / 1440**. "Desktop" in this doc = `lg` and up. Nav switches to hamburger below `lg`.

### 2.3 Spacing rhythm
| Thing | Mobile | md | lg+ |
|---|---|---|---|
| Section padding (`Section`) | `py-24` (96) | `py-32` (128) | `py-32` (128) |
| Container (`Container`) | `px-5` | `px-8` | `px-12`, `max-w-7xl mx-auto` → 1184px content at 1440 |
| Grid | 4 col, gap 16 | 6 col, gap 24 | 12 col, gap 32 (col ≈ 69px at 1440) |
| Heading → body | 20 | 24 | 28 |
| Heading block → content | 48 | 56 | 64 |
| Paragraph stack | 16 | 16 | 20 |
| Card grid gap | 16 | 20 | 24 |
| Button group gap | 12 | 16 | 16 |

Z-index: decor 0, content 10, dot nav & WhatsApp 40, navbar 50, mobile menu 60, lightbox 70, skip link 80.

---

## 3. Global components

### 3.1 Navbar (`layout/Navbar`)
- `position: fixed; top: 0; inset-x: 0`. Height **72px** (lg+) / **64px** (<lg). Height never animates.
- Row: Container; logo left, links centred (lg+), CTA right.
- **Logo**: `site.logo` image if present (height 36). Until then a text wordmark from `site.brandName`: Cormorant 600, 22px, charcoal. Link to `#home`.
- **Links** (from `lib/sections.ts`): 5 items, each `h-10 px-4 rounded-full text-nav`, gap 4. Rest `text-charcoal/80`. Hover `text-charcoal bg-beige/35`. Active `text-charcoal font-semibold` plus the pill.
- **Sliding pill**: `motion.span layoutId="nav-pill"` absolute inset-0 behind the active label, `bg-beige rounded-full`, spring `{ stiffness: 380, damping: 32 }`. Plus `aria-current="true"` on the active link.
- **CTA**: Button primary size `sm` (h-11), slot `nav.cta` → scrolls to `#inquiry-form` and focuses the first field.
- **State A, over hero** (`scrollY ≤ 24`): background panel opacity 0, no border, logo scale 1.
- **State B, scrolled** (`scrollY > 24`): background panel (an absolute layer behind the row) fades to opacity 1: `bg-cream/90 backdrop-blur-[10px] border-b border-charcoal/8 shadow-soft`. Logo `scale: 0.9` (origin left). That scale is the "shrink". Transition 0.3s `ease-brand`. The navbar never hides.
- **Progress bar**: 2px tall, bottom edge of the navbar, `bg-ginger origin-left`, `scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })`. Always rendered.
- <lg: logo + 44×44 hamburger (`Menu` icon 24, stroke 1.75, `aria-label`, `aria-expanded`, `aria-controls`). No CTA in the bar.
- **Scrollspy**: IntersectionObserver on the 5 sections, `rootMargin: "-45% 0px -50% 0px"`. On change, `history.replaceState(null, "", "#id")` (never push).
- **Skip link**: first focusable element, `sr-only focus:not-sr-only`, fixed top-4 left-4, `bg-charcoal text-cream rounded-full px-5 h-11`, target `#main`.

### 3.2 Mobile menu (`layout/MobileMenu`, <lg)
- Full-screen `fixed inset-0 z-60 bg-cream` with paper grain. `role="dialog" aria-modal="true"`. Focus trapped, Esc closes, focus returns to the hamburger. Lenis `stop()` while open.
- Top row mirrors the navbar (logo + 44×44 `X` close).
- Links stacked, left-aligned, starting 40px below the top row: Cormorant 500, 40px/1.1, each row `min-h-16` (64px). Active link: text ginger (large text, passes) plus an 8px ginger dot 16px to its left.
- Bottom (pinned, `pb-[max(24px,env(safe-area-inset-bottom))]`): primary button full width h-13 (52px) slot `nav.cta`, then `site.email` as a placeholder chip if null.
- Decor: LeafBranch line-art 240px wide, bottom-right, `forest/25`, `aria-hidden`.
- Motion: panel opacity 0→1 + y -16→0, 0.35s. Links stagger 0.06s from y 24/opacity 0, delay 0.1. Close: opacity→0, 0.22s. **Tap a link → panel closes → on `onExitComplete` call `scrollToSection(id)`.**

### 3.3 Dot nav (`layout/DotNav`, xl+ only, ≥1280)
- Fixed `right-6`, vertically centred, column, gap 4. Each item a 32×32 button with an 8px dot centred inside.
- Dot: `1.5px` border in `currentColor`, transparent fill. Active: ginger fill, `scale: 1.5`, spring as the nav pill.
- Colour: `text-charcoal/50` on light surfaces, `text-cream/70` when the viewport centre is over an element with `data-surface="dark"` (marquee, feature band, contact band, footer). Active fill on dark: cream.
- Hover/focus: label appears 12px left of the dot: `bg-charcoal text-cream text-small rounded-full px-3 h-7`, opacity 0→1 + x 6→0, 0.2s. `aria-label="Go to {label}"`, `aria-current` when active.

### 3.4 Footer (`layout/Footer`), see §4.7

### 3.5 Floating WhatsApp (`layout/WhatsAppButton`)
- Fixed `bottom-6 right-6` (mobile `bottom-[max(16px,env(safe-area-inset-bottom))] right-4`). 56×56 circle, `bg-forest text-cream shadow-soft`. Icon `MessageCircle` 24, stroke 1.75 (lucide has no brand logos; don't draw the WhatsApp logo).
- `site.whatsapp` set → `<a href="https://wa.me/…" target="_blank" rel="noopener">`, `aria-label` slot `whatsapp.label`. Null → `<button>` that scrolls to `#contact-info`, aria-label slot `whatsapp.fallbackLabel`. Never a dead link.
- Hover (lg+): a label pill slides out to the left (`bg-forest text-cream text-small h-10 px-4 rounded-full`, x 8→0, opacity).
- Visibility: appears after the hero is 60% scrolled (opacity 0→1, scale 0.8→1, 0.3s). Hides while `#contact` intersects so it never covers the submit button.

### 3.6 Buttons (`ui/Button`)
Sizes: `md` = h-13 (52px) px-7, `sm` = h-11 (44px) px-5. `rounded-full text-button`, inline-flex, gap 10, icon 18 stroke 1.75. Minimum hit area 44×44 always.

| Variant | On light (cream/white/beige) | On dark (`tone="dark"`: ginger, forest, charcoal) |
|---|---|---|
| `primary` | `bg-ginger text-white` | `bg-white text-ginger` |
| `secondary` | `bg-forest text-cream` | `bg-cream text-forest` |
| `ghost` | transparent, `border-[1.5px] border-charcoal/30 text-charcoal`; hover `border-charcoal bg-charcoal/4` | transparent, `border-white/70 text-white`; hover `border-white bg-white/10` |
| `arrow` (text link) | `text-charcoal`, `ArrowRight` in ginger, underline 1px `charcoal/25` offset 6; hover underline 1.5px ginger | `text-cream`, arrow beige, underline `cream/30` → `cream` |

States (all variants):
- **Hover** (pointer: fine): `scale 1.03` spring `{ stiffness: 400, damping: 25 }`. Trailing arrow x +4px. Filled variants also get an `::after` overlay `bg-charcoal/12` fading in, 0.2s, which deepens the colour without a new hex.
- **Active/tap**: `scale 0.97`.
- **Focus-visible**: `outline-2 outline-offset-3`, `outline-forest` on light, `outline-cream` on dark. Never remove it.
- **Disabled**: `opacity-45 cursor-not-allowed`, no hover motion.
- **Loading**: `Loader2` spinning (1s linear) replaces the arrow, label slot `form.sending`, `aria-busy="true"`, disabled.
- No uppercase. Sentence/title case comes from the copy.

### 3.7 Text placeholder chip (`ui/Placeholder variant="text"`)
- Inline: `inline-flex items-center px-2 py-0.5 rounded-chip text-small font-medium`.
- Light: `bg-beige/45 border border-dashed border-ginger/60 text-charcoal`. Dark: `bg-cream/10 border-dashed border-cream/50 text-cream`.
- Content always in brackets from `site.ts`/`en.ts`, e.g. `[Company Address]`. Add `data-placeholder="company.address"` for QA grep. Never wrapped in `<a>`.
- **Block variant** (`variant="block"`, for paragraphs like Company Overview): full-width dashed box, `rounded-field p-4 text-small text-charcoal/75`, text e.g. `[Company Overview: 2–3 sentences]`.

### 3.8 Product photo placeholder frame (`product/ProductImage`)
- Props: `view: "front" | "side" | "top" | "three-quarter" | "hero"`, `src?`. With `src` → `next/image`, `object-contain`, white or transparent bg. Without → frame:
- Frame: aspect **4:5**, `rounded-card bg-white border-[1.5px] border-dashed border-ginger/50`. Background hatch `repeating-linear-gradient(135deg, transparent 0 14px, rgb(220 199 165 / 0.35) 14px 15px)`.
- Centred stack: lucide `Image` 28px stroke 1.5 ginger, gap 12, label `text-small text-charcoal/75`: "Product photo — Front view" (label slot `placeholders.photo.{view}`).
- `role="img"` + `aria-label` = the label. **Never draw a package, box, or wrapper shape inside.**

### 3.9 Section dividers (`ui/Divider`)
- **Scallop** (ref-1): only the top and bottom edges of the forest feature band. A CSS background row of semicircles, 32×16 tile (mobile 24×12), filled forest, `repeat-x`. Top edge bumps up, bottom edge bumps down. Height 16 (12).
- **Wave**: only Gallery (cream) → Story (beige), plus the reduced-motion fallback for Story → Contact (beige → ginger). SVG `viewBox="0 0 1440 48" preserveAspectRatio="none"`, path `M0 24 C240 0 480 48 720 24 S1200 0 1440 24 V48 H0 Z`, height 32 (mobile) / 48 (md+).
- **Hairline**: `h-px bg-charcoal/12`, inside sections only.
- Every other section boundary is a straight colour cut.

### 3.10 Paper grain
`.bg-paper` utility: the surface colour plus a 240×240 tiled SVG noise at **5% opacity**. Applied to: hero, About, Gallery, Story, mobile menu, contact form area. Not on white, forest, ginger, or charcoal. File `public/textures/paper-grain.svg`:
```svg
<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.16  0 0 0 0 0.157  0 0 0 0 0.125  0 0 0 0.6 0"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="0.08"/></svg>
```
Use it as a static background image (no fixed overlay, no blend modes).

---

## 4. Chapters

### Background rhythm (top to bottom). Never two identical surfaces in a row
| Block | Surface | `data-surface` | Edge to next |
|---|---|---|---|
| #home hero | cream + paper | light | straight |
| #home marquee | **ginger** | dark | straight |
| #about | cream + paper (VMV panel beige/40 inside) | light | straight |
| #product highlight | **white** (studio white for the pack) | light | scallop |
| #product feature band | **forest** | dark | scallop |
| #product gallery | cream + paper | light | wave |
| #story | **beige** + paper | light | zoom-circle |
| Story → Contact transition | beige → ginger | light→dark | — |
| #contact band | **ginger** | dark | straight |
| #contact form area | cream + paper (form card overlaps band) | light | straight |
| footer | **charcoal** | dark | — |

Each chapter uses a different composition: split + rings (Home), overlap + collage (About), arch + spec list / band / grid (Product), sticky (Story), band + overlapping card (Contact). No "centred title + 3 cards" anywhere.

Every chapter: `<section id aria-labelledby>`, one `h2` (Home holds the page's only `h1`), `scroll-mt-16 lg:scroll-mt-18`.

### 4.1 #home: Hero + marquee

**5-second test.** Inside the first viewport the visitor sees: (1) the product name three times: navbar wordmark, the product plate on the pack, and the subheadline ("Introducing Jawa Ginger Chews…"); (2) the pack: a 400×500 frame, the largest object on screen; (3) the category on the plate ("soft ginger candy" + "12 × 45 g") and the four claims in the marquee peeking at the bottom. There is no eyebrow; the plate does that job and sits *on the product*, not above the heading.

```
1440 ─────────────────────────────────────────────────────────────── nav 72
│ cols 1–6                              │ cols 7–12                 │
│                                       │     .  slice              │
│  Discover the                         │   ( ( ring 640 ) )  leaf  │
│  Authentic Taste                      │  (  ┌─pack 400x500─┐  )   │
│  of Java Ginger.      (display 96)    │  (  │ Product photo│  )   │
│                                       │  (  │  — Hero      │  )   │
│  lead, max 560px                      │  ┌plate┐         │  )     │
│  [Explore Our Product] ( Become … )   │ root└─────────────┘       │
├───────────────────────────────────────────────────────────────────┤
│ Premium Quality ◎ No Added Preservatives ◎ Gluten Free ◎ Non GMO  │ marquee 88
```

**1440**: hero `min-h-[calc(100svh-88px)]`, min 680, max 900; `pt-[72px]`. 12-col grid, items centred vertically.
- Text cols 1–6: `h1 text-display` (3 lines at 96px), `hero.subheadline` `text-lead text-charcoal/75 max-w-measure mt-7`, buttons `mt-10`: primary md `hero.ctaPrimary` → `#product`; ghost md `hero.ctaSecondary` → `#inquiry-form` + focus.
- Optional emphasis: if `hero.headlineEmphasis` exists (a substring, e.g. "Java Ginger"), render it in Cormorant italic 500, ginger. Large text, so it passes contrast.
- Visual cols 7–12, a positioned box of 592×640, origin = its centre:
  - L0 disc: circle 520, `bg-beige/45`, centred.
  - L1 RadialRings SVG 640, centred.
  - L2 Leaf (back) 120×240, top-left (x -230, y -230 from centre), rotate 24°, `forest`.
  - L3 pack frame `ProductImage view="hero"` **400×500**, centred, `shadow-lift`, float idle.
  - L4 product plate: white card, 280px wide, `rounded-[16px] px-5 py-4 shadow-soft`, anchored to the pack's bottom-left: left -48px, bottom 40px. Content: `hero.plate.name` (Cormorant 600, 24px) over `hero.plate.meta` (`text-small text-charcoal/75`). Data only: name, "Soft ginger candy", "12 × 45 g".
  - L5 GingerSlice ×3: 72px at (+250, -210), 56px at (+290, +60), 44px at (-280, -40).
  - L6 GingerRoot (front) 220×146 at bottom-left (x -300, y +190), rotate -12°, overlapping the pack corner by 40px.
- **768**: stacked. Text first (left-aligned), visual below, centred: rings 460, disc 380, pack 280×350, plate 240 wide, root 160, slices 56/44/36. Hero `min-h-0`, `pt-[88px] pb-16`.
- **375**: stacked, **visual first** (so name and pack land above the fold): visual box 335×320, rings 340, disc 280, pack 192×240, plate 220 wide centred under the pack overlapping its bottom by 32px, root 120 at bottom-left, two slices (44/32), no back leaf. Then h1 (≈40px, 3 lines), lead, buttons stacked full width (gap 12). `pt-[80px] pb-12`.
- Real photo later: `public/images/product/hero.png` (transparent cutout) replaces the frame with the same box and `object-contain`; the plate stays.

**Marquee** (part of `#home`): `bg-ginger data-surface="dark"`, height 88 (mobile 64). Track: the 4 claims (`claims[]`) in `text-marquee font-display italic text-cream`, separator = GingerSlice glyph 20px `cream/70`, gap 40 (mobile 28). The track is duplicated for the loop; the first copy is a `<ul aria-label={claims.label}>`, duplicates are `aria-hidden`.

### 4.2 #about
Surface: cream + paper.

**1440**
- Row A: `h2 text-h2` cols 1–8 (`about.headline`, 2 lines at 68px).
- Row B (`mt-16`): media panel cols 1–7, aspect 5:4 (≈664×531), `rounded-panel overflow-hidden bg-beige/50`. Inside: PlantationHills (bottom, full width) + Farmer (right third, 300 tall) + GingerRoot (bottom-left, 180). This is the "big photo" until real brand photos exist; it is an illustration plate, not a fake photo. Overlap card cols 7–12, `mt-40` (160px down), so it overlaps the panel's right edge by one column (≈100px): `bg-white rounded-card p-12 border border-beige`, holds `about.description` (`text-lead`) + arrow button `about.storyLink` → `#story`.
- Row C (`mt-32`): cols 1–5: `h3 about.company.heading`; company name chip `[Company Name]`; block placeholder `[Company Overview]`. Cols 7–12: **tilted collage**, 3 tiles in a 520×440 box: tile 1 ProductImage `three-quarter` 220×275 rotate -4° at (0, 40); tile 2 forest square 200×200 `rounded-card` with LeafBranch in cream/70 at (230, 0) rotate 3°; tile 3 beige square 180×180 with GingerSlice (ginger) at (300, 240) rotate -2°. No stickers, no badges.
- Row D (`mt-24`): VMV panel, full container, `bg-beige/40 rounded-panel p-14`, 3 columns split by vertical `charcoal/12` hairlines (not cards). Each: `h3` + body. Vision/Mission = block placeholders `[Vision Statement]`, `[Mission Statement]`. Values = `about.values[]` (brand personality words) as a Cormorant 500, 26px stacked list.
- Row E (`mt-16`): commitment strip, one line, border-top hairline, `pt-8`: `h3 about.commitment.heading` left (cols 1–4), cols 5–10 the 4 claims inline in `text-body font-semibold` separated by slice glyphs 14px, cols 11–12 arrow button → `#product`. No icons and no cards here, so the claims don't repeat the product band.

**768**: h2 full width. Media full width, aspect 16:10. Card `-mt-20 ml-12`, width `calc(100%-48px)`, p-10. Row C stacks (text, then collage scaled to 0.8). VMV becomes 1 column with horizontal hairlines between items. Commitment strip wraps in 2 lines.
**375**: media aspect 4:3, card `-mt-12 mx-4 p-6`. Collage: 2 tiles only (product + leaf), 160px wide each, overlapping. VMV p-6, 1 column.

### 4.3 #product
**A. Highlight** (white).
- **1440**: cols 1–6 visual. A beige "arch" `rounded-t-full bg-beige/60`, 480×580, centred, bottom-aligned with the frame. Inside it the ProductImage `front`, 400×500, `shadow-lift`, tilt + zoom-in. Cols 8–12 text: `h2 product.headline`, `product.description` `text-lead text-charcoal/75 mt-6`. Then the **pack equation** `mt-10`: `12 × 45 g` in Cormorant 500, 48px, ginger + `product.netWeightLabel` "Net weight 540 g" `text-body font-semibold`. Then spec list `<dl>` `mt-8`: 5 rows (Product name, Category, Packaging, Weight per pack, Total net weight), each `min-h-14 py-4 border-t border-charcoal/12`, `dt text-small text-charcoal/75`, `dd text-body font-semibold text-right`. Buttons `mt-10`: primary `product.ctaPrimary` → `#inquiry-form`; arrow `product.ctaSecondary` → `#product-gallery`.
- **768**: stacked, visual first: arch 400×480, frame 320×400. Spec list full width.
- **375**: arch 300×360, frame 240×300. Pack equation 40px. Buttons stacked full width.

**B. Feature band** (forest, scallop top + bottom, `data-surface="dark"`, `py-28` lg / `py-20` mobile).
- **1440**: cols 1–5 `h3` styled `text-h2 text-cream` (`features.headline`, "Quality You Can Recognize") + `features.lead` `text-cream/80 mt-6 max-w-[28rem]`. Left-aligned and sticky-free. Cols 7–12: 2×2 grid, gap 24. Card: `rounded-card border border-cream/20 p-8 min-h-[240px]`, icon 40px stroke 1.5 cream (drawn on), `h3 text-h3 text-cream mt-8`, `text-body text-cream/80 mt-3`.
- Icons (copied from lucide, ISC, as `motion.path` so `pathLength` animates): Premium Quality → `Gem`; No Added Preservatives → `FlaskConicalOff`; Gluten Free → `WheatOff`; Non GMO → `DnaOff`. No award/medal/badge-check icons (they imply certification).
- **768**: heading full width, 2×2 grid below (`mt-12`). **375**: 1 column, card p-6, `min-h-0`.

**C. Gallery** (`id="product-gallery"`, cream + paper).
- Header row: `h3 gallery.heading` left, `gallery.hint` `text-small text-charcoal/75` right (lg), below (<lg).
- **1440**: 4 columns, gap 24 (≈278px each). Thumb = button: a beige arc behind (half-circle, `bg-beige/60`, width 100% of the frame, height 50%, anchored to the bottom, ref-1) + frame 4:5 `bg-white rounded-card overflow-hidden` + caption `text-body font-semibold mt-4` ("Front view", "Side view", "Top view", "Three-quarter view").
- **768**: 4 columns, gap 16. **375**: 2×2, gap 16.
- **Lightbox**: `fixed inset-0 z-70 bg-charcoal/85` (no blur). Frame `max-h-[80svh] max-w-[960px] w-[min(92vw,960px)] bg-white rounded-card shadow-lift`, same `layoutId` as the thumb frame. Close 44×44 `bg-cream rounded-full` top-right (16px inset). Prev/next 48×48 cream circles centred on the left/right edges (lg); on <lg a bottom bar with prev · counter "2 / 4" · next. Caption + counter `text-small text-cream`. Keyboard ← → Esc, focus trap, focus returns to the thumb. Swipe: `drag="x"`, change slide if offset > 80px or velocity > 500. `role="dialog" aria-modal aria-label` = view label. Lenis stopped while open.

### 4.4 #story
Surface: beige + paper. Story is narrative, not a process: **no numbers**.

**1440**
- Header: `h2 story.headline` cols 1–9 (3 lines at 68px), `story.intro` `text-lead text-charcoal/80 max-w-measure mt-7`.
- Sticky area `mt-20`, 12-col:
  - Cols 1–6 **sticky visual**: `sticky top-[112px]`, height `min(640px, calc(100svh - 152px))`, `bg-cream rounded-panel overflow-hidden`. Shows one of 4 scenes (crossfade):
    1. The Inspiration → PlantationHills (3 ridges) + Farmer (right, 340 tall)
    2. The Ginger Experience → GingerRoot 360 + 3 GingerSlices
    3. Our Product Philosophy → RadialRings 420 + ProductImage `three-quarter` 240×300
    4. Our Commitment → LeafBranch 380 wrapped around a GingerSlice 140
    Bottom-left inside the panel: 4 dots (8px, active ginger, inactive charcoal/25), `aria-hidden`.
  - Cols 8–12 **4 blocks** (`story.blocks[]`): each `min-h-[75svh] flex flex-col justify-center`, `h3 text-h3` + `text-body` paragraphs, max 42ch. Inactive blocks opacity 0.35, active 1 (opacity transition 0.4s).
  - Progress rail: a 2px line `bg-charcoal/12` at the left edge of col 8 (−32px), ginger fill `scaleY` tied to block progress.
- Active block: `useInView` per block with `margin: "-45% 0px -45% 0px"`.

**768 / 375**: no sticky. Each block = scene panel (aspect 4:3, `rounded-card`, full width; max 560 at 768) + h3 + text, stacked, gap 72 (375: 56). No rail, no dots.

**Story → Contact transition** (`StoryToContact`, between the sections, `aria-hidden`, no focusable content):
- Wrapper `h-[140svh]` (lg) / `h-[110svh]` (<lg), `bg-beige`. Inner `sticky top-0 h-svh overflow-hidden grid place-items-center`.
- Optional line `story.closingLine` (e.g. PRD's "Bringing the Taste of Ginger to the World."; Sinta decides) centred `text-h2 max-w-narrow`. The only centred heading on the page.
- A circle 200px (mobile 160px): a `div rounded-full bg-ginger`, with the GingerSlice line-art (cream/50) as a sibling SVG on top. Starts 96px below the closing line.
- At full scale the screen is solid ginger = the Contact band colour, so the handover is seamless.

### 4.5 #contact
**A. Partnership band** (ginger, `data-surface="dark"`, `pt-32 pb-[248px]` lg / `pt-20 pb-[160px]` mobile, i.e. extra bottom room for the overlapping card).
- **1440**: cols 1–7: `h2 text-h2 text-white` (`contact.headline` "Let's Grow Together."), `contact.description` `text-lead text-white/85 mt-6 max-w-measure`, buttons `mt-10`: primary (dark tone = white bg, ginger text) `contact.ctaPartner` → `#inquiry-form` + focus; ghost dark `contact.ctaTeam` → `#contact-info`. Cols 9–12 decor: GingerSlice 420px, `cream/25` lines, bleeding 120px off the right edge (`overflow-hidden` on the section).
- 768/375: text only, decor 240px top-right at `cream/15`.

**B. Form area** (cream + paper, `pb-32`).
- **1440**: row `-mt-[120px]`, 12-col.
  - Cols 1–7 **form card** `id="inquiry-form"`: `bg-white rounded-card border border-beige shadow-soft p-12`. `h3 form.headline` ("Interested in Jawa Ginger Chews?"), `form.subheadline` `text-body text-charcoal/75 mt-3`, `form.requiredNote` `text-small mt-2`. Fields grid `mt-8`, 2 cols, gap-x 20, gap-y 24:
    - Full Name | Company Name
    - Email Address | Phone / WhatsApp
    - Country | Business Type (select: Distributor, Importer, Retailer, Wholesaler, Reseller, Other)
    - Inquiry Subject (full)
    - Message (full, textarea, 6 rows, `min-h-40`, counter `0 / 2000` `text-small text-charcoal/75` right-aligned)
    - Submit: primary md `form.submit` ("Send Business Inquiry"), left-aligned, `mt-8`; `form.privacyNote` `text-small text-charcoal/75` beside it (lg) / below (<lg).
    - Honeypot field visually hidden, `tabIndex={-1}`, `autoComplete="off"`.
  - Cols 8–12 **info panel** `id="contact-info"`: `bg-forest text-cream rounded-card p-10`, `h3 contact.info.heading`. 4 rows `mt-8`, gap 24: icon 20 stroke 1.5 beige (`MapPin`, `Mail`, `MessageCircle`, `AtSign` for social) + `dt text-small text-cream/70` + value `text-body font-semibold`. Real value → link (`mailto:`, `wa.me`, social URL). Null → dark placeholder chip, no link. Social links as text pills (`Instagram`, …), `h-9 px-4 rounded-full border border-cream/30`; no brand logos.
- **768**: form card full width `-mt-20 p-10`; info panel full width below `mt-6`; fields keep 2 cols.
- **375**: form card `-mt-16 p-6`, fields 1 col, gap-y 20, submit full width; info panel `p-6`.

**Field spec**
- Label always visible above: `text-small font-semibold text-charcoal mb-2`. Required: ginger `*` + `<span class="sr-only">required</span>`.
- Input/select: `h-13 px-4 rounded-field bg-white border border-charcoal/55 text-body`. Select: `appearance-none`, `ChevronDown` 18 at right-4. Placeholder text `charcoal/55`, used for examples only, never as the label.
- Hover: `border-charcoal/80`. Focus-visible: `border-forest outline-2 outline-forest outline-offset-2`.
- Error (validated on blur, all again on submit): `border-2 border-ginger`, message below `mt-2 text-small text-ginger` with `AlertCircle` 16, `aria-invalid` + `aria-describedby`. On a failed submit, focus the first invalid field. Ginger on white = 5.1:1, and the icon + text means colour is not the only signal. (There is no red in the palette, on purpose.)
- Server error: inline banner above the submit, `rounded-field border border-ginger bg-ginger/5 p-4 text-small`, `role="alert"`.
- Success: the form is replaced (AnimatePresence) by a success panel at the same card size: `CircleCheck`-style drawn check 56px forest, `h3 form.success.heading`, body, arrow button `form.success.again`. Focus moves to the heading (`tabIndex={-1}`). `aria-live="polite"`.

### 4.6 Footer (charcoal, `data-surface="dark"`)
- **1440** `pt-24 pb-10`. 12-col: cols 1–5 wordmark (Cormorant 600, 32px, cream) + `footer.description` `text-body text-cream/70 max-w-[22rem] mt-4`. Cols 6–7: section links (from `sections.ts`), `text-body text-cream/80`, hover cream + underline, stack gap 12. Cols 8–10: contact rows (dark placeholder chips when null). Cols 11–12: social text links / chips.
- Bottom row `mt-16 pt-6 border-t border-cream/12`, flex between: `© {currentYear} ` + `site.companyName` (chip `[Company Name]` if null) `text-small text-cream/60`; arrow button dark "Back to top" with `ArrowUp` → `#home`.
- **768**: 2 columns (brand full width on top, then links | contact, then social). **375**: 1 column, gap 40.
- No decoration in the footer.

---

## 5. Illustrations (`components/illustrations/*`)

**Style rules**
- Hand-feel line art, botanical-catalogue precision. Strokes: `stroke-width 1.5`, `vector-effect="non-scaling-stroke"` (always 1.5px at any size), `stroke-linecap/linejoin round`, `fill="none"` on lines.
- **Offset fill (signature detail):** each drawing has one flat fill shape duplicated from its silhouette, shifted **+4px x, +4px y**, behind the lines, like slightly misregistered print. Fills use palette tints only.
- Line colours: ginger items → `ginger`; leaves/hills → `forest`; farmer → `charcoal` at 85% opacity. Max 2 colours per drawing (line + offset fill).
- No gradients, no shadows, no filters, no outlines on text. Every illustration `aria-hidden="true"` and `focusable="false"`. Accept `className` for size/colour overrides (`currentColor` for line where noted).
- No packaging, no logos, no text inside illustrations.

| Component | viewBox | Description | Line | Offset fill |
|---|---|---|---|---|
| `GingerRoot` | 0 0 240 160 | Knobby rhizome, 4 lobes branching from a main body, 3–4 node rings (short curved strokes across lobes), 2 small sprout tips on top, a few skin-wrinkle ticks | ginger | beige/70 |
| `GingerSlice` | 0 0 120 120 | Cross-section: wobbly outer edge (r≈54, ±2 irregular), inner ring r≈40, ring of 16 dots (r 1.4) at r≈33, 10 short radial fibre strokes between r 12–28. Prop `variant="filled"`: disc filled ginger, lines cream/50 (transition) | ginger / currentColor | beige/60 |
| `SliceGlyph` | 0 0 24 24 | Simplified slice: edge + 8-dot ring, for separators | currentColor | none |
| `Leaf` | 0 0 80 160 | Long lanceolate ginger leaf, pointed tip, midrib + 6 pairs of parallel curved veins | forest | forest/12 |
| `LeafBranch` | 0 0 320 200 | Gently curved pseudostem with 5 alternate lanceolate leaves, decreasing in size toward the tip | forest / currentColor | forest/10 |
| `Farmer` | 0 0 280 360 | One standing figure, three-quarter view, natural proportions (head ≈ 1/7.5 of height), wide conical *caping* hat, long-sleeve shirt, trousers rolled to mid-calf, a woven basket on the hip holding 3 ginger roots, slight forward lean as if walking. Face = contour only: no eyes/mouth, no skin fill, no exaggerated features, gender-neutral. Dignified, not cute, not a caricature | charcoal/85 | hat beige/70, basket ginger/20 |
| `PlantationHills` | 0 0 1440 320, `preserveAspectRatio="xMidYMax slice"` | 3 ridges as separate `<g>` (far/mid/near, for parallax). Planting rows as dashed contour lines following each ridge, 2 small coconut palms on the far ridge, a cluster of ginger leaves on the near ridge | forest at 0.35 / 0.6 / 0.9 opacity per ridge | beige/40 on the near ridge only |
| `RadialRings` | 0 0 640 640 | Centre 320. Rings r 130 (dotted: r 2 dots every 8°), 180, 225 (wobbly slice edge, same language as GingerSlice), 270, 310. Dotted ring is its own `<g>` (it rotates) | beige; ring r 270 ginger/35; dots ginger/45 | none (the disc is a separate div) |
| Paper grain | 240×240 tile | See §3.10 | — | — |

---

## 6. Motion choreography

### 6.1 Tokens (`src/lib/motion.ts`)
```ts
export const ease = [0.22, 1, 0.36, 1] as const;        // all enters
export const easeInOut = [0.45, 0, 0.55, 1] as const;   // idle loops, transitions
export const dur = { fast: 0.2, base: 0.4, slow: 0.6, slower: 0.8 };
export const spring = {
  press: { type: "spring", stiffness: 400, damping: 25 },
  pill:  { type: "spring", stiffness: 380, damping: 32 },
  tilt:  { stiffness: 150, damping: 15, mass: 0.5 },
  progress: { stiffness: 120, damping: 24, restDelta: 0.001 },
};
export const stagger = { tight: 0.035, base: 0.08, loose: 0.1 };
export const viewportOnce = { once: true, amount: 0.3 } as const;
```
Animate only `transform` and `opacity`. Exits run at ~60% of the enter duration. `will-change: transform` only on scroll-linked layers.

### 6.2 Shared primitives
| Primitive | Values |
|---|---|
| `Reveal` | opacity 0→1, y 24→0, `dur.slow`, `ease`, `whileInView`, `viewportOnce`. Mobile y 16, 0.5s |
| `Stagger` | children `Reveal`, `staggerChildren: 0.08`, `delayChildren: 0.05` |
| `LineReveal` (all h1/h2) | split into words, each in `overflow-hidden` span with `pb-[0.08em]`; y "105%"→0, 0.7s, `ease`, stagger 0.035/word (cap total at 0.9s) |
| `Parallax` | `useScroll({ target, offset: ["start end", "end start"] })` → `y = useTransform(p, [0,1], [from, to])` |
| `ScrollZoom` | same target/offset → `scale = useTransform(p, [0,1], [from, to])` |
| `FloatIdle` | y [0,-6,0] (default amplitude 6px), 6s, `easeInOut`, infinite. Always on an inner wrapper, never the same node as a scroll transform |
| `TiltCard` | pointer → `rotateY = (x-0.5)*12`, `rotateX = -(y-0.5)*12` (max ±6°) through `useSpring(spring.tilt)`; parent `perspective: 1000px`; reset to 0 on leave. Only `(hover: hover) and (pointer: fine)` and lg+ |
| `Marquee` | base loop 40s per half-track (x 0 → -50%, linear). Speed multiplier = `useSpring(useVelocity(scrollY))`, \|v\| 0→2000 px/s mapped to 1→2.5×, always leftward |

### 6.3 Per element
**Hero load** (t = after hydration)
| Element | From → to | Duration | Delay |
|---|---|---|---|
| Disc + rings | opacity 0→1, scale 0.92→1 | 0.9 | 0 |
| Pack frame | **opacity stays 1**; scale 0.96→1, y 12→0 | 0.9 | 0 |
| h1 words | LineReveal | 0.7 | 0.1 + 0.035·i |
| Subheadline | opacity 0→1, y 16→0 | 0.6 | 0.45 |
| Buttons | opacity 0→1, y 16→0 | 0.6 | 0.55 |
| Product plate | opacity 0→1, y 16→0 | 0.6 | 0.6 |
| Slices, leaf, root | opacity 0→1, scale 0.8→1, rotate rest-10°→rest | 0.7 | 0.5 + 0.08·i |
| Marquee | opacity 0→1 | 0.6 | 0.8 |
Idle: pack FloatIdle 6px/6s; slices y ±10 + rotate ±8°, 7s / 8s / 9s, delays 0 / 1.2 / 2.4; dotted ring rotate 0→360, 120s linear.

**Hero scroll** (`useScroll({ target: hero, offset: ["start start", "end start"] })` → p)
| Layer | lg+ | <lg |
|---|---|---|
| Disc | scale [0,1]→[1, 1.15] | [1, 1.06] |
| Rings | scale [1, 1.12], y [0, 40] | scale [1, 1.05] |
| Back leaf (far) | y [0, -40] | hidden |
| Pack (camera pulls back) | scale [1, 0.9], y [0, 120] | scale [1, 0.95], y [0, 48] |
| Slices (mid) | y [0, -120] | y [0, -48] |
| Root (near) | y [0, -200], rotate [-12°, -4°] | y [0, -72] |
| Text column | y [0, -60], opacity p[0, 0.7]→[1, 0] | none |

**About**: media inner illustration ScrollZoom [1.15 → 1.0] (Ken Burns, offset `["start end","end start"]`); hills group y [-20, 20] (slower); farmer y [30, -30]; overlap card Parallax y [60, -60]; collage tiles y [40,-40], [80,-80], [20,-20] (rotations stay fixed). Mobile: zoom [1.08 → 1], all distances ×0.4. VMV columns Stagger, commitment strip Reveal.

**Product**: highlight frame ScrollZoom with offset `["start end", "center center"]` → scale [0.9, 1] (mobile [0.95, 1]); opacity stays 1. TiltCard on the frame (lg+). Arch: Parallax y [30, -30]. Feature band: heading LineReveal; cards Stagger 0.1, y 24; icon `pathLength` 0→1, 0.8s, `easeInOut`, delay = card delay + 0.2. Gallery thumbs Stagger 0.08; hover: image scale 1→1.06 (0.5s, `ease`) inside the clipped frame, arc scale 1→1.04. Lightbox: shared `layoutId` morph, spring `{ stiffness: 260, damping: 30 }`; overlay opacity 0→1, 0.3s (exit 0.2s); slide change x ±40→0 + opacity, 0.35s, direction-aware.

**Story**: header LineReveal. Scene crossfade (AnimatePresence `mode="sync"`): enter opacity 0→1 + scale 1.04→1, 0.6s; exit opacity→0, 0.35s. Inside the scene: farmer Parallax y [40, -40], hills y [20, -20] (target = story section). Rail fill `scaleY = scrollYProgress` of the blocks container, offset `["start center", "end center"]`, origin top. Block opacity 0.35↔1, 0.4s.

**Story → Contact** (`useScroll({ target: wrapper, offset: ["start start", "end end"] })` → p)
- Circle scale `useTransform(p, [0, 0.85], [1, 12], { ease: easeInOut })` (mobile 160px → 9). 200px × 12 = 2400px, which covers a 1920×1080 diagonal (2203px).
- Slice lines inside: opacity [0.2, 0.5] → [1, 0].
- Closing line: opacity [0, 0.3] → [1, 0], y [0, -40].
- p 0.85→1: screen held solid ginger, then the sticky releases into the Contact band.
- This is the one deliberate exception to the 1.0–1.15 zoom cap (planned in progres.md).

**Contact**: band h2 LineReveal; band text/buttons Reveal stagger 0.08. Form card + info panel Reveal as two blocks (y 40, stagger 0.1); fields don't animate individually. Error: field wrapper shake x [0,-6,6,-4,4,0], 0.4s, only on submit. Success: form exit opacity→0 + y -8 (0.25s), panel enter opacity + y 16→0 (0.4s), check `pathLength` 0→1 (0.6s, delay 0.15).

**Nav / scroll**: Lenis `{ duration: 1.1, easing: t => 1 - Math.pow(1 - t, 4), smoothWheel: true, syncTouch: false }`. `scrollToSection(id)` = `lenis.scrollTo(el, { offset: -72 | -64 })`; for form CTAs, focus the first field with `{ preventScroll: true }` in `onComplete`. Pill = `spring.pill`. Progress = `spring.progress`.

### 6.4 Mobile reduction (<1024px or `pointer: coarse`)
Parallax distances ×0.4 (values in the tables above), zoom ranges halved, TiltCard off, FloatIdle amplitude 4px, the hero back leaf and text-fade off, the Story sticky layout off, Lenis on touch off (native scrolling), Story→Contact wrapper 110svh.

### 6.5 `prefers-reduced-motion` (`useReducedMotion()` true)
- No Lenis (native anchor jumps, `scroll-behavior: auto`).
- Off: parallax, ScrollZoom, tilt, float, ring rotation.
- Marquee: static, a centred wrapping row (no duplicate track).
- Reveal / LineReveal → opacity 0→1, 0.3s, no y.
- Lightbox: fade only, no `layoutId` morph.
- Story scenes: opacity crossfade 0.2s.
- **Story → Contact:** the wrapper renders as the beige→ginger wave divider (height 48), no sticky.
- Nav pill moves with duration 0. Progress bar updates without the spring.
- Form shake → none (the error text is enough). Success check appears without drawing.

---

## 7. Anti-slop checklist (run per PR, at 375 / 768 / 1440)
1. Zero eyebrows: no small text above any heading, no uppercase + tracking anywhere (grep `uppercase`, `tracking-[`, `tracking-wide`).
2. Only the 6 hex values (and their opacity tints) appear in `src/`. Grep for `#` hex and `rgb(`: anything else is a bug. No red for errors.
3. Only `shadow-soft` and `shadow-lift`; no `shadow-lg/xl/2xl`, no `drop-shadow`, no `blur` filters, no glow. The only `backdrop-blur` is on the scrolled navbar.
4. No drawn package: every product image is a real photo or the labelled hatch frame.
5. Every unknown fact is a bracketed chip/block with `data-placeholder`; none of them is a link. `site.ts` null → no `<a>`.
6. Claims appear only as the 4 package claims + 12 × 45 g / 540 g. Grep the forbidden list in progres.md (lorem, testimonial, certified, halal, BPOM, award, since, healthy, cure, immunity).
7. Not a shop: no price, cart, shop, buy, sign-in, star rating, testimonial UI.
8. Compositions differ per chapter; the only centred heading is the Story closing line.
9. Contrast: ginger text only ≥24px on cream/beige; small text never lighter than charcoal/75 (cream/white) or /80 (beige); primary button label white.
10. Focus ring visible on every interactive element (forest on light, cream on dark); all targets ≥44×44; the hero pack never starts at opacity 0.
11. No emoji, no clipart 3D icons, no purple/blue gradient, no glassmorphism cards; icons are lucide line icons at stroke 1.5–1.75 only.
12. Reduced motion ON: the page is complete and readable, with no sticky dead-scroll.

---

## 8. Client update (2026-12-04): overrides earlier sections where they conflict

1. **Layout follows `docs/references/ref-1-client-chosen-layout.webp` closely** (the snack landing page). We keep its structure and rhythm, but not its colours, brand, prices, cart, sign-in or testimonials. Mapping:
   - ref hero (text left, product right) → **#home** uses the client photo `public/images/hero/hero-scene.jpg`.
   - ref "Why Choose" band with icons → the **forest feature band** (#product).
   - ref pink scalloped band with a big circle image + checklist → **#about intro**: scalloped band, large circle visual, checklist.
   - ref product grid with arcs behind each pack → the **gallery with arcs** (#product).
   - ref testimonials → **dropped** (no invented testimonials).
   - ref "Ready to…" CTA band → **partnership band** (#contact).
   - ref dark footer → footer.
2. **Hero = the client photo**, 1584×672. The sage backdrop with empty space on the left is meant for the headline. On desktop the photo is full-bleed with `object-cover` and `object-position: right center`, with the text block on the left over the empty sage area. On mobile the text sits on sage on top and the photo shows below it, cropped toward the right half (box + basket + hand). The photo is the LCP, so use `priority`/`preload`, never fade it in, and Ken Burns / parallax are transform-only and subtle.
3. **New token `sage` (#a0b89c) and `sage-light` (#adc0a8)**, sampled from the photo, are allowed **only in the hero** (and the navbar while it sits over the hero), so the photo blends seamlessly. Charcoal text on sage ≈ 7:1.
