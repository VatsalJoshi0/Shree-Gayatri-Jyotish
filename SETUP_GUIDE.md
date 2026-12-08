# Shree Gayatri Jyotish — Zero-Cost Deployment & Setup Guide

## 1. Brand Logos (`public/assets/`)
Place your two transparent PNG logos in `public/assets/`:
- `public/assets/logo-color.png` (for light/ivory headers & home hero)
- `public/assets/logo-gold.png` (for matte black `/card` & footer)

Until those PNGs are added, the app automatically falls back to `public/assets/logo-panchmukhi.jpg` (your Panchmukhi Maa Gayatri logo).

---

## 2. Firebase Setup (Spark Plan — ₹0/month, No Credit Card)
1. Open [Firebase Console](https://console.firebase.google.com) -> Create Project (**Spark Plan**).
2. **Authentication -> Sign-in method:** Enable **Email/Password**.
   - Under **Users**, click **Add user** and create the account for `gayatrijyotishofficial@gmail.com`.
3. **Firestore Database -> Create database:**
   - Select **asia-south1 (Mumbai)** for fastest Gujarat latency.
   - Start in **Production mode**.
   - Go to **Rules**, paste the contents of `firestore.rules`, and click **Publish**.
4. **Project Settings -> Your apps -> Web app (`</>`):**
   - Copy `apiKey`, `authDomain`, `projectId`, and `appId` into `.env` (or Vercel Environment Variables).

---

## 3. Cloudinary Setup (Free Tier — ₹0/month, No Credit Card)
1. Create a free account at [Cloudinary](https://cloudinary.com).
2. Copy your **Cloud Name** from the Dashboard.
3. Go to **Settings -> Upload -> Upload presets -> Add upload preset**:
   - **Signing Mode:** `Unsigned`
   - **Upload preset name:** `sgj_media_preset`
   - **Folder:** `shree-gayatri-jyotish`
   - **Allowed formats:** `jpg, jpeg, png, webp`
4. Add `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET` to `.env`.

---

## 4. Vercel Hosting (Hobby Tier — ₹0/month, No Credit Card)
1. Push this project to GitHub (or deploy via `npx vercel`).
2. Framework Preset: **Vite**.
3. Add all variables from `.env.example` in **Project Settings -> Environment Variables**.
4. Deploy! `vercel.json` is already configured for SPA routing (`/card`, `/blog`, `/admin`, etc.).
