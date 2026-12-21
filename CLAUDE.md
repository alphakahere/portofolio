# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Design system

**Read `docs/DESIGN_SYSTEM.md` before creating or modifying any UI.** It is the source of truth for colors, typography, spacing, section order, content rules (no invented metrics, visible placeholders for unknown values) and accessibility. Every change must work in both themes and both languages.

## Commands

- `npm run dev` — dev server at http://localhost:3000 (`/` redirects to `/fr`)
- `npm run build` — production build (also the main type-check, since there is no separate `tsc` script)
- `npm run lint` — ESLint via `next lint` (`next/core-web-vitals`)

There is no test suite. Don't run `npm run build` while a `next dev` server is running in the same folder: both write to `.next` and the dev server breaks.

## Architecture

Personal portfolio (alphakahere.dev), a homepage plus About, Experience and case-study pages, on Next.js 14 App Router, TypeScript, Tailwind and `next-intl` v3. Deployed on Vercel.

### Routing and i18n

- Pages live under `src/app/[locale]/`. Locales `en` and `fr` (default `fr`) are defined once in `src/data/site.ts` and used by `src/middleware.ts`, `src/i18n.ts` and `generateStaticParams` in the layout.
- The layout and page call `unstable_setRequestLocale(locale)` for static rendering; keep this in any new `[locale]` route. Metadata is translated through `generateMetadata` (`meta.*` keys).
- `src/app/[locale]/page.tsx` stacks the homepage sections in the order required by the design system. Other pages: `about/`, `experience/`, `work/`, `blog/` (all use `PageShell`), articles in `blog/[slug]/`, case studies in `work/[slug]/` and job pages in `experience/[key]/`. Inner pages build their metadata with `pageMetadata` (`src/lib/metadata.ts`). Navbar and Footer are rendered by the layout, so in-page links must include the locale (`/${locale}#work`).
- The first visit to `/` follows `Accept-Language`, with `fr` as fallback.

### Content

- **Interface text** is in `messages/en.json` and `messages/fr.json`, which must have identical keys.
- **Projects** are in `src/data/projects.ts`, with their text inline as `Record<"en" | "fr", string>`. They feed the homepage rows and the case studies.
- **Other data** is typed in `src/data/`: `site.ts` (URLs, email, nav) and `profile.ts` (stats, services, experience, stack, About page lists). Components join it to messages by key.
- **Blog articles** are Markdown files in `content/blog/` (file name = slug, front matter typed in `src/lib/blog.ts`), read at build time, and exist only in French. Their images are in `public/images/blog/<slug>/`. Beyond standard Markdown: `==highlight==`, a code block title with ` ```jsx filename="App.jsx" `, internal links without the locale (`/blog/slug`), and Loom embed links that render as videos. The English site shows them with a notice, and their canonical URL is the French page.
- Unknown values are visible placeholders in brackets (`[X]`, `[YEAR]`). Never replace them with invented values. `grep -rn "\[[A-ZÀ-Ý]" messages src/data` finds most of them; `null` values in `src/data/` render as placeholders too.
- ENDAM may only be published with the client's written approval.

### Components

- `components/layout/`: Navbar, NavPill, MobileMenu, Footer, PageShell, PageSection (titled section inside PageShell), ThemeProvider.
- `components/sections/`: one component per homepage section, plus `Stack` (About page). `Section.tsx` is the shared wrapper (rhythm, h2, reveal).
- `components/work/`: project rows (homepage) with the experience card beside them, and project cards (projects page).
- `components/blog/`: article rows, body (Markdown) and code blocks.
- `components/map/`: the graticule motif (hero, contact).
- `components/ui/`: shared primitives. `Button` is the only button style.
- Server components by default. Client components receive translated strings as props, so no `NextIntlClientProvider` is needed.

### Theming and styling

- Tailwind v3. Colors are semantic tokens: CSS variables (RGB channels) in `src/app/globals.css` mapped in `tailwind.config.ts`. Never hardcode theme colors.
- Dark mode is class-based through `next-themes`, dark by default. Theme-dependent icons and labels are switched with CSS (`dark:`) to avoid hydration mismatches.
- Tailwind's `fontSize` and `borderRadius` scales are overridden to match the design system; sizes from `text-xl` up include their tracking and line height. Fonts are Geist Sans and Geist Mono (`geist` package).
- Shared classes in `globals.css`: `.page-container`, `.section`, `.eyebrow`, `.icon-button` (all round icon controls), `.map-pulse`.
- Path alias `@/*` → `src/*`. The package manager is Yarn (`package-lock.json` is stale).
