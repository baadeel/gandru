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
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — Supabase project URL and
  publishable key (`sb_publishable_…`; secret keys are refused). Inlined at build time. Without them the
  site uses the in-memory adapters and `/admin` answers 404.
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL` — server-only. Each request sent through the contact form is
  e-mailed to `site.email` (`src/content/site.ts`) through [Resend](https://resend.com), with the
  visitor's e-mail as reply-to. `RESEND_FROM_EMAIL` is the sender (e.g. `Web <avisos@proyectosrusticos.es>`)
  and its domain must be verified in Resend first. Without either variable alerts are off: requests are
  still stored and shown in the panel. A failed e-mail is logged (by request id) and never loses the request.

## Legal pages

`/aviso-legal`, `/privacidad` and `/cookies` only contain the usual section headings with bracketed
placeholders (`src/content/legal.ts`). **A lawyer must supply the content before launch.**

## Structure

- `src/app/(site)/` — public routes (shared footer); `src/app/admin/` — blog panel
- `src/modules/` — hexagonal modules (`blog`, `contact`): domain types and ports, use cases, in-memory
  adapters, and an `index.ts` composition point that picks the adapter
- `src/components/layout/` — site header, mobile menu, footer
- `src/components/home/` — sections of the home page
- `src/components/ui/` — reusable atoms
- `src/content/` — typed static content (placeholders until the database exists)
- `public/images/` — example photos (Unsplash) from the design
- `odd/tasks/` — feature tracking documents

## Admin panel

`/admin` is the admin: **Artículos** (create, edit, delete posts), **Solicitudes** (contact form requests)
and **Ajustes** (site phone number). It exists only when Supabase is configured.

- Login is Supabase Auth (email + password) at `/admin/login`; `src/proxy.ts` refreshes the session and
  sends signed-out visitors there.
- Admin = a user whose `app_metadata.role` is `admin` (set server-side, never `user_metadata`). Create
  users in the Supabase dashboard (Authentication → Users), then grant the role with SQL:
  `update auth.users set raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}' where email = '…';`
  Other signed-in users see `/admin/sin-acceso` and Row Level Security returns them no data.
- Schema and RLS: `supabase/migrations/`. Public pages read through cached functions (`cacheTag`), and
  panel saves invalidate those tags.
- Panel pages are `noindex` and `robots.txt` disallows `/admin`.

The post body uses a plain-text syntax (`## Apartado`, `### Subapartado`, `- lista`, `+ resumen`,
`![descripción](/images/foto.jpg) pie`, `! Título: aviso`), parsed into structured blocks
(`src/modules/blog/domain/post-body-text.ts`); stored content is never rendered as raw HTML.
