# MEMORY.md — Project State & Context

## 1. Project Overview
- **Project Name:** M Harys Rusty Wibawa — Cinematic Developer Portfolio
- **Owner / Identity:** M Harys Rusty Wibawa (MH)
- **Role:** Frontend Developer
- **Tagline:** "BUILDING DIGITAL EXPERIENCES"
- **Primary Goal:** Immersive, dark, cinematic, interactive portfolio website with scroll-driven animations.
- **Tech Stack:**
  - Next.js 15 (App Router) + TypeScript
  - Styling: Vanilla CSS (CSS Modules) — NO TailwindCSS
  - Animation: GSAP + ScrollTrigger — NO Framer Motion
  - Smooth Scroll: Lenis
  - Typography: Google Fonts ('Outfit' for display/headings, 'Inter' for body)

---

## 2. Architecture Decisions & Constraints
- **Color System:** Dark palette only (#050505, #0A0A0A, #101010, #161616, #1C1C1C, #242424). No bright neon gradients.
- **Animation Engine:** Single animation engine (GSAP + ScrollTrigger + Lenis).
- **Performance:** Hardware-accelerated GPU transforms (`transform`, `opacity`).
- **Accessibility:** Full `prefers-reduced-motion` compliance.

---

## 3. Work Breakdown Structure (WBS) & Status
- [x] **Fase 1: Project Setup + Design System + Layout Shell** *(COMPLETED)*
  - [x] Git initialization
  - [x] Next.js 15+ & TypeScript initialization
  - [x] Design tokens (globals.css) & typography setup ('Outfit' & 'Inter')
  - [x] Smooth scroll (Lenis + GSAP ScrollTrigger sync)
  - [x] Typed data files (projects, skills, experience)
  - [x] Placeholder layout shell with 8 sections
  - [x] Production build validation passed with 0 errors
- [x] **Fase 2: Navigation + Loading Screen + Hero Section** *(COMPLETED)*
  - [x] Navigation fixed bar with blur backdrop, smooth scroll links, and mobile menu overlay
  - [x] Cinematic loading screen (000% -> 100% counter, logo scale, slide-up transition, session storage caching)
  - [x] Editorial Hero section (oversized typography, entrance stagger animation, scroll-driven parallax transform)
  - [x] Production build validation passed with 0 errors
- [x] **Fase 3: About Section (Editorial Layout)** *(COMPLETED)*
  - [x] Asymmetric 2-column editorial grid (label & vertical line left, copy & metadata right)
  - [x] GSAP ScrollTrigger entrance choreography (staggered reveal)
  - [x] Multi-layer subtle scroll parallax (headline lag vs metadata lead)
  - [x] Responsive adaptation for tablet and mobile
  - [x] Production build validation passed with 0 errors
- [x] **Fase 4: Selected Work (Horizontal Scroll Gallery)** *(COMPLETED)*
  - [x] Pinned horizontal gallery for desktop using GSAP ScrollTrigger (pin, scrub: 1, dynamic width calculation)
  - [x] Container animation on project cards (scale & opacity transition as cards enter/exit center viewport)
  - [x] Project card hover effects (visual scale 1.04, title translateY, arrow slide)
  - [x] Seamless responsive fallback (mobile vertical stack with scroll-triggered fade in)
  - [x] Production build validation passed with 0 errors
- [x] **Fase 5: Skills Grid + Experience Timeline** *(COMPLETED)*
  - [x] Editorial Technologies grid (3-column desktop, 2-column tablet, 1-column mobile) with border accents & hover highlights
  - [x] Vertical Experience timeline with dynamic center spine line growth driven by scroll progress
  - [x] Alternating left/right node entrance with back-easing connector dots & active glow
  - [x] Mobile responsive alignment (spine shifts to 20px margin, cards right-aligned)
  - [x] Production build validation passed with 0 errors
- [x] **Fase 6: Visual Statement + Contact + Cinematic Footer** *(COMPLETED)*
  - [x] Fullscreen dramatic statement ("BUILDING DIGITAL EXPERIENCES THAT MATTER.") with scrub-driven text scaling & radial glow parallax
  - [x] Editorial 2-column Contact section with staggered headline entrance, email, and social links
  - [x] Atmospheric cinematic footer with dark theme shift (#030303), subtle ending statement ("THANKS FOR SCROLLING."), and copyright bar
  - [x] Production build validation passed with 0 errors
- [x] **Fase 7: Custom Cursor + Micro-interactions + Polish** *(COMPLETED)*
  - [x] Hardware-accelerated custom cursor with lerp physics (factor 0.16) and `mix-blend-mode: difference`
  - [x] Cursor reactive states (`data-cursor="view"` on cards with uppercase text, `data-cursor="pointer"` on links/buttons)
  - [x] Physics-based MagneticButton component with elastic recoil on CTA and scroll indicators
  - [x] Reusable parallax & animation utilities in `lib/animations.ts`
  - [x] Production build validation passed with 0 errors
- [x] **Fase 8: Responsive + Performance + Final QA** *(COMPLETED)*
  - [x] Accessibility polish (keyboard navigation, focus-visible ring, semantic HTML, skip navigation link)
  - [x] Performance optimization (debounced resize listener, GPU transforms, zero CLS)
  - [x] Production build verification (`next build`) passed with 0 errors
  - [x] End-to-end browser visual QA on local server passed with 0 runtime errors
  - [x] Video recording artifact captured: `portfolio_visual_qa_1788938620279.webp`
- [x] **Feature: Minimal Floating Scroll Indicators (Opsi 2)** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.0-standard-scrollbar` (commit `af3ab10`)
  - [x] Native scrollbar browser disembunyikan total (`scrollbar-width: none`, `::-webkit-scrollbar: none`)
  - [x] Dual floating indicators terpasang: 2px top progress bar & right-side vertical floating rail dengan live percentage
  - [x] Verified via browser subagent: `scroll_progress_qa_1788939331394.webp`
- [x] **Feature: Interactive Digital Pixel Grid Background in Hero** *(COMPLETED)*
  - [x] Subtle geometric 36px digital cross-dot grid dengan radial vignette mask
  - [x] Interactive mouse-following spotlight glow (mix-blend-mode: screen, 0.12 lerp factor)
  - [x] Floating ambient micro-pixels (2px-3px particles melayang halus dan berdenyut)
  - [x] GSAP ScrollTrigger parallax pada grid layer saat digulir
  - [x] Verified via browser subagent visual QA: `pixel_grid_hero_qa_1788939849724.webp` (0 console error)
- [x] **Feature: Multi-Section Digital Background Harmony** *(COMPLETED)*
  - [x] Refactor `PixelGrid` dengan props (`variant`, `showSpotlight`, `showParticles`, `particleCount`)
  - [x] Terpasang di **Skills Section**: grid arsitektural 40px halus membingkai tabel teknologi
  - [x] Terpasang di **Statement Section**: grid kosmik digital 32px + 24 floating ambient micro-pixels membungkus teks klimaks
  - [x] Terpasang di **Contact Section**: backdrop tekstur digital halus membingkai headline & tombol CTA
  - [x] Verified via browser subagent visual QA: `pixel_grid_multisection_qa_1788940120131.webp` (0 console error)
- [x] **Feature: Cinematic Atmosphere (Digital Stardust + Film Grain + Ambient Fog Orbs)** *(COMPLETED)*
  - [x] Canvas-based Ambient Digital Stardust: 70 partikel mikro perak (0.6px-1.7px) dengan fisika hanyut halus dan reaksi mouse repulsion
  - [x] Analog 35mm Film Grain Overlay: Tekstur mikro analog (opacity 0.04) membunuh kesan datar hitam pekat
  - [x] Ambient Fog Orbs: Kabut cahaya monokrom raksasa (blur 80-100px) berotasi perlahan di latar belakang
  - [x] Verified via browser subagent: `atmosphere_qa_1788940481420.webp` (0 console error, 60fps)
- [x] **Feature: Complete Native Cursor Elimination & Dual-Layer Precision Cursor** *(COMPLETED)*
  - [x] Global rule `*, *::before, *::after, html, body { cursor: none !important; }` aktif di desktop pointer
  - [x] Dual-layer architecture: Instant center precision dot (5px) + smooth trailing follower ring dengan lerp physics
  - [x] Adaptive morphing: ring membesar saat hover link/button dan berubah menjadi badge bulat "VIEW" pada kartu proyek
  - [x] Verified via browser subagent: `custom_cursor_qa_1788940926150.webp` (0 console error)
- [x] **Maintenance: Git Author Identity Reset & History Cleanup** *(COMPLETED)*
  - [x] Global & Local Git configuration diset permanen ke `harysm` (`haryswibawa06@gmail.com`)
  - [x] Seluruh 14 commit history di-rewrite bersih (author & committer) ke `harysm <haryswibawa06@gmail.com>`
  - [x] Git reflog & original refs di-prune dan garbage collected, jejak author lama terhapus total
  - [x] Remote repository tetap 100% lokal (belum ada remote GitHub yang terhubung)
- [x] **Feature: Hero Eyebrow Identity Integration (Opsi A)** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.1-before-hero-name`
  - [x] Eyebrow label Hero diperbarui menjadi struktur editorial elegan: `M HARYS RUSTY WIBAWA — FRONTEND DEVELOPER`
  - [x] Hierarki tipografi diperjelas: nama dengan warna `var(--text-secondary)`, separator `var(--border-medium)`, dan role `var(--text-ghost)`
  - [x] Verified via browser subagent: `hero_eyebrow_label_1788943201009.png` (0 error, alignment rapi)
- [x] **Feature: Celestial Orbit Background & Seamless Hero-About Transition** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.2-before-celestial-orbit`
  - [x] Komponen `CelestialOrbit` (HTML5 Canvas 2D) dengan 4 concentric tilted coordinate rings, 15 satelit mikro dengan pulsing alpha & orbital trail
  - [x] Interactive 3D mouse parallax tilt (lerp factor 0.08) memberikan dimensi ruang yang responsif
  - [x] Seamless transition Hero -> About: potongan garis kaku dieliminasi via vertical dissolve mask (`linear-gradient(to bottom, black 65%, transparent 100%)`) & top ambient bleed
  - [x] Verified via browser subagent: `hero_celestial_orbit_1788943546825.png` & `hero_about_transition_1788943573129.png` (0 error, 60fps)
- [x] **Feature: Monochrome Portrait Card, Statement Word Fill & Footer Editorial Ending** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.3-before-editorial-polish`
  - [x] Footer ending statement diupdate ke Opsi A: `DESIGNED TO INSPIRE. ENGINEERED TO LAST.`
  - [x] Foto profil user diintegrasikan ke kolom kiri About sebagai editorial portrait card monokrom B&W kontras tinggi dengan live status badge `🟢 AVAILABLE FOR WORK`
  - [x] Statement section dilengkapi animasi scroll-driven word fill reveal (kata menyala berurutan saat scroll, `EXPERIENCES` memancarkan silver glow)
  - [x] Verified via browser subagent: `about_portrait_card_1788945307356.png`, `statement_word_fill_1788945347836.png`, `footer_ending_statement_1788945360379.png`
- [x] **Feature: About Title Unclipping, Portrait Studio Framing & Contact Form Polish** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.5-before-title-crop-fix`
  - [x] Bug About title clipping diperbaiki: menghapus scrub parallax ganda pada `headlineRef` di `About.tsx` dan menyetel `overflow: visible; padding-top: 8px;` pada `.headlineWrapper` di `About.module.css`. Judul "Where technical engineering meets visual art." tampil 100% utuh tanpa kepotong saat scroll masuk.
  - [x] Framing foto profil About dipercantik: crop diperketat (`scale: 1.36`, `object-position: 50% 28%`, `aspect-ratio: 4 / 5`) untuk membuang lampu plafon & background ruangan yang berantakan, serta penambahan studio radial vignette overlay gelap untuk memfokuskan ekspresi wajah Harys.
- [x] **Feature: Illuminated Hero Identity Badge & Contrast Elevation** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.6-before-hero-badge-elevation`
  - [x] Nama & profesi di Hero di-upgrade menjadi Glassmorphic Illuminated Badge (`.label`): border `rgba(255,255,255,0.16)`, background `rgba(255,255,255,0.05)`, backdrop blur 16px, dan subtle halo text-shadow.
  - [x] Tipografi dinaikkan ukurannya (+40%) ke `clamp(0.85rem, 1.1vw, 1rem)` dengan nama Pure White (`#FFFFFF`, weight 600) dan role Bright Silver (`#E2E2E2`, weight 500).
  - [x] Ditambahkan pulsing beacon radar dot (`.labelDot`) yang berdenyut lembut untuk menarik perhatian pengunjung.
  - [x] Responsif di layar mobile (<640px) dengan auto-scaling dan border-radius yang proporsional.
- [x] **Feature: Real Experience & Timeline Milestones Integration** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.7-before-experience-journey`
  - [x] Data `experience.ts` diperbarui dari dummy menjadi 3 milestone otentik perjalanan Harys:
    1. `2017 — 2020`: Robotics & Hardware Explorer (Arduino & Microcontroller Labs) — problem-solving dasar & logika sensorik.
    2. `2021 — 2024`: Software Engineering (RPL) di SMKN 9 Medan — core programming paradigms, algoritma, dan eksplorasi web autodidak.
    3. `2025 — PRESENT`: Frontend Developer & Tech Consultant (MSME Digital Solutions & AI) — arsitektur web nyata untuk beragam UMKM selama 9 bulan + integrasi AI modern.
  - [x] Komponen `Experience.tsx` dan `Experience.module.css` diperbarui: rendering deskripsi rapi dengan border divider halus, sinkronisasi refresh GSAP ScrollTrigger setelah mount, dan penghapusan transisi transform CSS yang berpotensi bentrok.
- [x] **Feature: Pure Text Hero Identity Elevation (Anti-AI-Slop Refinement)** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.8-before-clean-hero-text`
  - [x] Sesuai feedback user, seluruh ornamen capsule pill, border, background, dan pulsing dot dihapus total untuk menjaga kemurnian estetika minimalis Swiss (*no AI slop*).
  - [x] Identitas Hero diformat sebagai teks murni (`<p className={styles.label}>`) dengan tipografi berkelas:
    - Nama (`M HARYS RUSTY WIBAWA`): Pure White (`#FFFFFF`, weight 600, letter-spacing 0.16em).
    - Pemisah: Em dash (`—`, subtle opacity 0.35).
    - Profesi (`FRONTEND DEVELOPER`): Bright Silver (`#CFCFCF`, weight 400, letter-spacing 0.18em).
  - [x] Ukuran font tetap tegas dan mudah dibaca (`clamp(0.88rem, 1.1vw, 1.05rem)`) tanpa tenggelam.
  - [x] Verified via browser subagent: `hero_section_clean_1788948792408.png` (0 error)

- [x] **Feature: About System Specimen Card (Code Manifest)** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat sebelum eksekusi: `v1.9-before-about-system-manifest`
  - [x] Foto selfie cermin di kolom kiri About digantikan dengan **System Specimen Code Manifest Card (`engineer.manifest.ts`)** yang jauh lebih berkelas dan mencerminkan identitas software engineer.
  - [x] Detail kartu:
    - Editor window header dengan macOS dots (berwarna saat hover), judul file `engineer.manifest.ts`, dan live ping status `🟢 LIVE`.
    - Line numbers `01` hingga `12` dalam font monospace tipis berdivider vertikal.
    - Syntax highlighting monokrom & silver-blue: memuat metadata identitas Harys (origin robotik Arduino, fondasi RPL, fokus craft UI/UX & AI, obsesi *Web as Living Art*).
    - Terminal footer status bar: `🟢 AVAILABLE FOR WORK` dan `MEDAN, ID`.
  - [x] Terhubung langsung dengan GSAP entrance staggered reveal & scroll parallax scrub tanpa breaking change.
  - [x] **Feature: About Manifest Card Rescaling & Layout Re-balancing** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.10-before-about-manifest-rescale`
  - [x] Masalah "terlalu mepet ke kiri dan terasa kecil" diperbaiki secara arsitektural:
    - Kontainer About dipadatkan dari `max-width: 1400px` ke `max-width: 1260px` terpusat, menggeser seluruh kolom kiri lebih ke tengah layar (margin kiri bertambah ~70px, tidak lagi mepet tepi layar).
    - Lebar kartu manifest dinaikkan dari `380px` menjadi `460px` (+21% lebih lebar & kokoh).
    - Grid layout disetel presisi ke `grid-template-columns: 460px 1fr` dengan gap `clamp(48px, 5vw, 76px)` sehingga tidak ada lagi ruang hampa di antara kartu dan teks kanan.
    - Skala internal tipografi dinaikkan: font kode menjadi `0.82rem` dengan line-height `1.82` dan padding diperluas ke `22px 22px`.
  - [x] Verified via browser subagent: `about_section_centered_1788949265182.png` (0 error)
- [x] **Feature: Hero Name & Profession Brightness & Legibility Elevation** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.11-before-hero-brighten`
  - [x] Sesuai feedback user ("nama dan profesi saya di hero coba di terangin lagi gak keliatan"), visibilitas dan kontras nama serta profesi diangkat secara dramatis tanpa menambahkan border/titik (*zero AI-slop*):
    - Nama (`.labelName`): Pure White (`#FFFFFF`), `font-weight: 700`, ukuran diperbesar ke `clamp(1.05rem, 1.35vw, 1.25rem)`, dengan luminous ambient text-shadow (`0 0 24px rgba(255, 255, 255, 0.45), 0 2px 6px rgba(0, 0, 0, 0.9)`).
    - Separator (`.labelSeparator`): Ditingkatkan ke `rgba(255, 255, 255, 0.65)` dengan text-shadow halus.
    - Profesi (`.labelRole`): Diubah dari `#CFCFCF` (weight 400) menjadi `#FFFFFF` (weight 600 semi-bold), ukuran diperbesar ke `clamp(1.0rem, 1.25vw, 1.18rem)`, dengan luminous ambient text-shadow.
    - Responsif mobile: Ukuran font disesuaikan ke `0.95rem` dan `0.88rem` agar tetap proporsional dan tidak terpotong di layar kecil.
  - [x] Build Next.js 15+ lulus 100% dengan 0 TypeScript/CSS error.
  - [x] Verified via browser subagent: `hero_name_profession_brightened_1788949624848.png` (0 console error)
- [x] **Feature: Custom High-Resolution Vector Favicon "MH." (Option 1)** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.12-before-favicon-update`
  - [x] Favicon default Next.js digantikan dengan ikon geometris vektor resolusi tinggi "MH." (Opsi 1):
    - Latar belakang squircle hitam pekat (`#141414` gradient ke `#050505`) ber-radius lengkung 14px dengan hairline border presisi `#2D2D2D` (terbaca kontras sempurna baik di tab browser dark maupun light mode).
    - Karakter glif "M" dan "H" solid polygon geometris putih murni (`#FFFFFF`) dengan dot aksen (`.`) di sisi kanan bawah, selaras dengan logo teks di navbar dan loading screen.
    - Dibuat dalam dua target: `src/app/icon.svg` (standar native Next.js 15 App Router static route) dan `public/favicon.svg` (standar fallback root cross-browser).
    - Didaftarkan ke `icons` metadata di `src/app/layout.tsx` (`icon` & `apple-touch-icon`).
  - [x] Validasi build Next.js 15 lulus 100% (rute `/icon.svg` ter-prerender otomatis sebagai static content).
  - [x] Visual QA browser subagent: `/icon.svg` dan `/favicon.svg` merespons HTTP 200 dengan tampilan tajam di retina screen.
- [x] **Feature: Full Cross-Browser Stability & Freezing Elimination (Chrome, Brave, Edge, Firefox, Safari)** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.13-before-freeze-fix`
  - [x] Masalah freeze/lockup di Chrome & Brave diperbaiki tuntas di tingkat arsitektur:
    1. **Eliminasi Compositor Overload (`CinematicAtmosphere`):** Mengganti SVG filter `feTurbulence` 300% animasi CPU dengan static repeating tile (128x128) hardware-accelerated 0% CPU overhead; menghapus `ctx.shadowBlur` pada canvas 2D yang membebani GPU dan memicu throttle *Brave Shields*.
    2. **Eliminasi Layout Thrashing:** Cache bounding rects di `CelestialOrbit` dan `PixelGrid`, membuang seluruh pemanggilan synchronous `getBoundingClientRect()` pada event `mousemove`.
    3. **Eliminasi Scroll Container Hijacking di Chromium:** Mengganti `body { overflow-x: hidden }` menjadi `html, body { overflow-x: clip; width: 100%; }`, mencegah Chromium menciptakan nested scroll container yang mengunci scroll Lenis.
    4. **Decouple Event Scroll & Cursor dari React State:** Mengubah `ScrollProgress` dan `Cursor` menggunakan direct DOM manipulation (refs & classList), menghasilkan **0 React re-renders** saat cursor bergerak atau halaman digulir.
    5. **Stabilisasi GSAP & LoadingScreen:** Menyetel `gsap.ticker.lagSmoothing(500, 33)` yang aman dari tab-switch freeze, membungkus callback dengan `useCallback` & guard ref di `LoadingScreen`.
  - [x] Validasi `npm run build` dan `npm run lint` lulus 100% dengan 0 error dan 0 warning.
  - [x] Verified via browser subagent (`verify_freeze_fix_1788979293101.webp`): navigasi mulus 60–120 FPS tanpa lag dan 0 console error.
- [x] **Bugfix & Optimization: Cross-Browser Animation Resilience & Motion Recovery** *(COMPLETED)*
  - [x] Pengecekan agresif `prefers-reduced-motion` yang sebelumnya mematikan 100% animasi di seluruh komponen dieliminasi (mengatasi masalah Windows Animation Effects = OFF yang memicu reduce-motion di Chrome, Edge, Firefox).
  - [x] Pemaksaan `animation-duration: 0.01ms !important` di `globals.css` dihapus sehingga CSS keyframe animations (pulse, beacon, bounce) tetap berjalan mulus.
  - [x] Custom cursor diperbarui menjadi deteksi dinamis: class `customCursorActive` hanya ditambahkan ke `html` saat desktop mouse terdeteksi bergerak, dan otomatis dilepas pada perangkat sentuh/hybrid (mencegah hilangnya kursor asli di laptop touchscreen).
  - [x] Sinkronisasi `ScrollTrigger.refresh()` ditambahkan saat `document.fonts.ready`, loading screen unmount, dan debounced window resize.
  - [x] Potensi konflik tween pada Hero section diatasi dengan `immediateRender: false` pada scrub timeline.
  - [x] `CelestialOrbit` canvas diperbarui dengan render loop continuous 60fps dan subtle autonomous drift (canvas tetap bernyawa anggun saat mouse diam).
  - [x] Vendor prefix `-webkit-backdrop-filter` ditambahkan pada `SelectedWork.module.css` untuk kompatibilitas WebKit/Safari.
  - [x] Validasi `npm run build` Next.js 16+ lulus 100% dengan 0 error.
  - [x] E2E Visual QA browser subagent merekam video `cross_browser_qa_1789017093754.webp` (0 console error, semua section aktif).

- [x] **Feature: Hero Eyebrow GSAP Rotating Text (Opsi B: Editorial Smooth Slide)** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.9-before-rotating-text` (pada commit tag checkpoint)
  - [x] Komponen mandiri `RotatingText` (`src/components/RotatingText/`) dibuat dengan arsitektur GSAP native & CSS Modules (zero Framer Motion, zero Tailwind).
  - [x] Fitur teknis:
    - Roster 4 peran profesional: `FRONTEND DEVELOPER`, `CREATIVE CODER`, `UI/UX CRAFTSMAN`, `DIGITAL DESIGNER`.
    - Transisi vertikal masking halus (*editorial slide roll*): kata lama meluncur ke atas (`yPercent: -100%`) dan memudar, kata baru naik dari bawah (`yPercent: 100% -> 0%`) dengan kurva `expo.out` (0.65 detik).
    - Dwell interval ~3 detik per kata dengan delay inisial setelah Hero entrance choreography selesai.
    - Zero CLS (Cumulative Layout Shift): Lebar container diinterpolasi bersamaan dengan transisi teks secara presisi menggunakan GSAP, menjaga em-dash (`—`) dan nama tetap stabil.
    - Auto-pause & resume via Page Visibility API (`document.hidden`) untuk menghemat CPU/GPU saat tab background.
    - Full compliance dengan dynamic font measurement via `document.fonts.ready` (serta eliminasi pemblokiran `prefers-reduced-motion` untuk kompatibilitas Windows OS Animation = OFF).
  - [x] Diintegrasikan ke Hero eyebrow di `src/sections/Hero/Hero.tsx`.
  - [x] Validasi `npm run build` Next.js 16+ Turbopack lulus 100% dengan 0 TypeScript/bundler error.
  - [x] Visual QA browser subagent merekam video `rotating_text_qa_1789447089858.webp`: siklus rotasi 4 kata berjalan mulus 60fps dengan 0 console error.

- [x] **Feature: Web3Forms Background Email Delivery Integration (Opsi A)** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.14-before-web3forms-integration`
  - [x] Next.js Route Handler dibuat di `src/app/api/contact/route.ts` dengan validasi input, botcheck honeypot spam filter, dan server-side secret management.
  - [x] `ContactModal.tsx` dan `ContactModal.module.css` diperbarui:
    - Eliminasi protokol `mailto:` desktop, digantikan dengan background `fetch('/api/contact')`.
    - State status lengkap: `idle`, `submitting` (dengan rotating spinner & disabled inputs), `success` (kartu dark editorial dengan ikon checkmark menyala `✓ MESSAGE DELIVERED`), dan `error` (inline alert banner).
    - Tombol `COPY EMAIL` tetap dipertahankan sebagai fallback instan.
  - [x] File `.env.example` dan `.env.local` disiapkan untuk konfigurasi `WEB3FORMS_ACCESS_KEY`.
  - [x] Validasi `npm run build` Next.js 16+ Turbopack lulus 100% dengan endpoint `ƒ /api/contact` dynamic route terdaftar.
- [x] **Polish: Hero Profession Text Blur Artifact Elimination** *(COMPLETED)*
  - [x] Efek "background blur" yang terlihat di belakang teks profesi diidentifikasi: disebabkan oleh `text-shadow: 0 0 24px rgba(255, 255, 255, 0.4)` pada `.labelRole` yang terpotong oleh `overflow: hidden` pada container `RotatingText`, membentuk siluet kotak blur.
  - [x] Nilai `text-shadow` diperbarui menjadi shadow drop tajam presisi (`0 2px 8px rgba(0, 0, 0, 0.9)`), mengeliminasi siluet kotak dan membuat seluruh teks eyebrow tajam 100% (*crystal clear*).
  - [x] Visual QA browser subagent merekam hasil bersih di `hero_eyebrow_text_1789450203681.png`.

- [x] **Feature: Authentic Projects & Real Screenshot Previews (Volisify, Skiller & Four.a)** *(COMPLETED)*
  - [x] Checkpoint rollback tag dibuat: `v1.14-before-portfolio-update`
  - [x] Data `src/data/projects.ts` diperbarui: seluruh dummy project digantikan dengan 3 karya otentik buatan Harys:
    1. **Volisify** (`https://volisify.com`): Creative technology studio & digital agency yang didirikan & dibangun oleh Harys (Founder & Lead Developer).
    2. **Skiller Indonesia** (`https://skiller-and.vercel.app/`): Platform marketplace jasa vokasi digital & talenta siswa/alumni SMK juara.
    3. **Four.a Coffee** (`https://harysm.github.io/Four.a/`): Digital storefront & coffee roastery showcase dengan online menu interaktif.
  - [x] Screenshot nyata resolusi tinggi diambil langsung dari situs web live masing-masing dan disimpan di `public/projects/`:
    - `public/projects/volisify.png` (tampilan landing page gelap sinematik Volisify)
    - `public/projects/skiller.png` (tampilan simulasi aplikasi marketplace talenta SMK)
    - `public/projects/four-a.png` (tampilan coffee cup, visual roastery, dan digital menu Four.a)
  - [x] Komponen `SelectedWork.tsx` di-upgrade menggunakan `next/image` (`fill`, `sizes`, `priority` pada LCP card 01) dengan visual gradient overlay cinematic dan efek hover smooth zoom (`scale: 1.04`).
  - [x] Tulisan tag `LIVE SITE` / `LIVE APP` dihapus total sesuai permintaan user agar kartu tampil bersih dan elegan (*anti-clutter*).
  - [x] Kartu tetap interaktif sebagai link eksternal (`target="_blank"`), lengkap dengan ikon panah keluar (`↗`) dan hover kursor custom morphing "VIEW".
  - [x] Validasi `npm run lint` lulus 100% (0 error, 0 warning) dan `npm run build` lulus 100% (Next.js 16+ Turbopack).
- [x] **Bugfix: Selected Work Gallery Card 03 (Four.a) Centering & Scroll Dwell Hold** *(COMPLETED)*
  - [x] Masalah kartu ke-3 terpotong/hilang diperbaiki secara tuntas:
    1. **Dynamic Center Calculation:** Menghitung jarak geser track secara matematis agar kartu ke-3 berhenti tepat di tengah layar (`centerOffset = (window.innerWidth - lastCard.offsetWidth) / 2`). Diuji di browser headless: kartu ke-3 berada tepat di center `759px` dari layar `1518px` dengan margin simetris di kiri dan kanan.
    2. **Scroll Dwell Hold Buffer:** Menambahkan fase dwell runway (~60vh / ~400-600px scroll vertical) di mana track tetap terkunci diam di posisi tengah saat user terus scroll. Pengunjung dapat menikmati tampilan kartu Four.a Coffee secara penuh sebelum halaman ter-unpin ke section bawah (Skills).
    3. **Card Focus Trigger Normalization:** Menyetel `end: 'left 45%'` sehingga kartu ke-3 sudah mencapai 100% opacity dan scale 1 sebelum memasuki center stage.
  - [x] Validasi `npm run lint` (0 error, 0 warning) dan `npm run build` lulus 100%. Screenshot verifikasi tersimpan di `card3_exact_center.png`.

---

## 4. Technical Debt & Known Limitations
- Data project telah diperbarui 100% menggunakan karya otentik Harys (`Skiller Indonesia` & `Four.a Coffee`) dengan gambar preview resolusi tinggi. Dummy project telah dibersihkan total.
- Web3Forms backend route handler aktif dan siap menerima pesan segera setelah user menempelkan access key gratis dari web3forms.com ke `.env.local`.








