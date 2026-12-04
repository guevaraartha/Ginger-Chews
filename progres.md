# PROGRES — Jawa Ginger Chews (One-Page Company Profile)

> Roadmap step-by-step dari nol sampai live di `*.vercel.app`.
> Dibangun dulu di sini, nanti foldernya dipindah & dilanjut di VS Code / Claude Code terminal.
> Centang `[x]` tiap task selesai. Satu fase = satu commit.

---

## 📌 Keputusan

| Item | Keputusan |
|---|---|
| Bentuk | **One-page**: 5 menu navbar = 5 bab, klik → smooth scroll ke bab |
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind CSS |
| Motion | `motion` (Framer Motion, import `motion/react`) + **Lenis** untuk smooth scroll |
| Font | Cormorant Garamond (heading) + Manrope (body) via `next/font` |
| Icon | `lucide-react` (line, tipis) |
| Form | Route Handler `/api/inquiry` → webhook dari `.env` |
| Bahasa | Inggris; struktur i18n siap untuk Indonesia |
| Hosting | Vercel (GitHub → auto deploy) |
| Sumber kebenaran | `docs/PRD.md` + `docs/references/*` + file ini |
| Layout (update klien 2026-12-04) | Ngikutin `docs/references/ref-1-client-chosen-layout.webp`. Detailnya di `docs/design-spec.md` §8 |
| Hero (update klien 2026-12-04) | Foto klien `public/images/hero/hero-scene.jpg` (1584×672) |

**Status:**

- [x] Fase 0 — Persiapan aset *(sepakat pakai placeholder dulu, aset asli masih ditunggu)*
- [x] Fase 1 — Setup project & CLAUDE.md
- [x] Fase 2 — Design system & ilustrasi
- [x] Fase 3 — Fondasi motion & smooth scroll
- [x] Fase 4 — Navbar, mobile menu, footer, WhatsApp
- [x] Fase 5 — Bab 01 Home
- [x] Fase 6 — Bab 02 About
- [x] Fase 7 — Bab 03 Product + Gallery
- [x] Fase 8 — Bab 04 Story
- [x] Fase 9 — Bab 05 Contact + form
- [x] Fase 10 — SEO & performa *(Lighthouse belum diukur)*
- [x] Fase 11 — QA & audit anti-slop
- [ ] Fase 12 — GitHub *(butuh akun user)*
- [ ] Fase 13 — Deploy Vercel *(butuh akun user + tujuan form)*
- [ ] Fase 14 — Pasca-launch

> **Belum di-commit sama sekali:** folder ini belum jadi git repo, jadi semua item "Commit" di bawah masih kosong. Pas Fase 12, bikin satu commit awal aja (atau dipecah per fase kalau mau).

### Open items buat klien (wajib dicek sebelum go-live)
1. **Foto hero ada logo HALAL + BPOM dan teks kemasan yang berantakan** (kayak hasil AI). Ini bentrok sama aturan anti-slop no. 2 & 4. Konfirmasi fotonya asli dan sertifikasinya memang ada, atau ganti fotonya.
2. **Kotak di foto tulisannya 45 g**, padahal PRD bilang 540 g per box (45 g itu per pack). Konfirmasi foto mana yang benar.
3. Foto hero resolusi lebih tinggi (lebar ≥ 2000–3200 px). Sekarang baru 1584 px.
4. Tujuan form buat `INQUIRY_WEBHOOK_URL` (email / Google Sheets / Formspree / lainnya). Kalau pakai Google Sheets, pasang guard formula-injection dari Reza di sisi sheet.
5. Info perusahaan, logo, nomor WhatsApp, sosmed → `src/config/site.ts`. Foto produk asli 4 sudut.
6. Satu baris privacy notice di form + halaman privacy policy (UU PDP).

### Sisa minor (nggak ngeblok)
- ESLint belum dikonfigurasi
- Unit test buat `src/lib/validation.ts` belum ditulis
- Sinkronisasi rAF Lenis dan motion perlu dicek di HP beneran

