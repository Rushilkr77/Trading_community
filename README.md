# TradeLite (Scaffold)

A minimal, responsive trading-style app focused on instrument pages with Community Reviews and an Inline Glossary.

## Tech

- Next.js App Router (Next.js runtime)
- TypeScript, Tailwind, shadcn/ui
- React Query for mock data fetching
- Zustand for simple state

## Routes

- / — Market overview with ticker strip and top movers
- /explore — Search + add/remove from watchlist
- /instrument/[symbol] — Overview, Chart (placeholder), Fundamentals, Community (summary)
- /portfolio — Read-only mock holdings
- /watchlist — Saved symbols
- /settings — Theme toggle + community flag

## Data

Mock data and contracts live in `lib/mocks.ts` and `lib/api.ts`. Replace async functions in `lib/api.ts` with real fetch calls when integrating a backend.

## Glossary

Central registry: `lib/glossary.ts`. Inline `GlossaryChip` uses tooltip and a sheet with extended info.

## External Reviews

Stub adapter: `lib/external-reviews-adapter.ts`. Implement providers (e.g., Reddit/Twitter/news) and surface in Community tab.

## Run

Use the v0 Preview, or download as ZIP and install with the shadcn CLI flow or push to GitHub and deploy on Vercel. No .env needed; community flag stored client-side.
