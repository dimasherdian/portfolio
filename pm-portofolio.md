# Template PM: Website Portofolio & Generator CV Privat

---

## 1. Overview Project

Bagian ini menjelaskan gambaran besar project, business goal yang spesifik, dan untuk siapa website ini dibuat.

**Nama project: Portofolio Blog**

**Tujuan utama:** Cari kerja / recruiter, Personal branding (membangun citra profesional di dunia maya), dan butuh website sebagai portoflio yang nantinya bisa download CV dan portofolio.

**Target Metrik Keberhasilan (Business Goal):** Menghasilkan *leads* (undangan wawancara/email masuk) secara aman tanpa mengekspos data pribadi ke publik.

**Call to Action (CTA) Utama:**
Download Portfolio, Form Contact Email via Cloudflare Turnstile, Download CV (Versi Publik/Tanpa Kontak Pribadi).

**Target audience:**
HR, Front End Developer, Back End Developer, Software Engineer, Mobile Developer.

**Value proposition:** Building end-to-end web and mobile applications by bridging clean architecture with problem-solving. Driven by Design Thinking to deliver scalable solutions focused on real user needs and seamless performance.

**Deadline target:** Dalam 3 hari.

---

## 2. Scope & Goal

**In scope (hal-hal yang pasti dikerjakan di versi ini):**
*   **About:** Personal introduction, Value proposition, Skills overview.
*   **Projects / Case Studies:** Project details, Technical implementation, Architecture, Contributions, Results, Repository / Demo. (Catatan: Format Blog diintegrasikan langsung ke dalam halaman detail Case Study).
*   **CV & Portfolio:** Recruiter-oriented document, Project-oriented document, Automatically generated PDF (Local Build).
*   **CI/CD & Security:** Git-based automatic deployment, Cloudflare Pages, Environment Variable (.env) masking.

**Out of scope (sengaja ditunda dulu supaya fokus):**
*   Fitur komentar publik.
*   Dukungan multi-bahasa (fokus ke bahasa Inggris dulu).
*   Integrasi CMS eksternal (fokus menggunakan sistem file .md atau .mdx lokal).

**Definisi MVP (Minimum Viable Product):** Website statis berbasis Jamstack yang responsif (terbaca optimal di mobile dan desktop), memiliki minimal 2 Case Study proyek (1 Web, 1 Mobile). Website harus sudah berhasil di-deploy ke Cloudflare Pages dengan skor performa Lighthouse (Web Vitals) di atas 90 untuk memastikan seamless performance.[cite: 5]

---

## 3. Manajemen Risiko & Batasan Platform

**1. Risiko Limitasi Build CI/CD**
*   **Risiko:** Cloudflare Pages (Free Tier) memiliki batas maksimal 500 builds per bulan.[cite: 5]
*   **Risk Response Plan:** Hindari memicu auto-deploy setiap kali melakukan commit minor.[cite: 5] Maksimalkan Local Preview. Push ke production hanya jika update final (batch deployment).[cite: 5]

**2. Risiko Kebocoran Data Pribadi (Scraping & Git History)**
*   **Risiko:** Nomor telepon dan email ter-crawl oleh bot spam jika di-hosting publik, atau bocor melalui riwayat *commit* GitHub.[cite: 5]
*   **Risk Response Plan:** Gunakan file `.env` di lokal untuk data sensitif. Dilarang keras men-*commit* data pribadi. Jika data terlanjur masuk ke *commit history*, buat repositori *Public* baru dari awal, jangan membuka (*publish*) repositori yang memiliki riwayat kotor.[cite: 5]

**3. Risiko Proyek Mangkrak (Scope Creep Pribadi)**
*   **Risiko:** Terjebak pada "kesempurnaan" desain pixel-pushing dan animasi kompleks, mengabaikan konten.[cite: 5]
*   **Risk Response Plan:** Terapkan aturan absolut Content-First. Dilarang mengeksekusi CSS sebelum draf Markdown selesai 100%.[cite: 5]

---

## 4. Content Planning

**Daftar Project:**

| No  | Nama Project | Tech Stack | Link GitHub | Status |
| :--- | :--- | :--- | :--- | :--- |
| 1 | University Portal Re-architecture | Astro.js, React.js, TypeScript, Strapi | [Isi GitHub] | Draft |
| 2 | Movie Ticket Booking App | Flutter, Dart | [Link GitHub] | Draft |
| 3 | Steam Game Explorer | Flutter, Dart, SharedPreferences | [Link GitHub] | Draft |
| 4 | Pilah Praktis (Waste Logistics) | React.js, Tailwind CSS, Figma | [Isi GitHub] | Draft |
*[cite: 5]*