---

## 🗺️ Struktur Halaman (One-Page)

| Menu navbar | Anchor | Isi (dirangkum dari 5 halaman PRD) |
|---|---|---|
| Home | `#home` | Hero (kemasan besar + ring radial + jahe) → marquee 4 klaim kemasan |
| About Us | `#about` | "Rooted in Nature, Crafted for Every Moment." → About Company → Vision / Mission / Values ringkas (placeholder) |
| Our Product | `#product` | "Meet Jawa Ginger Chews" + spek → band "Quality You Can Recognize" (4 fitur) → gallery 4 sudut + lightbox |
| Our Story | `#story` | "From the Richness of Ginger…" → sticky scroll 4 cerita: Inspiration, Ginger Experience, Philosophy, Commitment |
| Contact | `#contact` | "Let's Grow Together." → form inquiry + info kontak |
| — | — | Footer |

CTA **"Become Our Partner"** (navbar & hero) → scroll ke `#contact` + fokus ke field pertama form.

---

## 🎨 Arah Desain: "Premium Playful"

Ambil **struktur & energi** dari referensi (`docs/references/`), render dengan **palet + tipografi PRD**.

### ✅ Diambil dari referensi
| Pola referensi | Jadi |
|---|---|
| Hero kemasan besar + ring radial di belakang (ref-1) | Hero: foto kemasan asli + ring konsentris beige/ginger + irisan jahe melayang |
| Band warna full-width "Why Choose" + ikon (ref-1) | Band **Forest Green** 4 fitur kemasan, ikon line cream |
| Divider scallop/gelombang (ref-1) | Divider organik halus cream ↔ beige |
| Deretan permen sebagai pemisah (ref-2) | Marquee: `Premium Quality ✦ No Added Preservatives ✦ Gluten Free ✦ Non GMO` |
| Card dengan arc di belakang gambar (ref-1) | Thumbnail gallery 4 sudut dengan arc beige |
| Kolase foto miring (ref-2) | Kolase visual di About/Story |
| Foto besar + kotak caption overlap (ref-2) | Brand intro di About |
| CTA band gelap + footer gelap (keduanya) | Contact band Ginger Brown/Charcoal + footer Charcoal |

### ❌ Tidak diambil
- Harga, Add to Cart, Shop Now, Sign In, keranjang (bukan toko online)
- Testimoni customer (ngarang fakta)
- Grid 6 varian (produk cuma 1)
- Warna neon/pink/kuning stabilo, emoji, font kartun
- **Eyebrow** (label kecil uppercase di atas judul, mis. "01 — ABOUT"), **tidak dipakai sama sekali**

### Palet (jangan tambah warna lain)
| Token | Hex | Pemakaian |
|---|---|---|
| `cream` | `#F4EBDD` | background utama |
| `ginger` | `#9A6037` | aksen, CTA utama, progress bar |
| `forest` | `#344B35` | band fitur, CTA sekunder |
| `beige` | `#DCC7A5` | ring, arc, border, divider |
| `charcoal` | `#292820` | teks, footer |
| `white` | `#FFFFFF` | card, form |
| `sage` / `sage-light` | `#A0B89C` / `#ADC0A8` | **Pengecualian, cuma buat hero** (plus navbar selama masih di atas hero). Warnanya diambil dari foto klien biar nyatu. Lihat `docs/design-spec.md` §8 |

---

## 🎬 Rencana Motion

### Navigasi
1. **Smooth scroll Lenis**: offset tinggi navbar; reduce-motion → lompat langsung
2. **Sliding pill**: background menu aktif pindah mengikuti bab yang terlihat (scrollspy + `layoutId`)
3. **Scroll progress bar**: garis ginger tipis di bawah navbar (`useScroll` + `useSpring` → `scaleX`)
4. **Navbar**: transparan di hero → cream blur + shrink + shadow halus setelah scroll. **Tidak disembunyikan.**
5. **URL hash** ikut update (`/#product`) tanpa lompat, link bisa di-share
6. **Mobile menu**: full-screen, link stagger; tap → panel tutup dulu, baru scroll
7. **Dot navigation** kanan layar (desktop): 5 titik sinkron bab aktif

