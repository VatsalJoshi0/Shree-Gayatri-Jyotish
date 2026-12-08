# Shree Gayatri Jyotish — Full-Stack Web Platform & Digital Smart Card

**Live Website:** [https://shree-gayatri-jyotish.vercel.app](https://shree-gayatri-jyotish.vercel.app)  
**Digital Smart Card (`/card`):** [https://shree-gayatri-jyotish.vercel.app/card](https://shree-gayatri-jyotish.vercel.app/card)

A custom-engineered, bilingual (**Gujarati & English**) multi-page web platform, **NFC/QR Digital Smart Card**, dynamic **Work & Ritual Showcase**, and **Mobile-First Admin Dashboard** built for **Shree Gayatri Jyotish Karyalay** (Delvada, Gir Somnath, Gujarat).

Designed with a mobile-first, high-trust regional UX tailored for fast loading on mobile networks, seamless WhatsApp consultation conversion, and effortless self-management by non-technical staff.

---

## Preview

| Home Hero & Astrologers | Auto-Rotating Ritual Banners |
| :---: | :---: |
| ![Home Hero](screenshots/home-hero.png) | ![Ritual Banners](screenshots/home-banners.png) |

| NFC / QR Digital Smart Card (`/card`) | Mobile-First Admin Dashboard (`/admin`) |
| :---: | :---: |
| ![Digital Smart Card](screenshots/digital-smart-card.png) | ![Admin Dashboard](screenshots/admin-dashboard.jpg) |

---

## Key Features

### 1. Multi-Page Client Experience (`/`, `/about`, `/services`, `/blog`)
- **Bilingual Support (`ગુજરાતી | EN`):** Gujarati-first interface with instant language switching and `localStorage` persistence.
- **High-Conversion Quick Actions:** 1-tap multi-astrologer Call Picker modal, pre-filled WhatsApp consultation booking form, Google Maps directions, and native Web Share API with WhatsApp fallback.
- **Auto-Rotating Work Banner Carousel:** Smooth CSS crossfade (`fade-in / fade-out`) showcase with category pills, hover/touch pause, and direct service inquiry CTAs.
- **Categorized Services Directory (`/services`):** Organized across *Astrology & Kundali*, *Vastu Shastra*, and *Scriptural Karmakand*, each with a dedicated WhatsApp inquiry trigger.
- **Dynamic Blog, Ritual Showcase & Media Gallery (`/blog`, `/blog/:id`):** Category filter chips, responsive photo lightbox, and lightweight click-to-load YouTube/Shorts & Instagram Reel embeds.

### 2. Standalone NFC & QR Digital Smart Card (`/card`)
- Matte black and gold card layout tailored for physical NFC card taps and printed QR scans.
- **1-Tap Save Contact (`.vcf`):** Dynamically generates a UTF-8 vCard 3.0 file containing all astrologers' phone numbers, email, office address, and card URL.
- **Built-In Branded QR Generator:** Generates and downloads print-ready high-resolution (`1024×1180` PNG) QR codes for the Digital Card and Google Reviews.

### 3. Mobile-First Admin Dashboard (`/admin`)
- Protected by **Firebase Authentication** (Email/Password) and email-allowlisted **Cloud Firestore** security rules.
- **Site Settings, Team & Banners:** Add, remove, and update astrologer profiles, contact details, and homepage banners with WhatsApp-style clickable `+` photo uploads.
- **About & Content Editor:** Live-editable Gujarati and English About Us copy with instant reset-to-default support.
- **Blog & Gallery Manager:** Multi-image upload with client-side `<canvas>` resizing & WebP compression (`max 1280px`) before CDN upload, plus validated YouTube/Instagram video embedding.
- **Storage Quota Monitor & QR Tools:** Real-time media quota tracking and downloadable print-ready QR assets.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS, React Router v7, Lucide Icons
- **Backend & Database:** Firebase Authentication & Cloud Firestore
- **Media Pipeline:** Client-side WebP compression + Cloudinary CDN (`f_auto, q_auto` responsive transforms)
- **Utilities & Testing:** `qrcode` (branded PNG export), Vitest (unit tests), Vercel (SPA routing & edge caching)

---

## Project Structure

```text
├── public/
│   ├── assets/                 # Brand logos, astrologer portraits, work banners
│   └── manifest.webmanifest    # PWA metadata
├── src/
│   ├── components/
│   │   ├── admin/              # Protected 4-tab mobile-first admin dashboard
│   │   ├── common/             # BrandLogo, LazyImage, VideoEmbed, ConsultationForm
│   │   ├── home/               # HeroSection, AstrologersSpotlight, WorkBannerCarousel
│   │   └── layout/             # Header, Footer, MobileBottomBar, CallPickerModal
│   ├── config/                 # Firebase, Cloudinary, and storage quota configuration
│   ├── context/                # LanguageContext, AuthContext, CallModalContext
│   ├── data/                   # Business profile, service catalog, UI translations
│   ├── hooks/                  # Firestore data hooks with graceful fallback
│   ├── pages/                  # Route-level lazy-loaded views
│   ├── types/                  # TypeScript domain models
│   └── utils/                  # vCard, WhatsApp deep-links, WebP compression, QR export
├── firestore.rules             # Public read + admin-allowlisted write rules
├── firestore.indexes.json      # Composite Firestore query indexes
└── vercel.json                 # SPA rewrite & immutable asset cache headers
```

---

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your Firebase and Cloudinary credentials:
   ```env
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_APP_ID=
   VITE_CLOUDINARY_CLOUD_NAME=
   VITE_CLOUDINARY_UPLOAD_PRESET=
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Typecheck, test, and build:**
   ```bash
   npm run typecheck
   npm test
   npm run build
   ```

---

*Developed as a custom freelance web solution for Shree Gayatri Jyotish Karyalay, Delvada.*
