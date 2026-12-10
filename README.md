# Dhamu Interiors — Factory-Direct Luxury Interiors Website

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **MongoDB**.

## Features Included
- **Black & Gold Brand Identity** matched to the Dhamu Interiors logo (logo + auto-generated favicon included).
- **Project-Delivery Video Hero** with dark obsidian vignette overlay.
- **Own Production Plant USP** comparing Traditional Aggregators vs. Dhamu Factory-Direct.
- **Interactive 6-Step Discovery Questionnaire** (conversational non-form UX + instant WhatsApp handoff + MongoDB persistence).
- **Filterable Project Deliveries Showcase** supporting both photos and looping videos.
- **Client Bookings Dashboard (`/admin`)** — passcode-gated lead tracker with status updates (`New`, `Contacted`, `Site Visit`, `Closed`), search, call, and WhatsApp links.
- **Hidden Master Content Vault (`/dhamu-vault-9x`)** — unlisted, blocked in `robots.ts` and `noindex` metadata, giving full live control over headlines, hero video URL, metrics, GBP contact details, portfolio items, and reviews.

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your MongoDB Atlas URI and passcodes:
   ```bash
   cp .env.example .env.local
   ```
   *(Note: Even without `MONGODB_URI`, the site runs immediately in local fallback mode so you can preview it right away.)*

3. **Add your Hero Video:**
   Drop your compressed project delivery `.mp4` into `public/videos/hero-delivery.mp4`, OR upload it to **Cloudflare R2 / Cloudinary** and paste the URL in `/dhamu-vault-9x`.

4. **Run locally:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Default Passcodes (Change in `.env.local`)
- **Bookings Admin (`/admin`):** `dhamu2026`
- **Hidden Master CMS (`/dhamu-vault-9x`):** `vault_master_9x`

## Note on Hosting Media
Avoid hotlinking directly from Google Drive in production—Google rate-limits direct embeds and breaks `<video>` playback. Keep Google Drive for client raw-file handoffs, and serve live site images/videos from **Cloudflare R2** (zero egress fees) or **Cloudinary**, pasting the CDN URLs into `/dhamu-vault-9x`.
