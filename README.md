# Thanusha M — Interactive 3D Developer Portfolio

An architectural, interactive 3D developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **GSAP**, **Framer Motion**, **Lenis**, **React Hook Form + Zod**, and **Resend**.

## Key Features
- **Cinematic Preloader**: Animated `000`–`100` counter, rotating professional disciplines, and one-click/returning-visitor skip.
- **Minimalist Navigation & Eclipse Theme Switcher**: Custom `TM` monogram, live `Asia/Kolkata` clock, animated availability badge, fullscreen menu overlay, and orbital eclipse switcher toggling a 60-30-10 Quiet Luxury palette (Obsidian Noir `#141210` · Warm Ivory `#EDE6D8` · Burnished Champagne Gold `#C8A45D`) and Alabaster Ivory daylight mode.
- **Hero Experience**: Mechanical flip-role module, magnetic CTAs, and an interactive studio-lit portrait opening the 3D ability card.
- **Interactive 3D Corridor**: Five uniquely styled luxury doors (WebGL Three.js on capable desktops + lightweight CSS 3D swipeable corridor fallback) with hover hinge opening, drag/wheel/keyboard navigation, and camera transitions into `/doors/[slug]`.
- **11 Dedicated Project Case Studies**: Individual routes at `/projects/[slug]` with direct GitHub repositories, live demos where available, interactive architecture diagrams, challenges, and stack details.
- **Collectible 3D Ability Card**: Mouse tilt, holographic foil, drag-to-rotate, click/double-tap flip, and zero arbitrary numeric scores.
- **Scroll-Controlled Career Timeline**: Sticky odometer year counter (`2021`–`NOW`) and progressive milestone cards.
- **Interactive Technology Laboratory**: Clickable tech nodes highlighting connected tools and matching projects.
- **5-Step Contact Wizard**: Client + server Zod validation, honeypot spam protection, IP sliding-window rate limiting, and Resend email dispatch (explicitly reporting missing credentials when `RESEND_API_KEY` is unset).

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   ```bash
   cp .env.example .env.local
   ```
   Fill in `RESEND_API_KEY` from [resend.com](https://resend.com) to enable live contact form email delivery.

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Run production typecheck and build:
   ```bash
   npm run typecheck
   npm run build
   ```

## Customization Guide
All personal info, projects, doors, timeline milestones, skills, certifications, and placeholder paths are centralized in `src/data/`:
- `src/data/profile.ts` — Name, bio, socials, availability, `resumePath`, and portrait placeholder note.
- `src/data/doors.ts` — Six corridor doors and linked projects.
- `src/data/projects.ts` — All 11 case studies, architecture nodes/edges, screenshots placeholders, and direct GitHub/Live URL fields.
- `src/data/timeline.ts` — Career & education milestones.
- `src/data/skills.ts` — Technology laboratory nodes and project mappings.
- `public/resume/Thanusha_M_Resume.pdf` — Default downloadable resume PDF (or override via `NEXT_PUBLIC_RESUME_PATH`).

## Deployment (Vercel)
1. Push the repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Add `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_RESUME_PATH`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in Project Settings → Environment Variables.
4. Deploy.
