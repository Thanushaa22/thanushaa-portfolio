# Thanusha M — Interactive 3D Developer Portfolio

**Live Portfolio:** [thanushaa-portfolio.vercel.app](https://thanushaa-portfolio.vercel.app/)  
**Repository:** [github.com/Thanushaa22/thanushaa-portfolio](https://github.com/Thanushaa22/thanushaa-portfolio)

An architectural, interactive 3D developer portfolio built for **Thanusha M** with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **GSAP**, **Framer Motion**, **Lenis**, **React Hook Form + Zod**, and **Resend**.

---

## Key Features

- **Cinematic Preloader**: Animated `000`–`100` counter, rotating discipline pills, and one-click / returning-visitor skip.
- **Minimalist Navigation & Ceiling Pull-Cord Theme Switcher**: Custom octagonal `TM` monogram crest (with matching `icon.svg` favicon), live `Asia/Kolkata` clock, availability indicator, fullscreen menu overlay, and ceiling-mounted pull-cord toggle switching between Obsidian Noir (`#141210` / `#EDE6D8` / `#C8A45D`) and Warm Ivory daylight mode.
- **3D Hero Experience**: Interactive 3D spiral flip-calendar discipline board (`FocusDisciplineBoard3D`), magnetic CTAs, and frameless 3D monochrome cutout portrait framed with dual-layered champagne-gold studio lighting (`HeroPortrait3D`).
- **Interactive 3D Gallery Wall Corridor**: Five uniquely finished fluted arched doors (`ArchedDoorsWall`) featuring 3D lock-stile thickness, brass plaque typography, animated handles, drag/wheel/swipe/keyboard navigation, and seamless transitions into `/doors/[slug]` chamber overlays.
- **11 Dedicated Project Case Studies**: Static-rendered routes at `/projects/[slug]` featuring problem/solution breakdowns, interactive architecture diagrams, key features, engineering challenges, system module breakdowns, GitHub links, and live deployments where available.
- **Collectible 3D Ability Card**: Extruded 3D card slab (`AbilityCard3D`) with mouse tilt, holographic champagne foil, drag-to-rotate, click/keyboard flip, and modal inspection (`AbilityCardModal`).
- **3D Scroll-Controlled Career Timeline**: Sticky mechanical split-flap odometer year plaque (`2021`–`NOW`) and Z-elevated milestone cards covering university degrees and engineering internships.
- **Interactive 3D Technology Laboratory**: Orbital tech constellation (`TechLaboratory`) where selecting any technology cross-references the exact projects in which it was used.
- **3D Multi-Step Contact Wizard**: Focus-safe 5-step enquiry wizard (`ContactWizard`) with Zod validation, honeypot spam trap, sliding-window IP rate limiting, Resend server dispatch when `RESEND_API_KEY` is configured, and automatic pre-filled `mailto:thanushamanjunath2233@gmail.com` client handoff when no API key is set.
- **3D Editorial Footer & Lenis Smooth Scrolling**: 3D monument stage, equal-height 3D sitemap plaques, GPU-composited scroll progress bar, and unified Lenis anchor/back-to-top scrolling.

---

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure optional environment variables:
   ```bash
   cp .env.example .env.local
   ```
   - `RESEND_API_KEY` (optional): Add a key from [resend.com](https://resend.com) for direct server-side delivery via `/api/contact`. Without it, enquiries automatically open the visitor's mail client pre-filled to `thanushamanjunath2233@gmail.com`.
   - `NEXT_PUBLIC_SITE_URL`: Set to `https://thanushaa-portfolio.vercel.app` in production (or `http://localhost:3000` locally).

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Run lint, typecheck, and production build:
   ```bash
   npm run lint
   npm run typecheck
   npm run build
   ```

---

## Architecture & Content Configuration

All portfolio content and media are centralized in `src/data/` and `public/`:
- `src/data/profile.ts` — Identity copy, socials, availability status, resume path, and portrait settings.
- `src/data/doors.ts` — The 5 gallery doors and their linked project slugs.
- `src/data/projects.ts` — All 11 project case studies, architecture graphs, module breakdowns, and GitHub / Live URLs.
- `src/data/timeline.ts` — Career and academic milestones.
- `src/data/skills.ts` — Interactive Technology Laboratory nodes and project mappings.
- `public/resume/Thanusha_M_Resume.pdf` — Downloadable resume PDF (overridable via `NEXT_PUBLIC_RESUME_PATH`).

---

## Deployment (Vercel)

Live deployment: [https://thanushaa-portfolio.vercel.app/](https://thanushaa-portfolio.vercel.app/)

To redeploy or configure environment variables in Vercel:
1. Open the project in [Vercel](https://vercel.com) linked to `Thanushaa22/thanushaa-portfolio`.
2. In **Project Settings → Environment Variables**, set:
   - `NEXT_PUBLIC_SITE_URL=https://thanushaa-portfolio.vercel.app`
   - `NEXT_PUBLIC_RESUME_PATH=/resume/Thanusha_M_Resume.pdf`
   - `CONTACT_TO_EMAIL=thanushamanjunath2233@gmail.com`
   - `CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>`
   - `RESEND_API_KEY=<your_resend_api_key>` *(optional)*
3. Push to `main` to trigger an automatic deployment.
