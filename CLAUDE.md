# Jawa Ginger Chews: One-Page Company Profile

Premium company-profile website for **Jawa Ginger Chews** (soft ginger candy). Goals: brand credibility, product showcase, B2B inquiries (distributors, importers, retailers, wholesalers, resellers). **Not an online shop.**

## Read before working
1. `progres.md`: roadmap, decisions, motion plan, anti-slop rules. **Wins over the PRD on conflicts.**
2. `docs/PRD.md`: original requirements and verbatim copy.
3. `docs/design-spec.md`: tokens, layouts, motion values.
4. `docs/references/`: visual references (take layout energy only, never their colours or brands).

## Stack
- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS v4: tokens live in `src/app/globals.css` (`@theme`), and there is no `tailwind.config`
- `motion` for animation, imported from `motion/react` (use the motion-framer skill)
- `lenis` for smooth scroll, `lucide-react` for icons, `clsx` + `tailwind-merge` via `cn()`

## Commands
- `npm run dev`: dev server (http://localhost:3000)
- `npm run build`: production build (must pass before any hand-off)
- `npm run typecheck`: `tsc --noEmit`

## Structure
```
src/
  app/            layout.tsx, page.tsx (one page), api/inquiry/route.ts, sitemap.ts, robots.ts
  components/
    layout/       Navbar, MobileMenu, DotNav, ScrollProgress, Footer, WhatsAppButton, SmoothScroll
    sections/     home/, about/, product/, story/, contact/
    motion/       reusable motion primitives (Reveal, Parallax, ScrollZoom, …)
    ui/           Button, Container, Section, SectionHeading, Placeholder, …
    illustrations/ line-art SVG components
    product/      ProductImage, ProductGallery
    contact/      InquiryForm
  config/site.ts  ALL company facts (null = not provided yet → rendered as placeholder)
  content/en.ts   ALL website copy (English). Indonesian goes in content/id.ts later
  i18n/           locale config + getDictionary
  lib/            motion.ts (presets), sections.ts (chapter registry), utils.ts, validation.ts
public/images/product/  real product photos go here (front, side, top, three-quarter, hero)
```

## Page = 5 chapters
`#home` → `#about` → `#product` → `#story` → `#contact`, then the footer. The navbar links smooth-scroll (Lenis) to chapters. The chapter registry is `src/lib/sections.ts`.

## Non-negotiable rules
- **Never invent facts**: no company history, founding year, production process, ingredient sourcing, certifications (Halal/BPOM/ISO), awards, customer numbers, health claims, composition or testimonials.
- **Product claims only**: Premium Quality, No Added Preservatives, Gluten Free, Non GMO, 12 packs × 45 g per box, net weight 540 g.
- **No drawn packaging.** Product visuals are the real photos. Until they exist, use the labelled `ProductImage` placeholder frame.
- Unknown company info is `null` in `site.ts` and renders as a visible placeholder chip. A null link is never an `<a>`, so there are no broken links.
- **Palette only**: cream `#F4EBDD`, ginger `#9A6037`, forest `#344B35`, beige `#DCC7A5`, charcoal `#292820`, white. Fonts: Cormorant Garamond (headings) and Manrope (body).
- **No eyebrows** (small uppercase labels above headings). No emoji, purple/blue gradients, glassmorphism, glows or heavy shadows.
- Copy comes from `content/en.ts` and is never hard-coded in components.
- Motion: animate only `transform`/`opacity`, respect `useReducedMotion`, tone effects down on mobile, and never fade in the hero product image (LCP).
- Server components by default. Motion and interactive pieces are small `"use client"` components.
- Every image has meaningful `alt` text. One `h1` on the page, each chapter is a `<section id aria-labelledby>` with an `h2`.
- Check visually at 375 / 768 / 1440 px before calling a task done.
