# Jawa Ginger Chews: Company Profile Website

One-page company profile for **Jawa Ginger Chews** (premium soft ginger candy).

**Built with:**
- Next.js 16 (App Router) and TypeScript
- Tailwind CSS 4
- Motion (Framer Motion) for animation
- Lenis for smooth scrolling

The page has 5 chapters (`#home`, `#about`, `#product`, `#story`, `#contact`). Each navbar link smooth-scrolls to its chapter.

---

## Run locally

Install once:

```bash
npm install
```

Then start the dev server and open http://localhost:3000:

```bash
npm run dev
```

Other commands:
- `npm run build`: production build (run this before deploying)
- `npm run typecheck`: TypeScript check

Copy `.env.example` to `.env.local` when you need environment variables locally (see "Contact form" below).

---

## What to fill in before launch (placeholders)

Information that has not been provided yet is shown on the site as visible `[bracket]` placeholders, never as facts. A placeholder is never a link.

| What | Where |
|---|---|
| Official company name, address, email, WhatsApp number, social media URLs, logo | `src/config/site.ts` (every field marked `CLIENT:`) |
| Company overview, vision, mission | `src/content/en.ts` → `about.company.overview`, `about.vision.text`, `about.mission.items` (replace `null`) |
| Real product photos (front, side, top, three-quarter) | Put the files in `public/images/product/`, then set `src`, `width` and `height` in `src/config/product-images.ts` |
| Hero photo | `public/images/hero/hero-scene.jpg` (replace the file with the same name; the size is set in `src/components/sections/home/HomeChapter.tsx`) |
| Contact form destination | the `INQUIRY_WEBHOOK_URL` environment variable (see below) |

Behaviour once filled in:
- As soon as a value in `site.ts` is filled in, it appears automatically in the footer, the contact panel, the WhatsApp button and the SEO structured data.
- The WhatsApp number must be **digits only with the country code**, e.g. `6281234567890`.

### ⚠️ Open items from the review
- The current hero photo shows **HALAL and BPOM marks** and some unreadable text on the box. The PRD does not mention these certifications. Before launch, confirm that the certifications are real and approved, or replace the photo with the real packaging photo.
- The box in the photo says "45 g", but the PRD says one box is 12 packs × 45 g = 540 g. Confirm which is correct.

---

## Contact form

The form posts to `/api/inquiry`. That route validates the input on the server, has a honeypot field, and applies a basic rate limit. It then forwards the inquiry as JSON to a webhook:

```
POST <INQUIRY_WEBHOOK_URL>
{ "fields": { fullName, companyName, email, phone, country, businessType, subject, message },
  "submittedAt": "...", "source": "website" }
```

Any service that accepts a JSON webhook works, for example Formspree, Make, Zapier, n8n or Google Apps Script. Common setups:
- **Email:** Formspree, or Make/Zapier with an email step.
- **Google Sheets:** Make/Zapier, or Apps Script.

| `INQUIRY_WEBHOOK_URL` | Development | Production |
|---|---|---|
| empty | inquiry is printed in the terminal, form shows success | form shows an honest error ("could not be sent") |
| set | forwarded to the webhook | forwarded to the webhook |

---

## Editing content

- All website copy lives in `src/content/en.ts`. Components never hard-code text.
- All company facts live in `src/config/site.ts`.
- Colours and fonts are tokens in `src/app/globals.css` (`@theme`). The design rules are in `docs/design-spec.md`.

### Adding Indonesian (second language)
1. Copy `src/content/en.ts` to `src/content/id.ts`, translate the strings and keep the same keys. The `Dictionary` type will flag any key that is missing.
2. Add `"id"` to `locales` in `src/i18n/config.ts` and return `id` from `src/i18n/get-dictionary.ts`.
3. Add a locale route (e.g. `app/[locale]/`) or a language switcher. The structure is ready; the routing is not built yet.

---

## Deploy to Vercel

1. Push this folder to a GitHub repository. `.env*` files are git-ignored, except `.env.example`.
2. On vercel.com, go to **Add New → Project** and import the repository. The framework is detected as Next.js, so no build settings need changing.
3. In **Environment Variables**, set:
   - `INQUIRY_WEBHOOK_URL`: your webhook URL (required for the form to work in production).
   - `NEXT_PUBLIC_SITE_URL` (optional): `https://<your-project>.vercel.app`, or your own domain later. Without it, the Vercel production URL is used automatically.
4. Click **Deploy**. The site goes live at `https://<your-project>.vercel.app`.
5. After that, every push to `main` redeploys automatically, and other branches get preview URLs.
6. Custom domain: Vercel → Project → Settings → Domains.

---

## Project docs

| File | What it is |
|---|---|
| `progres.md` | Roadmap, decisions, motion plan, anti-slop rules |
| `docs/PRD.md` | Original requirements |
| `docs/design-spec.md` | Tokens, layouts, motion values, client update (§8) |
| `docs/tasks.md` | Team task board |
| `docs/qa-report.md` | QA findings |
| `CLAUDE.md` | Rules for continuing development with Claude Code |