### Zoom in / zoom out
- **Hero**: saat scroll, kemasan zoom out + turun pelan, background zoom in (efek kamera mundur)
- **About**: foto besar scale 1.15 → 1.0 mengikuti scroll (Ken Burns)
- **Product**: kemasan zoom in saat masuk layar; hover thumbnail = zoom halus di dalam bingkai
- **Gallery**: thumbnail → lightbox membesar mulus (`layoutId`), tutup = mengecil balik
- **Story → Contact**: lingkaran beige/irisan jahe zoom membesar menutup layar → jadi background Contact

### Parallax
- **Hero**: layer jahe, daun, ring beda kecepatan (kedalaman)
- **About & Story**: foto vs teks beda kecepatan; ilustrasi kebun/petani background lebih lambat
- **Kolase**: tiap foto punya kecepatan sendiri
- **Marquee**: kecepatan naik sedikit saat scroll cepat

### Lainnya
- Headline reveal per baris (mask)
- Story: visual sticky kiri, 4 cerita ganti satu-satu di kanan
- Kemasan tilt 3D ikut kursor (desktop saja)
- Ikon fitur "tergambar" (`pathLength`), kartu fitur stagger
- Tombol: hover scale 1.03 + panah geser, tap 0.97 (spring)
- Form: error shake kecil, sukses animasi centang (`AnimatePresence`)

### Aturan teknis
- Animasikan **hanya** `transform` & `opacity`
- Reveal pakai `whileInView` + `viewport={{ once: true }}`
- Durasi 0.4–0.8s, easing `[0.22, 1, 0.36, 1]`, stagger 0.06–0.12s
- Intensitas halus: zoom 1.0–1.15, parallax kecil
- **Mobile**: parallax & zoom dikurangi, tilt mati
- **`useReducedMotion`**: efek berat mati, cuma fade
- **Foto hero (LCP) langsung tampil**, tidak mulai dari `opacity: 0`
- Semua preset di `src/lib/motion.ts`; komponen motion = client component kecil

---

## 🚫 Aturan Anti-AI-Slop

1. Tidak ada lorem ipsum. Copy dari PRD; info belum ada = placeholder bertanda jelas (`[Company Address]`)
2. Tidak mengarang: sejarah, tahun berdiri, angka customer, sertifikasi (Halal/BPOM/ISO), penghargaan, komposisi, klaim kesehatan, testimoni
3. Klaim produk HANYA: Premium Quality, No Added Preservatives, Gluten Free, Non GMO, 12 packs × 45g, Net Weight 540g
4. Tidak membuat desain kemasan. Foto asli; belum ada = bingkai placeholder berlabel `Product photo — Front view`
5. Tidak ada: eyebrow, gradient ungu/biru generik, glassmorphism, emoji di UI, ikon clipart 3D, shadow tebal di semua card, semua teks center
6. Placeholder tidak boleh jadi broken link (WA/email/sosmed null → bukan `<a>` / ke `#contact`)
7. Info perusahaan di `src/config/site.ts`; semua copy di `src/content/en.ts`
8. Spacing konsisten: section `py-24 md:py-32`, container `max-w-7xl`
9. Komposisi tiap bab berbeda (split, band, kolase, sticky, grid). Jangan "judul tengah + 3 card" berulang
10. Tiap fase dicek visual di 375 / 768 / 1440px sebelum commit

---

