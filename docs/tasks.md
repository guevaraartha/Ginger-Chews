# TASK BOARD — Jawa Ginger Chews (One-Page)

> Dikelola Nadia (PM). Yang dispatch agent: Claude (orchestrator). Mulai: 2026-12-04.
> Sumber kebenaran: `progres.md` > `docs/PRD.md` > `docs/references/*`. Kalau bentrok, `progres.md` yang menang.
> Status: **Todo / In progress / Done**. Update board tiap task selesai.

## Aturan main
1. **1 file = 1 owner per wave.** Nggak ada dua orang ngedit file yang sama di wave yang sama. Kalau file pindah owner di wave berikutnya, ditulis jelas di kolom file ("ambil alih").
2. Butuh ubah file punya orang lain? Jangan diedit. Catat di laporan, nanti Claude yang ngatur.
3. Berlaku buat semua task: aturan anti-slop di `progres.md` (tanpa eyebrow, tanpa lorem, nggak ngarang klaim/sertifikasi/testimoni, palet cuma 6 warna, placeholder bertanda jelas, nggak ada `href="#"` kosong).
4. Tiap task UI dicek visual di **375 / 768 / 1440px** sebelum ditandai Done.

## Kontrak antar-owner (biar wave paralel nggak tabrakan)
| Kontrak | Sumber tunggal | Dipakai oleh |
|---|---|---|
| ID + label 5 bab (`home`, `about`, `product`, `story`, `contact`) | `src/lib/sections.ts` (Bima #1, W2) | Navbar, DotNav, Footer, semua section |
| Semua copy | `src/content/en.ts` (Sinta, W1) | Semua komponen. Nggak boleh hardcode teks |
| Info perusahaan / WA / sosmed (null = placeholder) | `src/config/site.ts` (Bima #1, W2) | Footer, WhatsAppButton, Contact, JSON-LD |
| Preset motion (easing, durasi, variants) | `src/lib/motion.ts` (Bima #1, W2) | Semua komponen motion |
| Token visual, spacing, tipografi | `docs/design-spec.md` (Laras, W1) | Semua Builder |
| Field pertama form punya `id="fullName"` | `src/components/contact/*` (Bima #3, W3) | CTA "Become Our Partner" (Bima #1) buat fokus ke field |

---

> **Status 2026-12-04:** Wave 1–6 udah **Done**, `npm run build` lolos. Tinggal Wave 7 (deploy), yang nunggu akun user dan keputusan tujuan form.
> Ada perubahan dari klien di tengah build: layout ngikutin `docs/references/ref-1-client-chosen-layout.webp`, hero pakai `public/images/hero/hero-scene.jpg`, dan ada warna `sage` khusus hero (`docs/design-spec.md` §8).

## Wave 1 — Fondasi dokumen & setup (paralel)
| Task | Owner | File | Acceptance criteria | Status |
|---|---|---|---|---|
| Setup project + deps | Claude | `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore`, `.env.example`, `CLAUDE.md` | Next.js App Router + TS + Tailwind + `src/` + alias `@/*`. Terpasang `motion`, `lenis`, `lucide-react`, `clsx`, `tailwind-merge`. `.env.example` isinya `NEXT_PUBLIC_SITE_URL`, `INQUIRY_WEBHOOK_URL`. `.env*` (kecuali example) di-ignore. `CLAUDE.md` berisi ringkasan, palet, font, aturan anti-slop, struktur, perintah | Done |
| Design spec | Laras | `docs/design-spec.md` | Token warna (cuma 6 palet), skala tipografi display/h2/h3/body/small tanpa eyebrow, spacing `py-24 md:py-32` + `max-w-7xl`, komposisi tiap bab beda (split/band/kolase/sticky/grid), spek hero, band, gallery, form, footer, breakpoint mobile | Done (+ §8 update klien, ada `sage` khusus hero) |
| Copy Inggris | Sinta | `src/content/en.ts` | Semua copy 5 bab + nav + footer + form (label, error, sukses/gagal) + alt text + meta SEO. Klaim produk HANYA 4 klaim kemasan + 12×45g + 540g. Info belum ada = `[Placeholder]`. Struktur siap ditambah `id.ts` | Done |
| Task board | Nadia | `docs/tasks.md` | Semua wave, owner, file, AC, dan status tercatat, tanpa file bentrok | Done |

## Wave 2 — Design system & ilustrasi (paralel)
| Task | Owner | File | Acceptance criteria | Status |
|---|---|---|---|---|
| Foundation | Bima #1 | `src/app/layout.tsx`, `src/app/globals.css`, `src/lib/{motion,utils,sections}.ts`, `src/config/site.ts`, `src/i18n/*`, `src/components/ui/*`, `src/components/motion/*`, `src/components/layout/SmoothScroll.tsx`, `src/components/product/ProductImage.tsx` | Token warna + font (Cormorant Garamond + Manrope via `next/font`) di `@theme`, tekstur kertas halus. UI: Button (primary/secondary/ghost/arrow), Container, Section, SectionHeading, Placeholder, Divider. Motion: Reveal, Stagger, LineReveal, Parallax, ScrollZoom, FloatIdle, TiltCard, Marquee. Lenis + `scrollToSection(id)` dengan offset navbar. `useReducedMotion` + deteksi mobile buat nurunin intensitas. `ProductImage`: kalau foto ada pakai `next/image`, kalau belum tampil bingkai placeholder berlabel (mis. `Product photo — Front view`). Animasi cuma `transform`/`opacity` | Done |
| Ilustrasi SVG | Laras | `src/components/illustrations/*` | GingerRoot, GingerSlice, Leaf, Farmer, PlantationHills, RadialRings. Line-art, cuma pakai warna palet, ringan, dekoratif (`aria-hidden`). Bukan desain kemasan | Done |

## Wave 3 — Bab & navigasi (paralel, skill `motion-framer`)
| Task | Owner | File | Acceptance criteria | Status |
|---|---|---|---|---|
| Navigasi + Bab 01 Home | Bima #1 | `src/components/layout/{Navbar,MobileMenu,DotNav,ScrollProgress,Footer,WhatsAppButton}.tsx`, `src/components/sections/home/*` | Navbar: logo, 5 menu, CTA "Become Our Partner" (scroll ke `#contact` + fokus `#fullName`), sliding pill `layoutId`, progress bar ginger, transparan lalu cream blur (nggak disembunyikan), scrollspy + URL hash. Mobile menu full-screen, stagger, tutup dulu baru scroll, Esc, fokus terkunci. Dot nav desktop. Skip-to-content. Footer Charcoal + copyright otomatis. WA melayang (nomor null → ke `#contact`). Home: headline line reveal, 2 CTA, kemasan besar + ring + float, parallax, zoom out saat scroll, marquee 4 klaim. Foto hero (LCP) langsung tampil. **Tes 5 detik:** pengunjung langsung tahu nama produk, bentuk kemasan, kategori | Done (hero pakai foto klien) |
| Bab 02 About + Bab 03 Product + Gallery | Bima #2 | `src/components/sections/about/*`, `src/components/sections/product/*`, `src/components/product/ProductGallery.tsx` | About: headline + visual Ken Burns 1.15→1.0 + kotak teks overlap, Company/Vision/Mission placeholder, Values dari brand personality, Quality cuma 4 klaim. Product: spek (Name, Category, 12 Packs, 45g/pack, 540g), zoom in saat masuk, tilt 3D cuma desktop, band Forest Green 4 fitur (ikon draw + stagger). Gallery 4 sudut, lightbox `layoutId`, keyboard ← → Esc, swipe mobile, alt text, `object-contain` nggak terdistorsi | Done |
| Bab 04 Story + Bab 05 Contact + form + API | Bima #3 | `src/components/sections/story/*`, `src/components/sections/contact/*`, `src/components/contact/*`, `src/lib/validation.ts`, `src/app/api/inquiry/route.ts` | Story: sticky scroll 4 cerita (Inspiration, Ginger Experience, Philosophy, Commitment), parallax ilustrasi, narasi identitas & rasa (bukan sejarah/proses produksi), transisi lingkaran zoom ke Contact. Contact: form 8 field sesuai PRD, validasi bareng client+server, honeypot, batas panjang. `/api/inquiry` → `INQUIRY_WEBHOOK_URL`; kalau env kosong: log di server + respons jujur (jangan pura-pura sukses). State loading/sukses/gagal beranimasi. Info kontak dari `site.ts`, placeholder nggak jadi link rusak | Done |

## Wave 4 — Integrasi & SEO
| Task | Owner | File | Acceptance criteria | Status |
|---|---|---|---|---|
| Integrasi + SEO + build | Claude | `src/app/page.tsx`, `src/app/layout.tsx` (ambil alih dari Bima #1, cuma buat metadata), `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.*`, `src/app/icon.*`, `src/lib/seo.ts` | Rakit 5 bab sesuai urutan. Ada title, description, canonical, OG, Twitter card, `metadataBase`. JSON-LD `Organization` (field placeholder di-skip) + `Product`. Keyword masuk secara natural. Cuma 1 `h1`, tiap bab `<section id aria-labelledby>` + `h2`. `next/image` + `sizes`, hero `priority`. `npm run build` bersih, dicek di browser | Done |

## Wave 5 — Review (paralel)
| Task | Owner | File | Acceptance criteria | Status |
|---|---|---|---|---|
| QA browser | Tiara | `docs/qa-report.md` | Responsif di 375/414/768/1024/1440/1920. Semua menu/CTA ke bab yang benar, nggak ada `href="#"`. Form: validasi, sukses, gagal, env kosong. Keyboard-only + focus ring. Reduce motion ON tetap rapi. Grep kata terlarang (lorem, testimonial, certified, halal, BPOM, award, since, healthy, cure, immunity). Nggak ada eyebrow. Target Lighthouse mobile: Perf ≥ 90, SEO ≥ 95, A11y ≥ 95. Bug dikasih severity + langkah reproduksi | Done (Lighthouse belum diukur, ukur di URL live) |
| Security review form + API | Reza | — (laporan ke Claude, nggak edit kode) | Cek validasi server, honeypot, batas panjang, rate limit, error leak, URL webhook nggak bocor ke client, header | Done (0 critical/high) |
| Code review | Raka | — (laporan ke Claude, nggak edit kode) | Struktur sesuai `progres.md`, client component kecil, copy/config nggak di-hardcode, motion cuma `transform`/`opacity`, nggak ada duplikasi, temuan diprioritaskan | Done (0 blocker, 3 major) |

## Wave 6 — Fix & polish
| Task | Owner | File | Acceptance criteria | Status |
|---|---|---|---|---|
| Fix temuan + unslop pass + README | Claude | File mana pun yang kena temuan, plus `README.md` | Semua temuan High/Medium dari Tiara, Reza, Raka beres atau dicatat alasannya. Pass skill `unslop`. README berisi cara run, ganti foto, isi `site.ts`, set webhook, tambah bahasa Indonesia, daftar placeholder. Build bersih | Done (security headers + CSP, rate limit, honeypot, 3 major Raka, 1 spacing di-snap) |
| Update progres | Nadia | `progres.md`, `docs/tasks.md` | Checkbox fase 0–11 sesuai kondisi nyata, log progres diisi, open items masih ter-track | Done |

## Wave 7 — Deploy (dikerjain user, dipandu)
| Task | Owner | File | Acceptance criteria | Status |
|---|---|---|---|---|
| GitHub + Vercel | User (dipandu Claude) | — | Repo ter-push ke `main`. Vercel import repo, env `NEXT_PUBLIC_SITE_URL` + `INQUIRY_WEBHOOK_URL` di-set. Tes live di desktop + HP: form, gallery, OG preview di WhatsApp. Push ke `main` = auto deploy. **Syarat:** tujuan form sudah diputusin | Todo |

## Nggak dilibatkan kali ini
| Siapa | Alasan |
|---|---|
| Fikri (Database) | Nggak ada database. Inquiry diterusin ke webhook |
| Dimas (Researcher) | Nggak perlu riset. PRD + referensi udah cukup |
| Arya (Architect) | Arsitektur udah dikunci di `progres.md`. Keputusan teknis dipegang Raka |

---

## Open items buat klien
| # | Item | Dibutuhkan sebelum | Sementara pakai |
|---|---|---|---|
| 1 | **Foto hero ada logo HALAL + BPOM dan teks kemasan berantakan** (kayak hasil AI). Konfirmasi foto asli dan sertifikasinya memang ada, atau ganti fotonya | **Go-live publik** | `hero-scene.jpg` apa adanya |
| 2 | **Kotak di foto tulisannya 45 g, padahal PRD 540 g per box.** Konfirmasi mana yang benar | **Go-live publik** | Copy tetap ikut PRD (12 × 45 g, 540 g) |
| 3 | Foto hero resolusi lebih tinggi (lebar ≥ 2000–3200 px). Sekarang 1584 px | Go-live publik | Foto yang ada sekarang |
| 4 | Tujuan form buat `INQUIRY_WEBHOOK_URL` (email / Google Sheets / Formspree / lainnya). Kalau Google Sheets: pasang guard formula-injection dari Reza di sisi sheet | **Wave 7 (deploy)** | Env kosong, server log + respons jujur |
| 5 | Info perusahaan (nama, overview, vision, mission, alamat, email), logo, nomor WhatsApp, sosmed → `src/config/site.ts`. Foto produk asli 4 sudut | Fase 14 | Placeholder berlabel. Tombol WA scroll ke `#contact` |
| 6 | Satu baris privacy notice di form + halaman privacy policy (UU PDP) | Go-live publik | Belum ada |

## Sisa minor (nggak ngeblok)
- ESLint belum dikonfigurasi
- Unit test buat `src/lib/validation.ts` belum ditulis
- Sinkronisasi rAF Lenis dan motion perlu dicek di HP beneran
- Belum ada git repo, jadi belum ada commit sama sekali (bakal dibikin di Wave 7)

## Log
| Tanggal | Catatan |
|---|---|
| 2026-12-04 | Board dibuat. Wave 1 jalan. Aset pakai placeholder, form pakai webhook generik, `docs/PRD.md` udah ada |
| 2026-12-04 | Wave 1–6 Done, build lolos. Ada perubahan layout/hero dari klien. Wave 7 nunggu user. 6 open items klien dicatat |
