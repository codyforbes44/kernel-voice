# Project rules

- Existing Claude endpoints call native Lovable AI Messages server-side; retain SSE reasoning and JSON widget contracts for external compatibility.

- Customer-facing contacts and parent Organization schema come from `src/lib/brand-contact.ts`; keep parent backlinks separate from app canonicals so updates stay consistent without redirecting app navigation.

- App runs on TanStack Start with file-based routes in `src/routes/`; never reintroduce `react-router-dom` or an `index.html`/`main.tsx` entry — SSR and publishing depend on this layout.
- Page code imports routing hooks from `@/lib/router-compat` (react-router calling conventions over TanStack Router) — keeps existing pages working without a typed-router rewrite.
- Per-page title, description, Open Graph and canonical tags live in each route's `head()` via `pageHead()` from `@/lib/page-head`; the `SEO` component only emits JSON-LD — two head managers fight over `<title>`.
- Auth gates (`ProtectedRoute`) wrap the page inside each route file, not in `__root.tsx` — protection must be visible per route.
- Code runs on the server first: never read `window`, `localStorage`, `navigator` or `document` at module scope or in `useState` initialisers; read them in effects or behind `typeof window` guards — Node has a `navigator` without `onLine`, and storage is missing.
- CommonJS-only libraries that break SSR named imports go in `vite.ssr.noExternal` in `vite.config.ts` (e.g. `react-helmet-async`).
- The embeddable widget (`embed.js`) is built by the custom plugin in `vite.config.ts` after the client build — third-party sites load it from the app origin.
- Backend functions still live in `supabase/functions/`; `.lovable/migrate-to-tanstack/edge-function-classification.json` records which can move into the app as server functions and which must stay (cron, webhooks, widget endpoints).
- No service worker caching: `public/sw.js` is a kill-switch that retires the old offline cache for returning visitors — do not replace it with a caching worker without a deliberate plan.
