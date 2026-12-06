# Savant Website

Landing page for **Savant** — [savantgigs.com](https://www.savantgigs.com/).

Built with Next.js (App Router + Turbopack), React, TypeScript, and Tailwind CSS v4.

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the local development server |
| `pnpm build` | Build the production bundle |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `pnpm analyze` | Run production build with `@next/bundle-analyzer` (`ANALYZE=true`) |
| `pnpm lhci` | Run Lighthouse CI assertions against the production build |
| `pnpm perf:load` | Run `autocannon` load test against `TARGET_URL` (default `http://localhost:3000`) |

## Project Structure

- `src/app/` — App Router layout, global styles/theme tokens (`globals.css`), and entry page (`page.tsx`)
- `src/components/sections/` — Landing page sections (Header, Hero, Trust Banner, How It Works, Find Workers, Payment Protection, Services, For Professionals, More Features, Stories, FAQ, Closing CTA & Footer)
- `src/components/ui/` — Shared UI primitives (`ActionButton`, `SectionHeader`, `Reveal`, `Icons`)
- `src/components/providers/` — Client modal provider for app download placeholders
- `src/data/landing.ts` — Structured copy and section data
- `public/images/` & `public/svg/` — Exported photography, device mockups, icons, and service illustrations
- `.github/workflows/ci.yml` & `lighthouserc.json` — Automated lint, typecheck, build, and Lighthouse CI gates (`minScore: 0.9`)
- `scripts/load-test.mjs` — `autocannon` throughput and latency check
