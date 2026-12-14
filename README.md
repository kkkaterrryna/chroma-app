# CHROMA — creative asset workspace

A product design concept for a SaaS asset workspace for creative studios and brand teams: a marketing site plus a fully clickable product.

**Live demo:** see the link in the repository's *About* section.

## What you can try

**Marketing site**
- Product menu, anchor navigation, pricing with monthly/annual toggle and a full plan comparison
- "Book a demo" dialog with validation and a confirmation state
- Newsletter sign-up

**Product (`/app`)**
- **Dashboard** — reviews waiting on you, active projects, activity feed, expiring usage rights
- **Library** — search, filters (type, status, colour, rights), grid/list views, bulk move and approval requests, drag-and-drop image upload
- **Asset viewer** — version history, side-by-side compare, zoom, pinned comments, tags and palette
- **Collections & moodboards** — smart collections and a freeform board with draggable images and notes
- **Projects** — kanban with drag between stages, milestones, linked collections and portals
- **Approvals** — swipe/side-by-side compare, approve or request changes
- **Shared portals** — live branded portal editor with desktop/mobile preview
- **Templates** — preview a template and spin up a new project from it

Everything a visitor does is saved in their browser, so the demo feels like a real product. *Account menu → Reset demo data* restores the starting state.

## Stack

React 19, React Router, Tailwind CSS 4, Vite. Designed in Figma Make.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Pushing to `main` builds and publishes the site with GitHub Actions. In a new repository, enable it once under **Settings → Pages → Source: GitHub Actions**.

All brands, people and data in this project are fictional.