**Halaman yang dibutuhkan (Multi-Page Routing):**
Homepage (`/`), Project / Case Studies (`/Project`), CV (`/CV`), 404 Error Page.[cite: 5]

**Copywriting:** Engineering Storytelling yang Profesional. Menghindari jargon kosong dan berfokus pada metrik, trade-offs teknis, serta pemecahan masalah dengan pendekatan Human-Centered Design.[cite: 5] Menghindari penggunaan *em dash* (—) pada judul.[cite: 5]

---

## 5. Fitur, SEO & Keamanan

**Wajib ada:**
*   Hero section dengan tipografi asimetris.[cite: 5]
*   Advanced Project showcase dengan Single Control Bar (Search, Dropdown Filter, View Toggle, Pagination).[cite: 5]
*   Markdown/MDX content renderer untuk halaman Detail Project (Blog-like structure).[cite: 5]
*   Responsif (menyesuaikan di HP, tablet, dan desktop).[cite: 5] Mobile Navbar harus langsung terlihat tanpa perlu *scroll* (gunakan *padding-top* yang tepat).[cite: 5]

**SEO & Meta Data (Wajib):**
*   Open Graph tags, Favicon, Image Optimization (WebP/AVIF), Alt text dinamis.[cite: 5]

**Keamanan & Opsional:**
*   **Zero-Hardcode Policy:** Dilarang keras melakukan *hardcode* nomor telepon/email pribadi pada file statis (`profile.ts`, `.astro`, `.md`).[cite: 5]
*   Data masking via `.env` (Tidak ada data kontak plaintext di public build).[cite: 5]
*   Form kontak dengan proteksi Spam (Cloudflare Turnstile).[cite: 5]

---

## 6. Desain & UX

**Target Performa:** Lighthouse Score > 90.[cite: 5]

**Arah Visual: Swiss Typography, Editorial Design & Soft UI**
*   **Layout & Grid:** Menggunakan **Asymmetric Grid System** (12-column).[cite: 5]
*   **Tipografi (Hierarki Ketat):** Font Sans-Serif (Space Grotesk untuk H1/H2 raksasa, Inter untuk *body*). Nama di Hero Section harus jauh lebih besar dari teks pendukung.[cite: 5]
*   **Input Fields UI:** "Flat-Subtle with Focus Ring". Background `slate-50`, border `1px slate-200`, dan memunculkan *blue focus ring* saat diklik. **Dilarang** menggunakan *deep inset shadow*.[cite: 5]
*   **CV Layout:** Menganut standar ATS ketat. Seluruh teks wajib **Rata Kiri** (*Left-Aligned*). Pemisah antar sesi menggunakan `<hr border-black border-2>`. Format tanggal dipisah dengan spasi dan tanda hubung (-). Dilarang menggunakan warna biru pada *link* CV.[cite: 5]

**Sistem Warna Baru:**

:root {
  /* Swiss Minimalist Palette */
  --color-background: #F9F9F7;
  --color-surface: #FFFFFF;   
  --color-text-primary: #1C1C1A;
  --color-text-muted: #6E6E6C;
  --color-accent: #2B59C3;      

  /* Soft UI Shadow Tokens */
  --shadow-soft: 4px 4px 10px rgba(0, 0, 0, 0.03), -4px -4px 10px rgba(255, 255, 255, 1);
}

**Panduan Animasi (Framer Motion):**

- **Shared Layout Morphing (Hero to Header):** Menggunakan `layoutId` pada Framer Motion. Pada state `scrollY === 0`, logo "Herdian" berbentuk raksasa di tengah halaman. Saat di-_scroll_, logo tersebut mengecil dan "terbang" berpindah menjadi bagian dari Glassmorphism Navbar yang lengket (_sticky_) di atas.[cite: 5]
    

## 7. Teknologi & Arsitektur

**Framework / SSG (Jamstack):**

- **Astro** sebagai framework utama.[cite: 5]
    
- **React.js / Next.js ecosystem** (sesuai _stack_ generator saat ini) + **Framer Motion** untuk animasi kompleks.[cite: 5]
    
- **Markdown/MDX** sebagai sumber konten Case Studies.[cite: 5]
    
- **TypeScript** untuk static typing.[cite: 5]
    
