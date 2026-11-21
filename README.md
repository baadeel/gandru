# Proyectos Rústicos

Website for proyectosrusticos.com, built from the "Maqueta B — Colores de Canarias (Tenerife)" design.

## Stack

- Next.js (App Router, Cache Components) + TypeScript
- Tailwind CSS v4 (design tokens in `src/app/globals.css` under `@theme`)
- Bun as runtime and package manager

## Scripts

```bash
bun install
bun run dev    # http://localhost:3000
bun run lint
bun run test   # Vitest
bun run build
```

## Environment

Copy `.env.example` to `.env.local`:

- `NEXT_PUBLIC_SITE_URL` — public origin for `metadataBase`, sitemap and robots (inlined at build time;
  defaults to `https://proyectosrusticos.com`).
- `PANEL_DEV_ENABLED` — `true` enables the dev-only blog panel (see below).

## Legal pages

`/aviso-legal`, `/privacidad` and `/cookies` only contain the usual section headings with bracketed
placeholders (`src/content/legal.ts`). **A lawyer must supply the content before launch.**

## Structure

- `src/app/(site)/` — public routes (shared footer); `src/app/panel/` — blog panel
- `src/modules/` — hexagonal modules (`blog`, `contact`): domain types and ports, use cases, in-memory
  adapters, and an `index.ts` composition point that picks the adapter
- `src/components/layout/` — site header, mobile menu, footer
- `src/components/home/` — sections of the home page
- `src/components/ui/` — reusable atoms
- `src/content/` — typed static content (placeholders until the database exists)
- `public/images/` — example photos (Unsplash) from the design
- `odd/tasks/` — feature tracking documents

## Blog panel (development only)

`/panel` lists every post (drafts included) and creates, edits and deletes them. It has **no authentication
yet**, so it is disabled unless the server runs with `PANEL_DEV_ENABLED=true`:

```bash
PANEL_DEV_ENABLED=true bun run dev
```

- When the variable is not exactly `true`, `src/proxy.ts` answers every `/panel` request (pages and server
  actions) with an HTTP 404, the pages call `assertPanelEnabled()` (`src/lib/panel-guard.ts`) and the server
  actions return a rejected result. Never set it in production.
- Panel pages are `noindex` and `robots.txt` disallows `/panel`.
- Data lives in memory (`InMemoryPostRepository`): changes are lost when the server process restarts.
- **T8 replaces this switch with Supabase Auth** and the in-memory adapters with Supabase ones, wired in
  `src/modules/*/index.ts`.

The post body uses a plain-text syntax (`## Apartado`, `### Subapartado`, `- lista`, `+ resumen`,
`![descripción](/images/foto.jpg) pie`, `! Título: aviso`), parsed into structured blocks
(`src/modules/blog/domain/post-body-text.ts`); stored content is never rendered as raw HTML.
