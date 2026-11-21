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
bun run build
```

## Structure

- `src/app/` — routes
- `src/components/layout/` — site header, mobile menu, footer
- `src/components/home/` — sections of the home page
- `src/components/ui/` — reusable atoms
- `src/content/` — typed static content (placeholders until the database exists)
- `public/images/` — example photos (Unsplash) from the design
- `odd/tasks/` — feature tracking documents