## FASE 0 — Persiapan Aset
- [ ] Foto kemasan asli: `front`, `side`, `top`, `three-quarter` (+ `hero` cutout PNG transparan), min 2000px *(sementara placeholder berlabel. Hero pakai `hero-scene.jpg` dari klien, tapi masih nunggu konfirmasi, lihat open items)*
- [ ] Logo (SVG/PNG transparan) *(placeholder)*
- [x] (Opsional) foto jahe/kebun milik sendiri; kalau tidak ada → ilustrasi SVG *(pakai ilustrasi SVG)*
- [ ] Info perusahaan (boleh nyusul → placeholder) *(placeholder di `site.ts`)*
- [x] PRD lengkap di `docs/PRD.md`
- [x] Referensi desain di `docs/references/`

**Done:** aset tersedia atau disepakati pakai placeholder dulu.

## FASE 1 — Setup Project
- [x] Scaffold Next.js (TS, Tailwind, App Router, `src/`, alias `@/*`)
- [x] Install `motion`, `lenis`, `lucide-react`, `clsx`, `tailwind-merge`
- [x] `CLAUDE.md`: ringkasan, palet, font, aturan anti-slop, struktur, perintah
- [x] Struktur folder:
  ```
  src/
    app/ (page.tsx, layout.tsx, api/inquiry/route.ts, sitemap.ts, robots.ts)
    components/
      layout/        Navbar, MobileMenu, DotNav, Footer, WhatsAppButton, SmoothScroll
      sections/      Home, About, Product, Story, Contact
      motion/        Reveal, Stagger, Parallax, ScrollZoom, FloatIdle, TiltCard, Marquee, LineReveal
      ui/            Button, Container, Section, SectionHeading, Placeholder, Divider
      illustrations/ GingerRoot, GingerSlice, Leaf, Farmer, PlantationHills, RadialRings
      product/       ProductImage, ProductGallery
      contact/       InquiryForm
    config/site.ts
    content/en.ts
    i18n/
    lib/ (motion.ts, utils.ts, validation.ts, sections.ts)
  public/images/product/  public/images/brand/
  ```
- [x] `.env.example`: `NEXT_PUBLIC_SITE_URL`, `INQUIRY_WEBHOOK_URL`
- [ ] Commit `chore: init project` *(belum ada git repo)*

## FASE 2 — Design System & Ilustrasi
- [x] Token warna & font di `globals.css` (`@theme`)
- [x] Skala tipografi: display, h2, h3, body, small (tanpa eyebrow)
- [x] Tekstur kertas halus di background cream
- [x] Komponen UI: Button (primary/secondary/ghost/arrow), Container, Section, SectionHeading, Placeholder, Divider
- [x] Ilustrasi SVG line-art: jahe, irisan jahe, daun, petani, kebun, ring radial
- [x] `ProductImage`: foto ada → `next/image`; belum → bingkai placeholder berlabel
- [ ] Commit `feat: design system` *(belum ada git repo)*

## FASE 3 — Fondasi Motion & Smooth Scroll
- [x] `src/lib/motion.ts`: easing, durasi, variants
- [x] `SmoothScroll` (Lenis) + helper `scrollToSection(id)` dengan offset navbar
- [x] Komponen motion: Reveal, Stagger, LineReveal, Parallax, ScrollZoom, FloatIdle, TiltCard, Marquee
- [x] `useReducedMotion` + deteksi mobile untuk menurunkan intensitas
- [ ] Commit `feat: motion foundation` *(belum ada git repo)*

## FASE 4 — Navbar, Mobile Menu, Footer, WhatsApp
- [x] `src/lib/sections.ts`: daftar 5 bab (id + label), sumber tunggal untuk navbar, dot nav, footer
- [x] Navbar: logo, 5 menu, CTA "Become Our Partner", sliding pill, progress bar, state transparan → blur
- [x] Scrollspy (bab aktif) + update URL hash
- [x] Mobile menu full-screen + stagger + tutup-lalu-scroll + Esc + fokus terkunci
- [x] Dot nav desktop
- [x] Footer Charcoal: logo, deskripsi, link bab, kontak & sosmed placeholder, copyright otomatis
- [x] Tombol WhatsApp melayang (nomor null → scroll ke `#contact`)
- [x] Skip-to-content
- [ ] Commit `feat: navigation` *(belum ada git repo)*

