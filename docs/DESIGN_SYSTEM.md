# Portfolio design system: Alpha Diallo

> Version 2.0. Replaces the AlphaKahere editorial system (v1).
> Stack: Next.js (App Router), TypeScript strict, Tailwind CSS v3, `next-intl`, `next-themes`.
> Visual reference: the "Portfolio Alpha Diallo" canvas (desktop, dark, EN).

## 1. Concept

A minimal, typographic portfolio with one recurring motif: a **map graticule** (thin lat/long lines) and glowing city dots on the **Dakar ↔ Conakry** axis. Goals: win freelance clients and long-term roles. Bilingual FR/EN, dark and light themes.

- Typography carries the design. No stock photos, no decorative illustrations, no heavy shadows.
- Sections are separated by whitespace only, with no divider lines. 1px borders separate rows and outline containers.
- Blue is rare and meaningful: primary CTAs, links, focus rings, city dots, hover states. Everything else is black, white, grays.
- The map motif appears only in the contact section.
- Motion is subtle: scroll reveal, dot pulse and the language and theme switches only.

## 2. Color tokens

Defined in `src/app/globals.css`, mapped in `tailwind.config.ts`, switched with the `dark` class. Dark is the default theme.

| Token | Light | Dark |
|---|---|---|
| `background` | `#ffffff` | `#0a0a0b` |
| `surface` | `#f6f6f7` | `#111113` |
| `surface-elevated` | `#ffffff` | `#18181b` |
| `border` | `#e4e4e7` | `#26262b` |
| `foreground` | `#0a0a0b` | `#fafafa` |
| `foreground-secondary` | `#52525b` | `#a1a1aa` |
| `foreground-muted` | `#6b6b74` | `#8b8b94` |
| `accent` | `#2563eb` | `#3b82f6` |
| `accent-hover` | `#1d4ed8` | `#60a5fa` |
| `accent-subtle` | `#2563eb` at 8% | `#3b82f6` at 12% |
| `accent-solid` (button background) | `#2563eb` | `#2563eb` |
| `accent-solid-hover` | `#1d4ed8` | `#3b82f6` |
| `on-accent` | `#ffffff` | `#ffffff` |

- Light `foreground-muted` is darker than the original `#71717a`, which only reaches 4.47:1 on `surface`.
- Text on `accent-solid` is always `on-accent`. Accent as text color uses `text-accent`.
- Never use accent for body text, borders at rest, or large fills.
- All text at 4.5:1 minimum. Do not use a lighter gray than `foreground-muted`.

## 3. Typography

Geist Sans for headings and body. Geist Mono for metadata, tags, coordinates, years, labels.

| Role | Size | Weight | Tracking | Line height | Class |
|---|---|---|---|---|---|
| Hero h1 | 72 desktop, 40 mobile (32 at 320px) | 600 | -0.045em | 1.02 | `md:text-6xl` |
| Closing statement | 72 / 40 | 600 | -0.045em | 1.02 | `md:text-6xl` |
| Stat number | 48 | 600 | -0.03em | 1 | `text-5xl` |
| Section h2 | 40 | 600 | -0.03em | 1.1 | `text-4xl` |
| Project name | 32 | 600 | -0.03em | 1.1 | `text-3xl` |
| h3 | 20 | 600 | -0.02em | 1.3 | `text-xl` |
| Lead paragraph | 18–20 | 400 | 0 | 1.6 | `text-lg` |
| Body | 16 | 400 | 0 | 1.6 | `text-base` |
| Eyebrow / label (mono) | 12, uppercase | 400 | 0.08em | 1.4 | `.eyebrow` |

Scale: 12 / 14 / 16 / 18 / 20 / 24 / 32 / 40 / 48 / 72 / 88.

## 4. Layout, spacing, radius, motion

