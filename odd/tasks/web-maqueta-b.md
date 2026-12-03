# Feature: web-maqueta-b

## Objective
Build the proyectosrusticos.com website from the "Maqueta B — Colores de Canarias (Tenerife)" design canvas
(https://claude.ai/artifact/1hLbaCzdkUFpcpqq6pXtDa, files `project/b/*.dc.html`) using Next.js (App Router) and Supabase.

## Problem / Why
The design exists only as a canvas mockup. The client needs a real site: public pages, a blog backed by a
database, a contact form that stores messages, and a client panel to manage blog posts.

## Scope
Screens (from Maqueta B): Inicio, Servicio (template), Blog (list), Post (article), Contacto, Quién soy, Panel del blog.
`Sistema-de-color` is the source of design tokens, not a page.

## Constraints
- Runtime: Bun 1.4 only (no Node, no Docker → no local Supabase stack; remote Supabase project required).
- Next.js App Router + TypeScript + Tailwind CSS; `@supabase/ssr` for auth/session.
- Artifact language: English for code/identifiers; UI copy stays in Spanish (the site's language, as in the mockup).
- Faithful to Maqueta B colors, typography and layout; responsive at phone width.
- Planning heuristic ~400 authored changed lines per task (advisory only).

## Delivery strategy
`ask-on-risk` (default). Forecast: well above 400 lines total → chain strategy to be asked before exceeding budget.

## Tasks
- [x] T1 — Scaffold Next.js (bun), design tokens from Sistema de color, fonts, shared layout (header/nav/footer). Route: delegated (writer trigger: 2+ non-trivial files). Commit `aef3ad5`.
- [x] T2 — Inicio page from `b/Inicio.dc.html`. Route: delegated. Commit `f96a37f`.
- [x] T3 — Servicio (`/servicios/[slug]`), Quién soy, Contacto (layout) pages. Route: delegated (run A; writer trigger: 2+ non-trivial files). Commit `6f87f2c`.
- [x] T4 — Blog list + Post detail behind a `PostRepository` port with an in-memory adapter (static seed). Route: delegated (run A; writer trigger). Commit `3f64a12`.
- [x] T5 — Contact form: server action + validation, behind a `ContactMessageRepository` port (in-memory adapter). Route: delegated (run B; writer trigger: 2+ non-trivial files). Commit `596adef`.
- [x] T6 — Panel del blog UI (list/create/edit/delete posts) against the port; no auth, dev guard. Route: delegated (run B; writer trigger). Commit `fd58365`.
- [x] T7 — Legal pages (aviso legal, privacidad, cookies) placeholders + 404 + sitemap/robots/metadata. Route: delegated (run B; writer trigger). Commit `2914d6b`.
- [x] T9 — Design polish from a visual review: home services grid (all 6), process steps in one row, contact form
  layout + required markers, service CTA vs footer, custom FAQ chevron, footer credit removed, brand app icon.
  Route: delegated (writer trigger: 2+ non-trivial files). Commits `2d13f96`, `138ddc9`, `ccccfc4`, `cc74534`,
  `a7b00ed`, `6daaa59`.
- [x] T10 — UX/UI study improvements: mobile quick contact bar + desktop header phone, hero promise line,
  outlined home service cards, hidden empty sections (home blog flag, contact map placeholder), touch targets,
  tight section heading leading, service-area zone cards. Route: delegated (writer trigger: 2+ non-trivial files).
  Commits `f17d56b`, `a474d0b`, `8e81f44` + `6885779` (process section reverted to light), `f584f2c`, `3c9e8e6`,
  `7502bc5`.
- [x] T11 — Full-screen mobile menu (services and main links as big text rows, contact block, focus trap, scroll
  lock, enter/exit motion), `viewport-fit=cover`, and the mobile quick-contact bar replaced by a floating WhatsApp
  button. Route: delegated (writer trigger: 2+ non-trivial files). Commits `fa967f6`, `cdbce66`, `cfe1ffb`,
  `8310e6c` (user change: no photo cards).
- [x] T12 — Desktop "Servicios" dropdown (disclosure, hover + click), collapsible "Servicios" group in the mobile
  menu, and the mobile menu kept closed at desktop width. Route: delegated (writer trigger: 2+ non-trivial files).
  Commits `a3a462d`, `b398bb7`, `94e1062`.
- [x] T13 — Spanish + English public site (like triviumtenerife.com). Route: delegated (writer trigger: 2+
  non-trivial files; mapping done by the writer). Commits `f6c189b`, `27ab5ed`, `8452f1d`, `f3b936d`, `e918461`,
  `98222d2` (only the last is a verified build; the split is by concern, intermediate commits do not compile alone).
  - [x] T13.1 Per-locale blog domain: `Post.locale` + `translationKey`, per-locale port and in-memory adapter,
    `findTranslations`, per-locale slug uniqueness, translation linking in `savePost` (test-first).
  - [x] T13.2 Contact domain returns error codes; `localizeContactErrors` maps them per locale (test-first).
  - [x] T13.3 Route map `src/i18n/routes.ts` + pure `routeRequest` policy used by `src/proxy.ts` (test-first).
  - [x] T13.4 Typed dictionaries `src/i18n/dictionaries/{es,en}.ts`, localized content modules, every page under
    `app/[lang]` with per-locale `generateMetadata` and `generateStaticParams`.
  - [x] T13.5 Language switcher (desktop header + mobile menu row).
  - [x] T13.6 Panel: root layout of its own, "Idioma" + "Traducción de" selects, language in the post list.
  - [x] T13.7 Bilingual sitemap with hreflang alternates; localized global 404.
- [ ] T8 — Supabase (BLOCKED: user decision on project): schema + RLS migrations, `@supabase/ssr`, Supabase adapters for both ports, panel auth.

## Acceptance criteria
- `bun run build` and `bun run lint` pass.
- Each page visually matches its Maqueta B artboard (colors, type, sections, copy).
- Blog/contact/panel data flow through Supabase with RLS enabled.

## Checks
- `bun run lint`, `bun run test` (Vitest, added in T4), `bun run build` per task. Static UI pages have no meaningful RED
  (exception: structural checks + HTTP smoke instead); domain/adapter logic is test-first.

## Progress
- Repo initialized, branch `feat/web-maqueta-b` (base commit 54441b2).
- T1 done (`aef3ad5`): Next.js 16.4 (App Router, Cache Components, Turbopack) scaffolded with Bun; Tailwind v4 `@theme` tokens
  (`--color-brand*`, `--color-accent*`, `--color-surface*`, `--color-ink*`, `--color-on-dark*`, `--color-disabled*`,
  `--color-border*`, `--color-error`, `--color-success`, type scale `--text-*`, `--radius-card`), default palette reset;
  fonts Bricolage Grotesque (opsz) + Source Sans 3 via `next/font/google`; `SiteHeader` (`overlay`/`solid` variants,
  active item via `activeKey` prop instead of `usePathname` to avoid Cache Components Suspense on dynamic routes),
  client `MobileMenu` below `lg`, `SiteFooter` in root layout, skip link; design photos copied to `public/images/`.
- T2 done (`f96a37f`): home sections in `src/components/home/` (hero, credentials, services, about, process, service
  area, latest posts, FAQ, CTA); static content in `src/content/` (`site`, `navigation`, `services`, `posts`).
- Rationale: interior pages render `<SiteHeader variant="solid" activeKey=… />`; home renders the overlay variant
  absolutely positioned over the hero so the banner landmark stays outside `<main>`.

## Verification evidence (T1 + T2)
- Test-first exception: no test runner; static UI has no meaningful RED. Structural checks instead.
- `bun run lint`: pass (no output) after T1 and after T2.
- `bun run build`: pass after T1 and after T2 (`/` prerendered static).
- Smoke: `next start` → `/` HTTP 200, `lang="es"`, title "Proyectos Rústicos", 7 images, `/_next/image` 200 image/jpeg.
- Not checked: visual comparison in a browser at desktop/phone widths.

## Verification evidence (T3 + T4)
- T3 test-first exception: static UI pages, no meaningful RED. Checks: lint pass, build pass; `next start` smoke →
  `/contacto`, `/quien-soy`, `/servicios/{proyectos-y-legalizaciones,palmeras-y-arbolado}` 200; per-service `<title>`.
- T4 RED: 15 repository tests written first against a stub adapter (methods throw) → `15 failed`. GREEN after implementing
  `InMemoryPostRepository` → `15 passed`. `post.test.ts` (reading time, category guard) and `content/blog.test.ts`
  (search-param parsing/`blogHref` round trip, date format) were written after their small implementations (no RED observed).
- Final: `bun run lint` pass; `bun run test` 3 files / 23 tests pass; `bun run build` pass (25 pages; `/blog` and unknown
  `[slug]`s partial prerender, known slugs static).
- Smoke: `/blog` shows "Empieza aquí" + featured + 6 cards + pagination (2 pages); `?tema=Ayudas` → "Blog: Ayudas" with
  category description, no editorial picks; `?q=zzz` → empty state; `?pagina=2` marks page 2 current; post page renders
  summary/note blocks, related "Más sobre …", share links; draft slug → not-found UI with `noindex`; home lists 3 newest
  published posts (draft excluded) with formatted dates.
- Not checked: visual comparison in a browser at desktop/phone widths.

## Verification evidence (T5–T7)
- T5 RED: 12 validation + 3 use-case tests written first; missing module → 2 files failed, then throwing stubs →
  `19 failed`. GREEN after implementing `validateContactMessage`, `submitContactMessage`, the in-memory adapter
  (one fix: phone regex rejected "(+34) …") → 42 passed.
- T6 RED: 3 `getById` tests → `3 failed`; GREEN → 45 passed. Then 26 tests for body-text parse/format,
  `slugify`, `validatePostForm`, `savePost` against `export {}` stubs → `26 failed`; GREEN → 71 passed.
- T7: static pages/metadata, no meaningful RED (structural checks + smoke).
- Final: `bun run lint` pass; `bun run test` 9 files / 71 tests pass; `bun run build` pass (33 pages, Proxy).
- Smoke (`next start`): `/`, `/contacto`, `/quien-soy`, `/blog`, `/blog/articulo-ayudas`, known service,
  `/aviso-legal`, `/privacidad`, `/cookies`, `/sitemap.xml` (23 URLs), `/robots.txt` (`Disallow: /panel`) → 200;
  `/servicios/no-existe`, `/servicios/%E0`, `/no-existe` → 404 with the custom not-found (header + footer);
  `/panel`, `/panel/nuevo`, `/panel/seed-1` → 404 without the flag, 200 with `PANEL_DEV_ENABLED=true`
  (`noindex, nofollow`, dev notice). No-JS contact post: invalid → field errors + `aria-invalid` + echoed
  values; valid → "Mensaje enviado", log line holds only the id; honeypot → same answer, nothing stored.
  No-JS panel: publish → 303 to `/panel/<id>?guardado=published`, post visible on `/blog`, `/` and its page;
  duplicate slug → field error in the action state; delete → 303 `/panel?eliminado=1`, list count drops.
- Not checked: browser visual comparison at desktop/phone widths; JS-path interactions (toolbar, confirm,
  pending state) only by build/type checks.

## Verification evidence (T9)
- Test-first exception: static UI/styling, no meaningful RED. Structural checks + HTTP smoke instead.
- `bun run lint`: pass. `bunx tsc --noEmit`: pass. `bun run test`: 9 files / 71 tests pass. `bun run build`: pass
  (`/icon.svg` static route).
- Smoke (dev server :3000): `/`, `/contacto`, `/servicios/proyectos-y-legalizaciones`, `/quien-soy`, `/icon.svg` → 200;
  `/favicon.ico` → 404; "Fotos de ejemplo" absent; "Industria agroalimentaria" on home; `<link rel="icon"
  href="/icon.svg…" type="image/svg+xml">`; contact shows "* Obligatorio" and two "(opcional)"; built CSS contains
  `@2xl:grid-cols-4`, `group-open/faq:rotate-180`, `::-webkit-details-marker`.
- Not checked: browser visual comparison at desktop/tablet/phone widths.

## Verification evidence (T10)
- Test-first exception: static UI/styling, no meaningful RED. Structural checks + HTTP smoke instead.
- `bun run lint`: pass. `bunx tsc --noEmit`: pass. `bun run test`: 9 files / 71 tests pass. `bun run build`: pass.
- Smoke (dev :3000, runs with `PANEL_DEV_ENABLED=true`): `/`, `/contacto`, `/servicios/proyectos-y-legalizaciones`
  → 200 with "Contacto rápido"; home has the "Te respondo en …" line and no "Del blog"; contacto has no
  "Mapa de Tenerife". `/panel` → 200 on dev (flag on); on `next start -p 3100` without the flag `/panel` → 404 and
  no "Contacto rápido", `/` and `/contacto` → 200 with it. Built CSS wraps `hover:` in `@media (hover: hover)`.
- Contrast computed for the dropped `--color-accent-on-dark` (#e2a07f on #23211f): 7.31:1 (unused after the revert).
- Not checked: browser visual comparison at desktop/tablet/phone widths; iOS safe-area behaviour on a device.

## Verification evidence (T11)
- RED: `src/components/layout/focusTrap.test.ts` (6 tests) against a throwing stub → `6 failed`; GREEN after
  implementing `focusTrapTarget` → 10 files / 77 tests pass. The rest is static UI/interaction (no meaningful RED).
- `bun run lint`: pass. `bunx tsc --noEmit`: pass. `bun run test`: 10 files / 77 tests pass. `bun run build`: pass.
- Smoke (dev :3000): `/` 200 with the closed dialog markup (`role="dialog" aria-modal="true"
  aria-label="Menú principal" data-state="closed" inert`), `<meta name="viewport" content="width=device-width,
  initial-scale=1, viewport-fit=cover">`, `aria-label="Escribir por WhatsApp"`, no "Contacto rápido"; `/blog` 200;
  `/quien-soy` marks "Quién soy" `aria-current="page"` in the menu. After the text-row change: no `<img>` inside
  the dialog; rows in order: the 6 service names, Cómo trabajo, Quién soy, Blog, Contacto; `/blog` marks Blog.
  Checks re-run: lint pass, tsc pass, 10 files / 77 tests pass, build pass. Dev CSS contains the `@starting-style` rules
  (after the base utilities), `transition-behavior`, `duration-220`/`data-[state=closed]:duration-160`.
- Not checked: open/close, focus trap, scroll lock and motion in a real browser; iOS safe areas on a device.

## Verification evidence (T12)
- RED: `src/components/layout/servicesDropdownState.test.ts` (9 tests) against a throwing stub → `9 failed`; GREEN
  after implementing `dropdownReducer` → 11 files / 86 tests pass.
- Test-first exception for the mobile menu fix: it is `matchMedia`/document-listener wiring inside an effect with no
  pure logic beyond `matches`, and Vitest runs in the `node` environment (no DOM; adding jsdom would be a new dependency).
- `bun run lint`: pass. `bunx tsc --noEmit`: pass. `bun run test`: 11 files / 86 tests pass. `bun run build`: pass.
- Smoke (dev :3000): `/` and `/servicios/ayudas-y-subvenciones` → 200; both contain the dropdown button
  `aria-expanded="false" aria-controls=…` and its closed `inert` panel with the 6 `/servicios/*` links; on the service
  page the "Ayudas y subvenciones" panel link has `aria-current="page"`. The mobile "Servicios" row button is
  `aria-expanded="false"` and its region is `inert` + `grid-rows-[0fr]` (collapsed on service pages too). Dev CSS
  contains the `starting:scale-98` rule.
- Not checked: hover/click/Escape/outside-click behaviour, motion and the mobile collapse in a real browser.

## Verification evidence (T13)
- RED → GREEN: blog domain (19 failed → pass), contact codes (1 failed → pass), `routes`/`request-routing`/
  `contact-errors` (modules missing → pass), `content/blog` (7 failed → pass). Final: 14 files / 118 tests pass.
- `bun run lint`: pass. `bunx tsc --noEmit` (after `bunx next typegen`): pass. `bun run build`: pass (`/es` + `/en`
  prerendered for every page, 16 post paths, 12 service paths).
- Prod smoke (`next start -p 3100`, no `PANEL_DEV_ENABLED`): `/` → 307 `/es` (`Accept-Language: en-GB` → `/en`,
  `Vary: Accept-Language`); `/servicios/ayudas-y-subvenciones` → 308 `/es/servicios/ayudas-y-subvenciones`;
  `/blog?tema=Ayudas` → 308 `/es/blog?tema=Ayudas`; `/es`, `/en`, `/es/servicios/ayudas-y-subvenciones`,
  `/en/services/grants-and-subsidies`, `/es/contacto`, `/en/contact`, `/es/quien-soy`, `/en/about`, legal pages,
  `/es/blog`, `/en/blog` → 200; `/en/servicios/…`, `/es/services/…`, `/fr`, `/es/no-existe`, `/en/a/b`,
  `/servicios/no-existe`, `/panel`, `/panel/nuevo` → 404 with the full not-found HTML (header + footer, `noindex`).
  `<html lang="es">` on `/es`, `lang="en"` on `/en`; canonical, es/en/x-default alternates and `og:locale`
  `es_ES`/`en_GB` per page. `/en/blog` lists only the 5 English posts. `/es/blog/articulo-ayudas` ↔
  `/en/blog/grants-article` carry the hreflang pair and switch to each other; untranslated
  `/es/blog/articulo-catastro` has only es + x-default and its switcher goes to `/en/blog`. Contact labels in each
  language; the English form links `/en/privacy`. Sitemap: 41 URLs with `xhtml:link` alternates. Dev (:3000, flag on):
  `/panel` 200, editor shows "Idioma" and "Traducción de" (optgroups Español / Inglés).
- Not checked: contact action POST per locale, switcher and menus in a real browser.

## Native review (RDD)
- Assess `54441b2..dca1b5a` (untracked excluded): risk `medium`, `review_due: slice_budget_reached` (41 paths, 2177 lines).
- Preflight STATUS stopped at `collect: intended_untracked_selection_required` (untracked: `.atl/`, `AGENTS.md`);
  the selection JSON schema is not documented by the CLI and a guessed payload was refused (`invalid_request`).
  Status: unavailable / pending user decision. Engram mirror: pending (auto-mode could not review mem_save).

## Open notes
- T13 decisions:
  - URL map (public ↔ internal folder under `app/[lang]/(site)`): `/es` ↔ `/en`; `servicios/<es>` ↔
    `services/<en>`; `quien-soy` ↔ `about`; `contacto` ↔ `contact`; `blog` ↔ `blog`; `aviso-legal` ↔ `legal-notice`;
    `privacidad` ↔ `privacy`; `cookies` ↔ `cookies`. Folders use the English names; Proxy rewrites Spanish paths to
    them, and the foreign or internal spelling (`/es/services/…`, `/en/servicios/…`) is a 404.
  - Service slugs: proyectos-y-legalizaciones ↔ projects-and-permits; ayudas-y-subvenciones ↔ grants-and-subsidies;
    peritaciones-y-tasaciones ↔ expert-reports-and-valuations; topografia-catastro-y-registro ↔
    surveying-cadastre-and-land-registry; industria-agroalimentaria ↔ agri-food-industry; palmeras-y-arbolado ↔
    palms-and-trees. Blog params: es `q/tema/pagina`, en `q/topic/page`; legacy `?tema=Ayudas` still matches.
  - Redirects: `/` → 307 (Accept-Language may pick `en`, so it must not be cached as permanent); legacy unprefixed
    URLs → 308 to `/es/…` only when the whole path matches a route (unknown → 404).
  - 404s: Proxy rewrites to the unmatched `/_no-disponible/404` with the locale in a request header;
    `app/global-not-found.tsx` (`experimental.globalNotFound`) answers with a real 404 and full HTML. Its static
    shell has `<html lang="es">`; the localized body carries `lang`. A thrown `notFound()` under `app/[lang]` only
    yields an error shell + RSC payload with Cache Components, so it is kept for unknown/draft posts only (200 +
    `noindex`, unchanged limitation: Proxy does not read the post repository).
  - Root layouts: `app/[lang]/layout.tsx` (site, `<html lang>` from the root param) and `app/panel/layout.tsx`
    (Spanish, unprefixed). Panel saves revalidate `/[lang]` (layout) and `/sitemap.xml`.
  - Blog split: each post has one locale; translations share `translationKey` (set from "Traducción de", else the
    post id). hreflang only for existing translations, x-default only if the Spanish one exists.
  - Translations for client review: "Expert reports and valuations", "Land Registry extract (nota simple)",
    "APPCC (HACCP)", "Registered engineer no."; `site.ts` placeholders (`[plazo]`, `[Teléfono]`, hours) stay Spanish.
- `AGENTS.md` generated by create-next-app is left untracked (outside writer surface); `next dev` re-creates it.
- Nav "Servicios" points to `/es#servicios` / `/en#services` (no services index route planned).
- Credentials band markup in mockup is malformed (empty cells); rendered as two centered items.

- T3/T4 decisions:
  - `Service` gained `name` (breadcrumbs, link lists, contact select) and `detail` (hero, includes, situations, steps, FAQ,
    requirements). Only "Proyectos y legalizaciones" has mockup copy; the other five use bracketed placeholders, their
    `summary` as the includes note (Agroalimentaria: the mockup's blog category description), and a reused photo.
  - Root metadata now uses a `%s | Proyectos Rústicos` title template and `metadataBase` = `site.url`.
  - Blog module: `src/modules/blog/{domain/post.ts, domain/post-repository.ts, infrastructure/in-memory-post-repository.ts,
    index.ts}`; `getPostRepository()` in `index.ts` is the single adapter switch. Seed in `src/content/posts.ts`.
    Public reads (`listPublished`, `getBySlug`, `listRecent`) return published posts only, newest first;
    `listPublished` also takes `query` (title/excerpt, case- and accent-insensitive) because the mockup has a search box.
    `save` rejects a slug used by another post. No `getById` yet (T6 may need it for editing drafts).
  - Post body = structured plain-text blocks (`summary`, `heading` 2/3, `paragraph`, `list`, `image`, `note`) rendered by
    `PostBody` (no raw HTML). Reading time computed from the body at 200 wpm.
  - Blog URL params: `?q=&tema=&pagina=` (GET `next/form`), page size 6. "Empieza aquí" and the featured article are
    editorial slug picks in `src/content/blog.ts`, shown only on the unfiltered first page.
- Mockup deviations: pagination shows the real page count (2 with the seed) instead of a fixed 1–3; home "Del blog" now
  shows the 3 newest seed posts (images differ from the home mockup); seed dates are formatted real dates instead of
  "[Fecha]"; contact hero uses `site.responseTime` ("[plazo]") instead of "[plazo habitual]"; contact select values are
  service slugs; "Anterior" is a disabled span on page 1; avatar/author bio placeholders kept; new copy only for the blog
  empty state ("No hay artículos que coincidan con tu búsqueda.") and "Enlace copiado".
- Open for T5: required fields chosen as name, phone, message and privacy consent (email optional) — confirm with the
  client. The form posts `multipart/form-data` with `method="post"` and no action yet.
- Open: unknown `/servicios/*` and `/blog/*` slugs render the not-found UI with HTTP 200 + `noindex` (documented Cache
  Components behavior once streaming has started; `dynamicParams` is unavailable). A proxy check could return a real 404
  (T7). The header CTA does not get `aria-current` on `/contacto` (mockup marks it).
- Vitest runs with `pool: "threads"`: Bun cannot run Vitest's default child-process pool.

- T5–T7 decisions and deviations:
  - Contact module `src/modules/contact/{domain,application,infrastructure,index.ts}`; validation is a pure
    function (no zod: small rule set, Spanish messages). Required: name, phone (9–15 digits), message, privacy;
    email optional (format checked); municipality optional; work type must be a listed option; honeypot
    `website`. The action (`src/app/(site)/contacto/actions.ts`) logs only the generated id.
  - Attachments input is rendered **disabled** with a bracketed note: no file storage yet and the default 1 MB
    server action body limit would reject photos (next.config is outside the edit surface). Re-enable in T8.
  - Public pages moved into a `(site)` route group so the panel has no site footer; root `not-found.tsx`
    renders its own header and footer.
  - Panel gate: `src/lib/panel-access.ts#isPanelEnabled` is the single switch; `src/proxy.ts` returns a real
    404 for `/panel*` (pages and action POSTs) when disabled; pages also call `assertPanelEnabled()`
    (`connection()` + `notFound()`); actions return `rejected`. Panel layout sets `instant = false`.
  - Panel editor deviations from Panel.dc.html: plain-text block syntax instead of a rich editor; toolbar has
    Apartado/Subapartado/Lista/Resumen/Imagen/Aviso (no Negrita/Cursiva/Enlace: blocks have no inline
    formatting); "Estado" is read-only and set by "Guardar borrador"/"Publicar" (no "Programado"); cover
    image is a select over `src/content/images.ts` (no uploads); "Servicio relacionado" omitted (no domain
    field); sidebar lacks "Imágenes" and "Consultas recibidas"; "Vista previa" became "Ver en la web" for
    published posts. Post gained optional `seoTitle`/`seoDescription`, used by the post page metadata.
  - Panel without JS: saves and deletes work; validation errors are returned in the action payload but not
    rendered into the HTML of the request-time panel pages (the contact page, static, does render them).
  - Root title template is now `%s · Proyectos Rústicos`; `site.url` reads `NEXT_PUBLIC_SITE_URL`.
  - Proxy 404 for unknown service slugs only. Blog slugs are not checked in Proxy: posts live in the
    repository and the Next docs say Proxy must not rely on shared modules/globals. Unknown `/blog/*` stays
    200 + `noindex`, and its not-found UI arrives via the RSC payload (not in the initial HTML).
  - `.env.example` is matched by `.gitignore` (`.env*`) and was added with `git add -f`.
- T9 decisions:
  - Home services: featured full-width photo card + 5 sand cards (Agroalimentaria added; Palmeras lost its photo
    wide card) on a 6-column desktop grid (3 + 2 wide), 2 + 2 + 1 wide on tablet, stacked on phone. Agroalimentaria
    `summary` = the mockup's blog category description; `outcome` is a bracketed placeholder awaiting client copy.
  - Home "Cómo trabajo": 4 steps in one row (`lg`), 2 × 2 (`sm`), 1 column; "Qué necesito de ti" became a sand
    horizontal panel underneath. Service "Cómo lo hacemos" uses a container query (`@sm` 2 cols, `@2xl` 4 cols)
    because its column width depends on the aside.
  - Contact form: explicit 1/2-column grid (Nombre + Teléfono, Email + Municipio, then full-width rows); required
    labels get an `aria-hidden` accent asterisk (meaning carried by `required`), optional ones "(opcional)";
    legend "* Obligatorio"; municipality placeholder shortened to "Ej.: La Orotava o Güímar" to avoid truncation.
  - `CtaBand` (service pages, Quién soy) is now a sand band with a 6px toba top rule instead of dark, so it no longer
    merges with the footer. Home `ContactCta` stays photo-backed (texture separates it from the footer).
  - Shared `src/components/ui/FaqItem.tsx`: `<details>/<summary>` with the native marker hidden and an accent
    chevron rotating 180° (200 ms ease-out, `motion-reduce:transition-none`).
  - App icon `src/app/icon.svg` (toba rounded square + off-white terraced-field steps); `favicon.ico` deleted.
    `apple-icon.png` skipped (outside the T9 edit surface).
- Open: required contact fields still to confirm with the client; legal content must come from a lawyer.
- T10 decisions:
  - Icons shared from `src/components/ui/icons.tsx` (`PhoneIcon`, `WhatsAppIcon` filled Simple Icons glyph,
    `EmailIcon`, `ClockIcon`, `MapPinIcon`); `ContactAside` and the new bar use them.
  - `QuickContactBar` (`src/components/layout/QuickContactBar.tsx`): fixed bottom `nav` "Contacto rápido" below
    `lg`, "Llamar" (primary) + "WhatsApp" (outline), 52px buttons, `z-20` (header and its menu panel are `z-30`),
    `pb-[env(safe-area-inset-bottom)]`. `QuickContactSpacer` (same height, picón so it extends the footer) is
    rendered after the footer in the `(site)` layout only; the panel and root not-found get neither. No
    `viewport-fit=cover` is set, so the safe-area inset is 0 today (harmless, ready if it is enabled).
  - Desktop header shows `site.phone` as a `tel:` link with the phone icon before the CTA
    (`aria-label="Llamar al …"`, colour via `--header-fg` on the home overlay).
  - Home hero: "Te respondo en {responseTime} · Estudio previo desde {studyPrice}" under the buttons.
  - User change of plan: "Cómo trabajo" was first made a dark picón band (commit `8e81f44`, with a
    `--color-accent-on-dark` token at 7.31:1), then reverted to the light `surface` band with accent numbers and
    the sand "Qué necesito de ti" panel (`6885779`, same as `092ae21`); the token was dropped.
  - Home backgrounds now: hero dark → credentials sand → services surface → about sand → process surface →
    service area sand → FAQ surface (items sand) → CTA photo. "Del blog" is behind
    `site.features.homeLatestPosts` (false until real articles exist); when enabled it is surface and touches the
    FAQ surface, so one of them needs another background then (comment in `src/app/(site)/page.tsx`).
  - Home service cards: `surface` with `border-border`, hover border/shadow (200 ms, `motion-reduce:transition-none`;
    Tailwind v4 `hover:` is already `@media (hover: hover)`).
  - Touch targets: footer links `inline-flex min-h-11 lg:min-h-0` (column gap 4px on mobile), desktop nav links
    `min-h-11`, privacy checkbox 24px with a 44px label row.
  - `--text-section--line-height: 1.08` + `text-balance` on `SectionHeading` (the FAQ heading inherited the body
    1.5 leading because the token had no line height).
  - "Dónde trabajo": four surface zone cards with a map-pin icon; comment notes a real map image can be added.

- T11 decisions:
  - `MobileMenu` (client shell: hamburger, dialog, top row with wordmark + close, behaviour) receives its body as
    children from the server `MobileMenuContent` (cards, links, contact block), so service data is not shipped as
    client props. Links close the menu through one delegated click handler on the dialog.
  - Dialog stays mounted: closed is `display: none` + `inert`;
    entry uses `@starting-style` (opacity 0, `translate-y-2` only under `motion-safe`) and exit keeps it displayed
    with `transition-discrete` (220 ms in, 160 ms out, `ease-out-strong`). Open values are the base classes because a
    `[data-state=open]` selector would outrank the single-class `starting:` rules. `z-40` inside the header (`z-30`).
  - Focus: close button on open, hamburger on close (`preventScroll`), Tab/Shift+Tab wrap via `focusTrapTarget`;
    Escape closes; `matchMedia("(min-width: 64rem)")` closes it at `lg`; body `overflow` saved and restored.
    The home header's `.on-dark` white focus ring is reset to accent inside the light dialog.
  - Text links: main nav minus "Servicios" (shown as cards) plus "Contacto" (`/contacto`, never active: no nav key).
  - User change of plan: the service photo cards (first commit, `next/image`, `alt=""`) were replaced by a plain list:
    a "Servicios" label (meta, muted, uppercase) then the 6 `service.name`s as 24px display rows (≥56px, divider,
    chevron), then the other links in the same rows. No images in the menu.
  - Active service row: `SiteHeader`/`MobileMenuContent` accept `activeServiceSlug`, but the service page
    (`src/app/(site)/servicios/[slug]/page.tsx`, outside the T11 edit surface) does not pass it yet.
  - Menu UI copy lives in `src/components/layout/mobileMenuCopy.ts` (one object, ready for the i18n dictionary);
    nav labels/hrefs and service names still come from `src/content/*`.
  - `viewport` export in the root layout: `width=device-width, initial-scale=1, viewport-fit=cover`.
  - User change: the two-button mobile bar and its spacer were removed; `WhatsAppButton`
    (`src/components/layout/WhatsAppButton.tsx`) is a 56px toba circle, bottom-right, `z-20` (covered by the open
    menu), hidden at `lg`. Footer bottom padding is `pb-24` below `lg` so the button does not cover its last links.

- T12 decisions:
  - `ServicesDropdown` (client: button, hover timer, document Escape/pointerdown listeners, focus-out) receives its
    panel body from the server `ServicesDropdownPanel` (6 services: `name` + truncated `summary`, one 360px column,
    two columns / 640px from `xl`; then "Ver todos los servicios" → the `mainNav` "Servicios" href `/#servicios`).
    Open/close logic is the pure `dropdownReducer` (`servicesDropdownState.ts`): a click pins the panel (a click on a
    hover-opened panel pins it instead of closing it; a second click closes); hover opens unpinned and only an
    unpinned panel closes after `HOVER_CLOSE_DELAY_MS` (150 ms). Hover only for `pointerType === "mouse"` and
    `(hover: hover)`. Route change is covered by the link-click close and the header remount per page (no
    `usePathname`, to avoid an uncached-data read under Cache Components).
  - Panel stays mounted like the mobile dialog (`hidden` + `inert` closed, `@starting-style`, `transition-discrete`):
    opacity + `translate-y-1` + `scale-98` (transforms under `motion-safe`), 160 ms in / 120 ms out, `origin-top`,
    `z-40`, accent focus rings restored inside (`.on-dark` header). Current service: `aria-current` + accent text on
    `accent-soft`. The button keeps `navLinkClass` (active underline, `--header-fg` on the home overlay).
  - New copy in `src/components/layout/navCopy.ts` (`allServices`); `ChevronDownIcon` added to `icons.tsx`.
  - Mobile menu: the "Servicios" label became `MobileServicesGroup` (row-styled disclosure button, rotating chevron,
    `grid-template-rows` 0fr→1fr 200 ms, `motion-reduce:transition-none`, collapsed region `inert`). User decision:
    always collapsed by default, also on service pages (the active service row is still accent + `aria-current`).
    `MobileMenu` remounts its body on every open (keyed `Fragment`) so the group starts collapsed each time; nested
    service rows are indented, `text-xl`, 52px. The focus trap skips elements inside `[inert]`.
  - Fix: `MobileMenu` refuses to open when `(min-width: 64rem)` matches, closes immediately if found open at `lg`
    (before locking body scroll), and Escape is a document listener while open (it used to live on the dialog, which
    is `display: none` at `lg`, so it could not receive the key).

## Next step
T8 — BLOCKED on the user's Supabase decision (project, auth). Then: schema + RLS, Supabase adapters for
`PostRepository` and `ContactMessageRepository` (wired in `src/modules/*/index.ts`), Supabase Auth replacing
`PANEL_DEV_ENABLED`, file storage for contact attachments and post images.