## FASE 5 — Bab 01 Home
> Update klien: hero sekarang pakai foto `hero-scene.jpg` + latar sage (teks di kiri, foto di kanan), ngikutin `ref-1-client-chosen-layout`. Spek finalnya di `docs/design-spec.md` §8, dan itu yang menang kalau bentrok sama item di bawah.
- [x] Headline "Discover the Authentic Taste of Java Ginger." (line reveal)
- [x] Subheadline + CTA "Explore Our Product" (→ `#product`) & "Become Our Partner" (→ `#contact`)
- [x] Kemasan besar + ring radial berputar pelan + float idle *(diganti foto hero klien)*
- [x] Parallax layer jahe/daun/ring; scroll → kemasan zoom out, background zoom in *(disesuaikan ke foto hero)*
- [x] Marquee 4 klaim
- [x] Cek: dalam 5 detik pengunjung tahu nama produk, bentuk kemasan, kategori
- [ ] Commit *(belum ada git repo)*

## FASE 6 — Bab 02 About
- [x] "Rooted in Nature, Crafted for Every Moment." + deskripsi PRD
- [x] Foto/visual besar Ken Burns (1.15 → 1.0) + kotak teks overlap *(layout klien: band scallop + visual lingkaran + checklist)*
- [x] About Company: `[Company Name]`, `[Company Overview]` placeholder
- [x] Vision / Mission placeholder; Values dari brand personality PRD
- [x] Commitment to Quality (hanya 4 klaim kemasan)
- [ ] Commit *(belum ada git repo)*

## FASE 7 — Bab 03 Product + Gallery
- [x] "Meet Jawa Ginger Chews" + deskripsi + spek (Name, Category, 12 Packs, 45g/pack, 540g)
- [x] Kemasan zoom in saat masuk + tilt 3D desktop
- [x] Band Forest Green "Quality You Can Recognize": 4 fitur, ikon draw, stagger
- [x] Gallery 4 sudut: thumbnail → lightbox `layoutId`, keyboard ← → Esc, swipe mobile, alt text
- [x] Foto `object-contain`, tidak terdistorsi
- [ ] Commit *(belum ada git repo)*

## FASE 8 — Bab 04 Story
- [x] Headline "From the Richness of Ginger to a Delightful Chewy Experience."
- [x] Sticky scroll: visual kiri tetap, 4 cerita kanan ganti (Inspiration, Ginger Experience, Philosophy, Commitment)
- [x] Parallax ilustrasi petani/kebun
- [x] Narasi identitas & rasa, **bukan** sejarah/proses produksi
- [x] Transisi zoom lingkaran menutup layar → masuk Contact
- [ ] Commit *(belum ada git repo)*

## FASE 9 — Bab 05 Contact + Form
- [x] "Let's Grow Together." + deskripsi partnership
- [x] "Interested in Jawa Ginger Chews?" + subheadline
- [x] Form 8 field: Full Name, Company Name, Email, Phone/WhatsApp, Country, Business Type (Distributor/Importer/Retailer/Wholesaler/Reseller/Other), Inquiry Subject, Message
- [x] Validasi bersama client+server (`lib/validation.ts`), honeypot, batas panjang *(plus rate limit dan honeypot yang disamakan, hasil review Reza)*
- [x] `/api/inquiry` → `INQUIRY_WEBHOOK_URL`; env kosong → log di server + respons jujur
- [x] Feedback loading / sukses / gagal (animasi)
- [x] Info kontak: alamat, email, WA, sosmed (placeholder dari `site.ts`)
- [ ] Commit *(belum ada git repo)*

