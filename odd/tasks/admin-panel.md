# Admin panel with Supabase login

## Objective
A real admin at `/panel` with Supabase Auth login (email + password), working in production, with three sections:
**Posts** (create/edit/delete, existing editor), **Leads** (contact form requests), **Ajustes** (site phone number only, for now).

## Problem / why
The panel is gated by `PANEL_DEV_ENABLED` (dev only), and posts and leads live in memory (lost on restart, useless on Vercel).

## Scope / constraints
- Supabase project `ellircoiukqemibesale` (eu-west-1). Schema: `supabase/migrations/20261204120000_admin_panel_schema.sql` (applied).
- Admin = signed-in user whose `app_metadata.role = 'admin'` (never user_metadata). Users are created in the Supabase dashboard; no public sign-up screen.
- Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (publishable, safe for the browser). No service-role key.
- Without those env vars the site falls back to the in-memory adapters and the panel stays 404.
- Public pages keep Cache Components: public reads use a cookie-less client inside `'use cache'` + `cacheTag`; panel writes invalidate the tags.
- Panel UI copy in Spanish (client-facing), code in English. Bun only.

## Tasks
- [x] T1 Schema + RLS for `posts`, `contact_messages`, `site_settings` (inline route; applied via MCP; advisors: 0 lints; anon cannot read leads — verified)
- [x] T2 Supabase deps (pinned) + clients (public, server-with-cookies) + config detection (delegated writer; `@supabase/supabase-js@2.120.0`, `@supabase/ssr@0.12.7` exact; config test RED→GREEN 5/5; tsc clean)
- [x] T3 Supabase adapters: posts, contact messages (+ list/delete for the panel), site settings (delegated writer; T2 commit `72e08ee`; row-mapping, contact in-memory list/delete, phone validation and `updateSitePhone` tests RED→GREEN; `bun run test` 148/148, lint clean, tsc clean, build passes with fallbacks)
- [x] T4 Auth: Proxy session refresh, `/panel/login`, logout, admin guard replacing `PANEL_DEV_ENABLED` (delegated writer; T3 commit `e7d1a9a`; `isAdminClaims` test RED→GREEN; tests 153/153, lint clean, build passes; dev server: `/panel`, `/panel/login`, `/panel/sin-acceso` → 404 without Supabase env)
- [x] T5 Panel sections: nav (Posts · Leads · Ajustes · Salir), Leads list, Ajustes phone form (delegated writer; T4 commit `7f4c16d`; typegen + tsc clean, lint clean, tests 156/156, build passes)
- [x] T6 Public site reads the phone from settings (fallback to `site.phone`) (delegated writer; T5 commit `f9b16c9`; tsc + lint clean, tests 156/156, build passes with public pages still prerendered (○); dev server `/es` 200, `/es/contacto` 200, `/panel` 404)
- [x] T7 Full checks: lint, typegen + tsc, tests, build (delegated writer; T6 commit `284406c`; without Supabase env: lint clean, typegen + tsc clean, tests 156/156, build 63/63 pages, dev `/es` 200 and `/panel` 404; with the project's URL + publishable key passed inline: build passes with the empty blog, `next start` → `/panel*` 307 to `/panel/login`, `/panel/login` 200, `/es` 200 showing the default phone. Fix found: page-level `redirect()` streamed a 200, so Proxy now redirects signed-out panel requests.)

Route: T1 inline (MCP). T2–T7 delegated to one writer (2+ non-trivial files).

## Acceptance
- `/panel` redirects to `/panel/login` when signed out; non-admin users get no data (RLS) and a "sin acceso" screen.
- Admin can create/edit/delete posts, read/delete leads, change the phone; public pages reflect changes.
- Contact form stores leads in Supabase.
- lint, tsc, tests, build all green.

## Pending user actions
- Add env vars locally (`.env.local`) and in Vercel.
- Create the admin user in Supabase (Authentication → Users → Add user); then set `app_metadata.role = 'admin'`.
- Turn off public sign-ups in Supabase Auth settings (defence in depth).

## Progress
- T1 done 2026-12-04.
- T2 done 2026-12-04: `src/lib/supabase/{config,public-client,server-client}.ts`; secret keys (`sb_secret_`) are refused as configuration.
- T3 done 2026-12-04: `SupabasePostRepository` / `SupabaseContactMessageRepository` / `SupabaseSiteSettingsRepository`; public post reads go through `'use cache'` + `cacheTag('posts')` + `cacheLife('hours')`, phone through `getSitePhone()` (`cacheTag('site-settings')`, falls back to `site.phone`); panel saves call `updateTag('posts')`. A slug conflict from storage (`posts_locale_slug_key`) maps to `SlugInUseError` → slug field error. Blog `generateStaticParams` returns a placeholder slug when a language has no published post (Cache Components rejects empty params).
- T4 done 2026-12-04: `PANEL_DEV_ENABLED` / `panel-access.ts` removed; the panel exists only when Supabase is configured. Proxy refreshes the session on `/panel*` (`src/lib/supabase/proxy-session.ts`). `src/lib/panel-guard.ts`: `requirePanelAdmin()` (pages: signed out → `/panel/login`, non-admin → `/panel/sin-acceso`), `getPanelAdmin()` (actions → `rejected`), all from `getClaims()`. README still documents `PANEL_DEV_ENABLED` (outside the writer's edit surface).
- T5 done 2026-12-04: sidebar Artículos · Nuevo artículo · Solicitudes (`/panel/leads`) · Ajustes (`/panel/ajustes`) · Ver la web, plus the signed-in email and «Salir». «Leads» is labelled «Solicitudes» in the Spanish UI. `DeletePostButton` became the generic `DeleteButton` (posts and requests). Ajustes saves the phone (`updateSitePhone`) and calls `updateTag('site-settings')`.
- T6 done 2026-12-04: header, mobile menu, footer, floating WhatsApp button, contact page/aside, home CTA and service aside read `getSitePhone()`; `phoneHref(phone)` / `whatsappHref(phone)` take the resolved number.
- T7 done 2026-12-04: Proxy answers signed-out `/panel*` requests (except `/panel/login`) with a 307 to the login page, keeping refreshed cookies; `src/lib/panel-paths.ts` holds the shared paths. Sign-in with real credentials not exercised (no admin user yet). README still mentions `PANEL_DEV_ENABLED`.

## Next step
User actions above (env vars, admin user with `app_metadata.role = 'admin'`, disable sign-ups), then sign in on a preview deploy and try one post, one lead and the phone. Update README (panel section).