- Spacing grid: 4px. Section vertical padding: 88px desktop, 64px mobile. Hero: 112px top, 96px bottom on desktop.
- Container: `max-width: 1280px`, padding 32px (20px on mobile): `.page-container`.
- Separators: `border-t border-border` between timeline and fact rows, never between sections or projects.
- Radius: `rounded-sm` 8px (buttons, inputs), `rounded-md` 12px (containers), `rounded-pill` (badges, tags, all header controls).
- Scrollbars (page and code blocks): 6px `foreground-muted` pill at 50%, full strength on hover, transparent track.
- Shadows: none. Elevation = border + `bg-surface`.
- Nav: sticky, 64px, no bottom border. Transparent at the top of the page; translucent background with blur once the page scrolls (`HeaderShell`).
- Motion: scroll reveal = opacity 0→1 and translateY 8px→0, 200–300ms ease-out, once. Dot pulse 2.4s. Header controls: the language thumb slides and the theme cross-fades, 250–300ms ease-out. Project and article arrows fade in on hover or keyboard focus (200ms). Nothing else animated beyond hover colors. `prefers-reduced-motion: reduce` disables all of it.

## 5. Components

In `src/components/ui/` unless noted. Typed functional components, no `any`.

- **Button**: `primary` (accent-solid) or `secondary` (border, accent on hover). Renders a link or a `<button>`. Min height 44px.
- **TextLink**: accent text with a trailing `→`.
- **Tag** (stack): mono 12, pill, border. **Badge** (status): mono 12, pill, `accent-subtle` background, accent text.
- **StatBlock**: 48px number, mono eyebrow label, separated by borders (case studies). The hero uses the same look in `HeroStats`, as compact rows on phones.
- **ProjectRow** (`components/work`): the whole row is a link. Logo circle and name on one line, pitch below, then tags. No index, status, location or role. No divider lines; on hover, rounded `surface` background and an accent arrow on the right, level with the name. One column below `md`.
- **ProjectCard** (`components/work`): the whole card is a link, on `surface` with no border. Logo circle and name on one line, then pitch and tags. No status, location or role. On hover, accent name and an accent arrow at the right of the name line.
- **FilterPills** (`components/ui`): 44px pill buttons with a count; the active one is filled with `border`, like the menu. `ProjectFilter` (`components/work`) hides the other cards, with no animation. `TechFilter` (`components/ui`) dims the other chips to 25% over 200ms, so the layout never moves.
- **ProjectLogo** (`components/work`): 48px circle with a 1px `border`, filled with `border` (white for dark wordmarks, `tile`), and the whole logo inside with 8px padding (12px on the sides for `tile` wordmarks, so they clear the curve). A missing logo is a dashed circle with the initial.
- **ArticleRow** (`components/blog`): the whole row is a link, one column. Mono meta line (date, or topic on the homepage, · reading time), title, excerpt. No divider lines; on hover, `surface` background, accent title and an accent arrow on the right, level with the title.
- **ExperienceCard** (`components/work`): bordered card beside the projects (below them under `lg`). Company logo circle (`CompanyLogo`: the company's symbol only, no wordmark, on `border` or on white for `tile`; the initial when there is none), company, role and dates per job, each linking to its page (`/experience/[key]`), then a secondary button to that page and a CV download (hidden until a file exists).
- **TimelineItem**: mono dates and location (city or remote, `[Location]` when unknown) on the left; role (a link to the job's page when there is one), description, the compact Progression when there is one, tags and a "Read more" link on the right.
- **HoverCard**: a product named in a job's summary (`products` in `experience`, e.g. Wekomkom and the internal Kangam at Concree) is a dotted-underline link, or a button for an internal tool with no public site; on mouse hover or keyboard focus a card opens below it: `surface-elevated`, 1px border, `rounded-md`, no shadow, name, one-line description, then the mono host, or a lock icon and "Internal tool, not public". No animation; Escape closes it. Only the first mention in a text gets it (`ProductText`).
- **LangToggle**: 44px high bordered pill with two mono segments, `EN` and `FR`. A sliding thumb filled with `border` marks the active one, which is inert; the other links to the same page in that language. Below `sm`, only the other language is shown. No flags.
- **ThemeToggle**: 44×44 round icon button whose label describes the action.
- **Icon buttons** (`.icon-button`: theme, menu, social links): 44px circle. On hover, an inset circle filled with `border` grows in over 200ms, like the active language segment, and the icon turns `foreground`. Social links use `.icon-button-full`, where the fill covers the whole circle.
- **ContactLinks** (About): social profiles with icon and name in two columns, then the email under a divider.
- **SocialLinks**: 44px round icon links in the hero (`.icon-button`).

## 6. Map motif

- Latitude lines every 50px with ~30px of sag. Longitude lines every 80px, bowing outward from the center meridian.
- Stroke: `currentColor` through `text-border`, 1px at 55% opacity, so the grid stays barely visible, faded at the edges with a radial mask.
- Hero glow (not part of the map): accent at 10%, radial, behind the headline. Dark theme only: on the light background it reads as a stain.
- Hero dot grid (`.dot-grid`, not part of the map): 1px dots every 28px in `foreground` at 15% (light) and `accent` at 22% (dark), from the top of the page (behind the header) to the bottom of the hero, within the 1280px page width (inside the container padding), fading out toward the bottom and over the outer 15% on each side, so it has no hard edge.
- City dots: 4px accent with a pulsing ring (scale 1→3.2, opacity .6→0, 2.4s).
- Labels, if any: mono 12px, `foreground-muted`. **Dots and labels never overlap text.**
- Contact: faint graticule and a single pulsing dot above the closing line.
- All decorative SVG is `aria-hidden="true"`.

## 7. Page structure (order)

1. **Nav**: wordmark `ALPHAKAHERE.` on the left (accent dot), centered pill menu (About, Projects, Experience, Blog), then LangToggle and ThemeToggle. Below `lg`, the links and Contact move to a menu panel.
2. **Hero**: round avatar (`public/images/hero-avatar.png`, 120px on small screens and 200px from `lg`, `rounded-pill`, 4px `border-border`), above the text on small screens and centered in the space right of the text from `lg`, raised 48px; location eyebrow (city), greeting h1 with the full name, one-sentence lead (`foreground-secondary`); the text column is 720px max, 3 key figures (years of experience; all projects and client projects, counted from `projects.ts`), two CTAs, social icons (LinkedIn, GitHub, Instagram, X). Dot grid in the background; no map in the hero.
3. **Services**: "My services" title with a one-line intro, then 4 services (web, mobile, AI and automation, audit and maintenance) in 4 columns (2 on tablets, 1 on phones), mono numbers, "Work with me" link.
4. **Selected work**: the first 3 projects of `projects.ts` as ProjectRows and a "View all projects" link on the left, ExperienceCard on the right.
5. **Articles**: "Articles" title with the blog intro, the 3 latest articles as ArticleRows showing the topic (from the tags) instead of the date, "All articles" link.
6. **Contact**: giant closing line, primary CTA, LinkedIn / GitHub. No form.
7. **Footer**: two rows split by a 1px border. Wordmark and page links, then copyright, borderless social icons and back to top. Nothing more.

Inner pages share `PageShell` (hero-size h1, content, "Contact me" button):
- **About**, `/[locale]/about` (hidden until ready, see `aboutPublished` in `src/data/site.ts`): no page-name title. Left column (640px): the h1 "I'm Alpha Amadou Diallo…" sentence at 40px (32px on phones), the bio (first paragraph as the lead), then How it started, What interests me, Between Dakar and Conakry and Sharing what I learn (h2 at 32px, 56px apart; the last ends with the blog link). Right column (420px): portrait (`public/images/about-portrait.png`, grayscale, uncropped, tilted 3°), then practical facts (Based in…) and contact links. On phones: heading and bio, portrait, facts and links, then the sections. Below, full width: How I work (`Process`: intro, then five numbered principles on a timeline, horizontal from `lg` with a line and hollow dot over each column, vertical below; each with mono number, h3, a one-line summary in `foreground` and two short paragraphs; then a "My philosophy" eyebrow and a lead line), Technologies (short intro, filter pills by area, then one wrapping list of monochrome icon chips) and Let's work together (a paragraph and a closing line in `foreground`) just before the Contact me button. No logo wall.
- **Experience**, `/[locale]/experience`: a short intro under the title, then the timeline.
- **Job**, `/[locale]/experience/[key]`: laid out like a case study (one 920px column, mono eyebrow parts). Header: back link, 64px company logo circle beside the company (h1), role, mono dates · location, summary. Progression, when the job had several titles (`steps`, oldest first: thin vertical line, hollow dots, the latest dot in accent, title and mono dates), sits in a 260px column on the right from `lg` (sticky, page widened to 1140px) and above Missions below `lg`. Then Missions (accent check list), Projects (ProjectCards of the case studies built there, hidden while none), Stack, a "More info" part with a "Visit [company]'s website" link (arrow icon) when there is a site, and the full-width "Next role" link.
- **Projects**, `/[locale]/work`: a short intro under the title, then filters (all, own products, client work) and every project in a grid of ProjectCards (3 columns, 2 on tablets, 1 on phones).

- **Blog**, `/[locale]/blog`: a short intro under the title, then FilterPills by tag (All first, then tags by article count) and the article rows (date, reading time, title, excerpt), no cover images. The active tag is kept in `?tag=`, so links can open a filtered list. Only tags with a display name in `src/lib/blog.ts` are shown; catch-all and series tags (`web`, `reactserie`) stay out.
- **Article**, `/[locale]/blog/[slug]`: text at 720px max on the left; a "Sommaire" list of the article's sections first (`##` and `###`, flat, shown from 2 sections, each linking to its heading), then date, reading time, tags (each links to the blog filtered by that tag) and links, in a 220px column on the right (above the text below `lg`). From `lg` the column is sticky and scrolls on its own when taller than the screen. then the next article. Code is nearly monochrome, with keywords in blue. Each code block has an icon-only copy button in its top-right corner.

In the menu, About, Projects, Experience and Blog open their page, and the current page is filled (Projects also on case studies).

Case study, `/[locale]/work/[slug]`: one reading column, 920px max. Parts are headed by a mono eyebrow (`h2.eyebrow`), 56px apart.
1. **Header**: 64px logo circle beside the name (h1, `text-4xl`), with the role (15px, `foreground-secondary`) and Badges (Client work, status when known) on one line below it; positioning tags (platforms included: Web, PWA, iOS…); site link (arrow icon + host name) when there is one. No pitch: it would repeat About (it stays on the rows, the cards and in the metadata). A divider follows.
2. **About**: the context. For a product built alone (`solo`), followed by what was built and the main challenge.
3. **Features**: 3–4 lines, each an accent check icon, the feature name in `foreground` and one line of text.
4. **Results**: bordered cards (`rounded-md`), label under a large figure, verifiable figures only. Hidden while there are none.
5. **Screens**: real interfaces only, column width, each with a caption. Hidden while a project has none.
6. **My contribution**: what was built and the main challenge, for projects built with others (not `solo`). Hidden while unknown.
7. **Technical decisions**: dotted list, then the architecture diagram, hidden while there is none.
8. **Stack**: tags.
9. "Visit the site" secondary Button when there is a site, then the full-width "Next project" link.

## 8. Content model

The `Project` interface in `src/data/projects.ts` is the reference.

- **ScaniFood**: restaurant management SaaS (sales, cash registers, stock, expenses, QR code menus and ordering, several branches), Conakry. Co-founder and frontend developer (React, Next.js; Symfony backend). Live, used by one restaurant.
- **ENDAM**: agricultural management with satellite monitoring (Copernicus), field agents, financing and human-validated AI recommendations, web and mobile, live at endam-agri.com. Client work, Lead Developer (fullstack). Publish only with the client's approval, and anonymize partner names and financial data.
- **VisitGuinea**: platform to explore Guinea and connect travelers with tourism providers, web and PWA, live at visit-guinea.com (FR and EN). Founder, product and engineering.
- **Afimey Store**: e-commerce platform. Frontend developer in a team of two, with a backend developer (user interfaces, back offices). Live at afimeystore.com.
- **LVG Smart**: showcase site for a sanitation company in Guinea (Next.js, Sanity). Built alone, from design to development. Live at lvgsmart.com.

## 9. i18n

- Routes `/en` and `/fr`, default locale from `Accept-Language` with `fr` as fallback.
- Natural copy in each language, not literal translations.
- French runs 15–20% longer: no fixed-width containers for text, no truncation of buttons or titles.
- `<html lang>` per locale and `hreflang` alternates on every page.

## 10. Accessibility and quality

- Real `<button>`, `<a href>`, `<label>`; never `onClick` on a `div`.
- Icon-only buttons have an accessible name.
- Visible focus ring on every interactive element.
- Touch targets at least 44px high.
- Test both themes for contrast, including `foreground-muted` on `surface`, and widths from 320px up.
- Avoid: gradients beyond the single hero glow, emoji as icons, left-border accent cards, lorem ipsum, invented metrics. Unknown values stay as visible placeholders (`[X]`, `[YEAR]`).

## 11. Open items before launch

- About page: work mode.
- Experience: the case studies built at each job, if any.
- Case studies: context, contribution, screenshots, architecture diagrams, metrics.
- CV (PDF).
- Written approval to feature ENDAM.