- **Tailwind CSS** dengan _shadcn/ui_ (atau _headless components_ serupa).[cite: 5]
    

**Code Architecture & Hard Boundaries:**

- **Presentation Layer:** Komponen UI murni, dilarang menyisipkan kompleksitas manajemen state atau data fetching di level ini.[cite: 5]
    
- **Data Layer:** Logika ekstraksi Markdown/MDX, parsing frontmatter.[cite: 5]
    
- **Naming Convention:** Gunakan explicit domain-driven naming untuk file dan variabel agar codebase self-explanatory.[cite: 5]
    

**Infrastruktur & Repository Strategy:**

- Hosting: Cloudflare Pages[cite: 5]
    
- CI/CD: Automated GitHub deployment pipeline[cite: 5]
    
- **Repository Strategy:** Dikerjakan di repo **Private** selama masa _development_. Diubah menjadi **Public** hanya setelah siap _production_ dan bebas dari data sensitif untuk memamerkan _Clean Architecture_ kepada _Tech Lead_ atau rekruter.
    
- **.gitignore Policy:** File berikut WAJIB masuk `.gitignore`:
    
    - `.env` dan `.env.*`
        
    - `public/CV_Dimas_Privat.pdf` (atau PDF lokal yang berisi data rahasia)
        

## 8. Maintenance Plan & Technical Debt

**Content Management:**

- Pembaruan Project dilakukan melalui file Markdown/MDX tanpa memodifikasi struktur komponen UI.[cite: 5]
    
- Informasi profil, skills, education, dan experience diperbarui melalui data source yang telah ditentukan.[cite: 5]
    

**Dependency Management:**

- Dependency diperiksa secara berkala menggunakan package manager.[cite: 5]
    
- Update dependency dilakukan secara terkontrol, bukan menjalankan seluruh major update secara otomatis.[cite: 5]
    

**Backup & Rollback (Version Control):**

- GitHub menjadi sumber utama version control.
    
- Setiap perubahan disimpan melalui commit yang jelas.
    
- **Sanitasi Git History:** Jangan jadikan repositori _Public_ jika riwayat commit (_Git History_) pernah memuat file `.env` atau nomor kontak asli.
    

**Technical Debt Policy:**

- Technical debt dicatat sebagai issue/task, bukan dibiarkan menjadi masalah tersembunyi.[cite: 5]
    
- Refactoring dilakukan ketika technical debt mulai menghambat pengembangan atau maintenance.[cite: 5]
    

### Lampiran: Struktur Konten Resume/CV ATS

_(Digunakan sebagai Single Source of Truth untuk halaman `/CV`)_

Computer Science undergraduate (GPA: 3.81/4.00) specializing in scalable Front-End architecture and Headless CMS integration. Proficient in bridging modern JavaScript ecosystems (React.js, Astro, TypeScript) with database-driven systems. Passionate about applying First Principles thinking and defensive programming to build fault-tolerant, high-performance web applications.

**Education** **Cakrawala University** - Jakarta, Indonesia (Sep 2024 - Sep 2028 Expected) _Bachelor, 3.81/4.00_

**Work Experiences** **Dibimbing** - Depok, West Java, Indonesia (Nov 2025 - Mar 2026) _Frontend Developer Intern_

- Architected a hybrid rendering solution (Island Architecture) for the Cakrawala University website using Astro.js...
    
- Integrated Strapi Headless CMS via GraphQL...
    
- Enforced strict static typing using TypeScript interfaces...
    
- Empowered non-technical stakeholders to independently manage website content...
    
- Engineered robust fallback mechanisms and graceful degradation...
    

**Projects** **Pilah Praktis (Waste Management Platform)** - Jakarta, Indonesia (Apr 2025 - Jul 2025) _Team Leader & Front-End Developer_

- Led a cross-functional team of 3 engineering students through the full software development lifecycle...
    
- Designed and engineered the entire user interface from scratch utilizing Figma, React.js, and Tailwind CSS...
    
- Implemented core business logic including user registration, dynamic pickup scheduling, and real-time status tracking.
    

**Skills** **Languages:** JavaScript, TypeScript, HTML/CSS, Python. **Frameworks/Libraries:** React.js, Astro.js, Next.js, React Native, Tailwind CSS. **Data & Architecture:** GraphQL, REST APIs, Strapi (Headless CMS), System Abstraction. **Tools/Databases:** Git, GitHub, Docker, Figma, PostgreSQL, MongoDB, Vite.