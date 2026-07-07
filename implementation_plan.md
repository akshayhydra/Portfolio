# Portfolio Website for Akshay Vijay Tare

Build a stunning, modern portfolio website using **Next.js** and **Tailwind CSS** based on the resume PDF.

## Resume Summary

| Field | Details |
|---|---|
| **Name** | Akshay Vijay Tare |
| **Email** | akshaytare971@gmail.com |
| **Phone** | 7678044654 |
| **Location** | Thane, Maharashtra |
| **Education** | B.Sc. IT – Sahyog College (2022–2025), HSC Science – Saraswati College (2020–2022) |
| **Experience** | Frontend Developer / Graphic Designer @ ComeToBeCoaching (Jan 2025 – Jul 2025) |
| **Projects** | Social Media Dashboard, Save The Bunny (mobile game), Farlight (mobile game) |
| **Award** | Winner – UI/UX Design Competition (Intercollege Level) at Vidyalankar SIT |
| **Volunteer** | Graphic Designer (Feb 2024 – Feb 2025) |

## Proposed Changes

### Next.js App Setup

#### [NEW] Next.js project in `c:\work\new`
- Initialize with `npx create-next-app@latest` using App Router, Tailwind CSS, TypeScript
- Single-page portfolio layout with smooth scroll navigation

### Design System & Theme

- **Dark-first** design with glassmorphism cards and gradient accents
- **Color palette**: Deep navy/slate backgrounds, cyan/purple gradient accents, subtle glow effects
- **Typography**: Inter + JetBrains Mono from Google Fonts
- **Micro-animations**: Fade-in on scroll, hover lifts, gradient shimmer effects, typing animation for hero

### Sections (Single Page)

1. **Hero** – Name, title ("Frontend Developer & Creative Designer"), animated typing tagline, CTA buttons (Contact, Resume Download), floating particle/gradient background
2. **About** – Profile summary with an animated stats counter (projects, experience months, skills count)
3. **Experience** – Timeline layout for ComeToBeCoaching role with tech badges
4. **Skills** – Categorized skill cards (Technical, Frameworks, Databases, Tools, Soft Skills) with animated progress indicators
5. **Projects** – Showcase cards with hover effects for Social Media Dashboard, Save The Bunny, Farlight
6. **Education** – Timeline cards for B.Sc. IT and HSC
7. **Awards** – Highlighted award card with trophy icon
8. **Volunteer** – Volunteer experience section
9. **Contact** – Contact form + email/phone/location info with social links
10. **Footer** – Quick links and copyright

### Key Files

#### [NEW] `src/app/layout.tsx` – Root layout with fonts and metadata
#### [NEW] `src/app/page.tsx` – Main page composing all sections
#### [NEW] `src/app/globals.css` – Tailwind directives + custom animations
#### [NEW] `src/components/Navbar.tsx` – Sticky navigation with scroll-spy
#### [NEW] `src/components/Hero.tsx` – Hero section with typing animation
#### [NEW] `src/components/About.tsx` – About/profile section
#### [NEW] `src/components/Experience.tsx` – Work experience timeline
#### [NEW] `src/components/Skills.tsx` – Categorized skills grid
#### [NEW] `src/components/Projects.tsx` – Project showcase cards
#### [NEW] `src/components/Education.tsx` – Education timeline
#### [NEW] `src/components/Awards.tsx` – Awards section
#### [NEW] `src/components/Volunteer.tsx` – Volunteer experience
#### [NEW] `src/components/Contact.tsx` – Contact section
#### [NEW] `src/components/Footer.tsx` – Footer

## Verification Plan

### Manual Verification
- Run `npm run dev` and verify all sections render correctly
- Test responsive layout on different viewport sizes
- Verify smooth scroll navigation
- Check all animations and hover effects
