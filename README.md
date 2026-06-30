# KACP Professional Website Prototype

A visual prototype for the **Kenya Association of Clinical Pathologists (KACP)** website — a single-page application built with **Vite + React 18 + TypeScript + Tailwind CSS v4**.

Generated from a Figma design: https://www.figma.com/design/MqjOinVU7fP6x4geHj8gAg/KACP-Professional-Website-Prototype

## What it entails

This is a **purely static frontend prototype** with no backend functionality. All data is hardcoded in the components. It showcases the following pages and features:

- **Home** — Hero section, association stats, membership benefits, latest news, upcoming events, publications preview, member testimonials, and partner logos.
- **About** — Vision & mission, organisational history timeline, leadership council, and strategic objectives for 2024–2030.
- **Membership** — Membership categories with pricing, an online registration form, renewal lookup, and an FAQ accordion.
- **Member Dashboard** — A mock authenticated portal with an overview (CPD points, events, notifications), profile management, certificates download, and sidebar navigation.
- **Events** — Conference, workshop, and webinar listings with registration toggle and CPD point details.
- **Publications** — Searchable and filterable journal, guideline, white paper, and report listings with PDF download buttons.
- **News** — Category-filtered news articles with a featured story layout and search.
- **Contact** — Contact form, secretariat address/phone/email, office hours, and social media links.
- **Admin Dashboard** — Mock admin interface with member management (table with search, filter, pagination, CRUD actions), registration bar chart, member category breakdown, and sidebar navigation.

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 18 + TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS v4 |
| Typography | Plus Jakarta Sans (headings), Inter (body) via Fontsource |
| UI Components | Radix UI primitives, MUI (MUI 7), shadcn/ui-style components |
| Icons | Lucide React, MUI Icons |
| Charts | Recharts |
| Animation | Motion (Framer Motion) |
| Form utilities | react-hook-form, Input OTP |
| Additional | react-router, react-dnd, date-fns, sonner (toasts), vaul (drawers) |

## Typography System

- **Headings**: Plus Jakarta Sans (800/700/600 weights)
- **Body**: Inter (400/500/600 weights)
- Scale follows a premium hierarchy: Hero (64px) → Page headings (48px) → Section headings (36px) → Card titles (24px) → Body (16px) → Secondary (14px)
- 8-point spacing system (8, 16, 24, 32, 48, 64, 96)
- Subtle shadow-card and shadow-card-hover on cards

## Running the code

```bash
npm install
npm run dev
```

The dev server starts at **http://localhost:5173/**.

## Notes

- This is a design prototype — forms are not functional, buttons do not submit data, and no API integrations exist.
- All images are sourced from Unsplash via CDN URLs.
- The project uses `@` path alias mapped to `./src`.
