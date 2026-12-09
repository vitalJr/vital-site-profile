<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Project rules — Vital Camilo personal site

Everything below is maintained by hand (it is outside the `next dev` managed blocks above).

## Stack

- Next.js 16 (App Router, `src/` folder), React 19, TypeScript (strict), CSS Modules + a small global stylesheet.
- Two languages: English (`/en`) and European Portuguese (`/pt`).
- Validation: Zod (content data and the contact Server Action).
- Tests: Vitest + React Testing Library + jsdom (unit/component), Playwright + axe (e2e + accessibility).
- Node.js 24.15+ (required by Vitest 5 / jsdom 31).

### TypeScript 7 + ESLint

TypeScript 7 has no programmatic API yet, so typescript-eslint can't load it. Following the official
"run side-by-side with TypeScript 6.0" setup, `package.json` aliases:

- `typescript` → `@typescript/typescript6` (the API that ESLint and Next's type checking import), and
- `@typescript/native` → TypeScript 7 (provides `tsc`, used by `npm run typecheck`).

Don't "fix" these aliases. Revisit when typescript-eslint supports TS ≥ 7.1.

## Commands

| Command             | What it does                                                          |
| ------------------- | --------------------------------------------------------------------- |
| `npm run dev`       | Dev server on http://localhost:3000                                   |
| `npm run lint`      | ESLint (`eslint-config-next` core-web-vitals + TypeScript + Prettier) |
| `npm run typecheck` | `next typegen` (route types) + `tsc --noEmit`                         |
| `npm run format`    | Prettier write (`format:check` in CI)                                 |
| `npm test`          | Vitest in watch mode (`test:run` once)                                |
| `npm run test:e2e`  | Playwright + axe against the production build (run `build` first)     |
| `npm run check`     | lint + typecheck + unit tests + build — run before finishing a task   |

CI (`.github/workflows/ci.yml`) runs format check, lint, typecheck, unit tests, build and e2e on every PR.

## Folder structure

```
src/
  app/
    [lang]/                 # Every page lives under /en or /pt (root layout is here)
      layout.tsx            # <html lang>, fonts, skip link
      page.tsx              # Home (ISR daily)
      cv/page.tsx           # Printable CV generated from data
      work/[slug]/page.tsx  # Case studies (only those with content)
      not-found.tsx         # Localised 404 ([...rest]/page.tsx routes unknown URLs here)
      opengraph-image.tsx   # Social preview per language
    sitemap.ts, robots.ts, icon.svg, globals.css
  proxy.ts                  # Redirects locale-less URLs using Accept-Language (Next 16 "Proxy" = old Middleware)
  actions/                  # Server Actions ("use server"), e.g. contact.ts
  components/
    layout/<Name>/          # Page chrome (Nav, Footer)
    sections/<Name>/        # One folder per home-page <section> (Hero, About, Learning, …)
    ui/<Name>/              # Reusable building blocks (SectionHead, CopyEmail, CommandPalette, …)
    views/<Name>/           # Whole-page compositions rendered by app/ routes (HomeView, CvDocument, …)
  hooks/<useName>/          # Custom React hooks (client-only), re-exported from hooks/index.ts
  i18n/
    config.ts               # locales, negotiateLocale(), format()
    dictionaries/en.ts|pt.ts# ALL on-screen text
    metadata.ts             # pageMetadata(), hreflang alternates
  config/                   # sections.ts (order/numbering), site.ts (URL), contact.ts (feature flag)
  data/                     # profile.ts (language-neutral facts) + schema.ts (Zod)
  lib/                      # Pure helpers (dates, style, JSON-LD, validate)
  test/                     # Vitest setup + shared mocks
e2e/                        # Playwright specs
```

### One folder per component / hook

```
components/sections/Hero/
  Hero.tsx          # the component (default export)
  Hero.module.css   # its styles (if any)
  Hero.test.tsx     # its tests — colocated, required
  index.ts          # export { default } from "./Hero";
```

- Import through the folder: `import Hero from "@/components/sections/Hero"`.
- Hooks use named exports and are re-exported from `src/hooks/index.ts`: `import { useScrolled } from "@/hooks"`.
- Use the `@/` alias for cross-folder imports; relative imports only inside the same folder.
- Folder choice: every page → `layout/`; a home-page section → `sections/`; reused piece → `ui/`; a whole page → `views/`.

### Thin routes, testable views

Pages in `app/[lang]` are `async` (they await `params`). Vitest can't render async Server Components, so a page only
validates the locale, loads the dictionary and renders a **synchronous** view component that receives everything as
props (`lang`, `t`, optional `now`). Test the view, not the page. Cover routing/metadata with Playwright.

## Internationalisation

- Locales are in `src/i18n/config.ts`. Every route is under `app/[lang]`; always `hasLocale(lang)` → `notFound()`.
- **No hard-coded copy in components.** Text comes from the dictionary (`t`), passed as props. Client Components
  receive only the slice they need (e.g. `t.nav`), never functions.
- `pt.ts` is typed as `Dictionary`, so a missing key fails the build. `dictionaries.test.ts` checks key/array parity.
- Language-neutral facts (dates, companies, stacks, links) live in `src/data/profile.ts`, keyed by ids. The dictionaries
  hold their translations under the same ids; compile-time checks in `i18n/dictionaries/index.ts` fail if an id has no
  translation.
- Placeholders use `{name}` and `format()`; dates use `formatMonthYear(value, localeTags[lang].intl, t.common.present)`.

## Content and configuration

- `src/data/profile.ts` is validated with Zod **at load time**: invalid dates, end-before-start, two current roles,
  wrong ordering or bad URLs fail `next build` and the tests.
- Section order, nav links and `01 / 02 / …` numbers come from `src/config/sections.ts`. To add a section: add the id,
  add `nav.labels.<id>` in both dictionaries, create `components/sections/<Name>/`, render it in `HomeView` at the
  same position and pass `section="<id>"` to `SectionHead`. `HomeView.test.tsx` fails if the order drifts.
- Learning: set `progress` (0–100) on a course to show real progress; `status: "completed"` + `completedOn` moves it
  to the "recently completed" list.
- Case studies: set `caseStudy: true` on a project and add `work.caseStudies["<slug>"]` in **both** dictionaries.
  The page, sitemap entry and card link appear automatically.
- Environment variables are documented in `.env.example` (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`).

## Server vs Client Components

Read `node_modules/next/dist/docs/app/getting-started/server-and-client-components.md`.

- Components are **Server Components by default**. All sections and views are server components.
- `"use client"` only on the smallest interactive leaf: `Nav`, `CommandPalette`, `CopyEmail`, `ContactForm`,
  `LocalTime`, `Spotlight`, `RevealObserver`, `PrintButton`.
- Props crossing into a Client Component must be serialisable (strings, numbers, plain objects).
- Never read `window`/`document` during render — use an effect, an event handler or `useSyncExternalStore`.
- Internal navigation from code uses `useRouter()` from `next/navigation`, not `window.location`.
- Mutations go through Server Actions in `src/actions/` and are validated with Zod on the server.

## Hooks: use the right one

| Need                                                                    | Use                                                                                        |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Subscribe to browser state (scroll, media queries)                      | `useSyncExternalStore` + server snapshot — `useScrolled`, `useMediaQuery`                  |
| Sync with an external system (timers, observers, listeners, body style) | `useEffect` **with cleanup** — `useLocalTime`, `useScrollSpy`, `useLockBodyScroll`         |
| Latest props/state inside a subscribed callback                         | `useEffectEvent` — `useEscapeKey`, `useKeyboardShortcut`                                   |
| Mutable value that must not re-render (timer ids, DOM nodes)            | `useRef` — `useCopyToClipboard`, `CommandPalette` (never read `ref.current` during render) |
| Form submission state with a Server Action                              | `useActionState` — `ContactForm`                                                           |
| Stable ids for ARIA wiring                                              | `useId`                                                                                    |
| Expensive derived value / stable object for effect deps                 | `useMemo`                                                                                  |
| Value computable from props/state                                       | **No hook.** Compute it during render. Reset state in the event handler, not in an effect. |

The ESLint React Compiler rules (`react-hooks/*`) enforce most of this. Fix the code rather than disabling a rule.

## Styling

- `src/app/globals.css` holds only truly global styles: design tokens, base/reset, utilities (`.container`, `.mono`,
  `.serif`, `.accent`, `.muted`, `.link`), primitives (`.btn`, `.tag`, `.dot`, `.chip(s)`), reveal animations and
  `.section`.
- Everything component-specific lives in the component's `*.module.css`. Reference global classes inside a module
  with `:global(.serif)`. Combine classes with `cx()` from `@/lib/style`; stagger reveals with `revealDelay(ms)`.
- Use tokens (`var(--accent)`, `var(--accent-soft)`, `var(--accent-line)`, `var(--line)`…) — no new literal colours.
  `--muted` is tuned for ≥ 5.5:1 contrast; keep text colours AA-compliant (axe runs in CI).
- Respect `prefers-reduced-motion`; printing hides chrome (see the CV's print styles).

## SEO

- Every page returns `pageMetadata(lang, { path, title })` → title, description, canonical, hreflang alternates,
  Open Graph and Twitter. `metadataBase` comes from `config/site.ts`.
- The home page renders a schema.org `Person` via `<JsonLd>` (escaped with `serializeJsonLd`).
- New public routes must be added to `app/sitemap.ts`.

## Testing

- Every component, hook, action, `lib`/`config`/`i18n` module has a colocated `*.test.ts(x)`. New code ships with tests.
- Test what the user sees: roles, accessible names, text (`getByRole` first). Don't select by CSS-module class names.
- Pass `now={new Date(...)}` to components that show dates; use `vi.useFakeTimers()` for timers.
- `src/test/setup.ts` provides: `IntersectionObserver` (`MockIntersectionObserver.instances[n].trigger(el)`),
  `matchMedia`, `requestAnimationFrame`, a `<dialog>` polyfill and a `next/navigation` router mock (`routerMock.push`).
- E2E (`e2e/`) covers locale redirects, 404s, metadata, the palette, the mobile menu, the CV, OG images and axe checks
  on desktop and mobile.

## Accessibility

- One `<h1>` per page; sections start at `<h2>`.
- An element's accessible name must **contain its visible text** (WCAG 2.5.3) — e.g. `aria-label="PT — Ler em português"`.
- Decorative elements get `aria-hidden`; hidden interactive UI gets `inert`; dialogs use native `<dialog>`.
- Dynamic messages use `role="status"`; form errors are linked with `aria-describedby`.

## Before you finish

1. `npm run check` passes (lint, typecheck, tests, build) and `npm run test:e2e` passes.
2. New components/hooks follow the folder pattern and have tests; new copy exists in **both** dictionaries.
3. No new `"use client"` unless required. No effect without cleanup. No hard-coded copy or colours.
