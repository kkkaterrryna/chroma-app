# CHROMA — creative asset workspace

A product design concept for a SaaS asset workspace for creative studios and brand teams: a marketing site plus a fully clickable product.

**Live demo:** https://kkkaterrryna.github.io/chroma-app/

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

The built site lives on the `gh-pages` branch (a single `index.html` plus `404.html` for deep links). To rebuild it:

```bash
SINGLE_FILE=1 BASE_PATH=/chroma-app/ npx vite build --outDir site && cp site/index.html site/404.html
```

Concept & design by **Kateryna** — [Upwork profile](https://www.upwork.com/freelancers/~016a5a615bec2bf40e?mp_source=share).

All brands, people and data in this project are fictional.