## FASE 10 — SEO & Performa
- [x] Metadata: title, description, canonical, Open Graph, Twitter card, `metadataBase`
- [x] OG image, favicon, `sitemap.ts`, `robots.ts`
- [x] JSON-LD `Organization` (skip field placeholder) + `Product`
- [x] Keyword natural (Jawa Ginger Chews, ginger candy, ginger chewy candy, premium/Indonesian ginger candy, supplier/distributor/manufacturer)
- [x] Semantic: 1 `h1`, tiap bab `<section id aria-labelledby>` dengan `h2`
- [x] `next/image` + `sizes`, hero `priority`
- [ ] Target Lighthouse mobile: Performance ≥ 90, SEO ≥ 95, Accessibility ≥ 95 *(belum diukur. Ukur setelah deploy di URL live)*
- [ ] Commit *(belum ada git repo)*

## FASE 11 — QA & Audit Anti-Slop
- [x] `npm run build` bersih
- [x] Responsif: 375, 414, 768, 1024, 1440, 1920
- [x] Semua menu/CTA scroll ke bab yang benar; tidak ada `href="#"` kosong
- [x] Keyboard-only + focus ring
- [x] Reduce motion ON → tetap rapi
- [x] Grep kata terlarang: lorem, testimonial, certified, halal, BPOM, award, since, healthy, cure, immunity *(teks bersih. Tapi foto hero sendiri ada logo HALAL/BPOM, lihat open item 1)*
- [x] Tidak ada eyebrow
- [x] `README.md`: cara run, ganti foto, isi `site.ts`, set webhook, tambah bahasa Indonesia, daftar placeholder
- [ ] Commit `chore: QA pass` *(belum ada git repo)*
- Laporan: `docs/qa-report.md`. Security review (Reza): 0 critical/high, sudah ditambah security headers + CSP. Code review (Raka): 0 blocker, 3 temuan major udah dibenerin. Unslop pass bersih.

## FASE 12 — GitHub
- [x] `.env*` (kecuali `.env.example`) di `.gitignore` *(udah dipasang waktu setup)*
- [ ] Buat repo → `git remote add origin …` → `git push -u origin main`

## FASE 13 — Deploy Vercel
- [ ] vercel.com → Add New → Project → import repo
- [ ] Env: `NEXT_PUBLIC_SITE_URL=https://<project>.vercel.app`, `INQUIRY_WEBHOOK_URL=…`
- [ ] Deploy → tes live (desktop + HP), form, gallery, OG preview di WhatsApp
- [ ] Push ke `main` = auto deploy

## FASE 14 — Pasca-Launch
- [ ] Ganti placeholder di `site.ts` dengan data resmi
- [ ] Ganti foto placeholder dengan foto asli final
- [ ] Domain sendiri (Vercel → Domains)
- [ ] Vercel Analytics / Speed Insights (opsional)
- [ ] Bahasa Indonesia (`content/id.ts`)
- [ ] Submit sitemap ke Google Search Console

---

## 🧭 Lanjut di VS Code / Claude Code
1. Buka folder project di VS Code → terminal → `npm install` → `npm run dev`
2. Mulai sesi Claude Code dengan: "Baca `CLAUDE.md`, `progres.md`, `docs/PRD.md` dulu"
3. Satu fase = satu sesi; `/clear` setelah commit
4. Feedback spesifik ("kemasan hero ±55% lebar layar desktop"), bukan "bikin lebih bagus"

---

## 📝 Log Progres
| Tanggal | Fase | Catatan |
|---|---|---|
| 2026-12-04 | 0 | Plan one-page disepakati: 5 bab, motion zoom/parallax, tanpa eyebrow |
| 2026-12-04 | 1–11 | Build selesai, `npm run build` lolos. Sempat ada perubahan dari klien: layout ngikutin `ref-1-client-chosen-layout`, hero pakai `hero-scene.jpg`, dan ada warna `sage` khusus hero. Security (Reza): 0 critical/high, ditambah headers + CSP, rate limit diperketat, honeypot disamakan. Code review (Raka): 0 blocker, 3 temuan major beres (CTA anchor overshoot, nama perusahaan jadi satu sumber, Story double-mount). Unslop bersih, README ditulis. Belum: git/commit, Lighthouse, Fase 12–14. Open items klien ada di bagian Status |
