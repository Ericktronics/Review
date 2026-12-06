# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Node 24 (`.nvmrc`).

```bash
npm run dev       # http://localhost:5173/flash-cards/ (the base path is required, / redirects)
npm run build     # tsc && vite build; this is the type check, there is no separate script
npm run lint      # oxlint . (oxlint.config.ts, @cloudflare/oxlint-config)
npm run preview   # serve dist/
```

There is no test runner. Verify changes with `npm run lint`, `npm run build`, and the app in a browser.

## Architecture

A client-only study app (Vite 5, React 18, TypeScript, Tailwind 3). No router, no backend.

- **State lives in `src/App.tsx`.** It owns the view (`today | quiz | study | browse`), category, filters, search, shuffle order and progress. Components in `src/components/` are presentational and receive props.
- **Deck entry point is `src/dev/dataset.ts`**, not `src/data/flashcards.ts`. It re-exports the real deck, or a fixture when running `npm run dev` with `?data=worst|empty|one|huge`. Import `flashcards` from there. The dev toggle in `src/dev/` is stripped from production builds.
- **Cards** are plain objects in `src/data/*.ts` (one file per category), merged in `src/data/flashcards.ts`. `answer` is a markdown-like string rendered by `src/utils/markdown.tsx` (bold, inline code, fenced blocks, bullets, numbered lists, not full markdown). A `code.language` must be registered in `src/utils/highlight.ts`. Adding a category means editing the `Category` union in `src/types/index.ts` and the sidebar groups in `src/data/groups.ts`.
- **Persistence is `localStorage` only**, through `useStored` in `src/utils/storage.ts`. Keys: `flashcards.progress`, `.stats`, `.view`, `.category`, `.theme`, `.shortcuts`. Progress and the review schedule are keyed by card `id`, so never rename or reuse a card id or a storage key.
- **Spaced review** is a five-box schedule in `src/utils/stats.ts` (1, 3, 7, 14, 30 days). Days are local-time `YYYY-MM-DD` keys from `dayKey`.
- **Theme:** `index.html` sets `data-theme` in an inline script before first paint (dark unless light was saved). Colors are RGB-triplet CSS variables in `src/index.css`, mapped in `tailwind.config.js` as `rgb(var(--x) / <alpha-value>)`. Light-theme text colors are tuned for 4.5:1 contrast, so re-measure when changing them. `docs/DESIGN.md` holds the design direction and iPad rules (no `overflow-y` on `html`, `min-w-0` on grid cells).
- The quiz keyboard shortcuts (Space, `1`, `2`, and `/` for search) can be turned off in the drawer (WCAG 2.1.4). Any new single-key shortcut must respect `shortcuts` in `App.tsx`.

## Conventions

- US English spelling in UI text, cards and docs.
- `docs/interview-focus.md` is personal notes and gitignored. Do not commit it.
- Lint exceptions are scoped in `oxlint.config.ts` with the reason beside each. `src/data/**` is exempt from `array-type` and `no-useless-escape` on purpose.

## Git and deploy

- `main` is protected by a ruleset: changes go through a pull request, and the `check` job from `.github/workflows/ci.yml` (lint and build) must pass. Do not push to `main`.
- A push to `main` runs `.github/workflows/deploy.yml`, which builds and syncs to S3 and invalidates CloudFront. Vite `base` is `/flash-cards/` to match.
