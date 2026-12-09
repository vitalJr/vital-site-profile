# Project Review — Vital Camilo Personal Site

_Reviewed: 2026-12-08 · Stack: Next.js 16 (App Router), React 19, TypeScript 7, plain CSS_

The site builds cleanly, the content is well centralised in `src/data/profile.ts`, and the visual design is strong. This review lists what is **broken**, what can be **improved in the code**, and **new features** that would make the site more useful for recruiters and clients. Each item is tagged with a priority:

- **P1:** fix soon (visible bug, SEO or accessibility gap)
- **P2:** worth doing (quality, maintainability)
- **P3:** nice to have

---

## Implementation status (updated 2026-12-08)

✅ done · ⚠️ partly done · ⏳ needs your input (content, account or decision)

| #       | Status | What was done                                                                                                                                               |
| ------- | ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1.1     | ✅     | Contact number comes from `config/sections.ts` (now `06`).                                                                                                  |
| 1.2     | ✅     | Home and CV pages use daily ISR (`revalidate = 86400`). Components take an injectable `now`.                                                                |
| 1.3–1.4 | ✅     | Code card and coordinates come from `profile.terminal` / `profile.coords`.                                                                                  |
| 1.5     | ✅     | Clock shows the real zone (`WET` / `WEST`) via `Intl`.                                                                                                      |
| 1.6–1.7 | ✅     | `country` field per role; all stats derived from data (`appStoresShipped`).                                                                                 |
| 1.8     | ✅     | New `/[lang]/cv` page generated from data (print → Save as PDF). All CV links point to it. The old `public/Vital_Camilo_CV_2026.pdf` is no longer linked.   |
| 1.9     | ✅     | Arrows fixed (CV is now a page link: `→`).                                                                                                                  |
| 2.1     | ✅     | `config/sections.ts` drives nav, numbering and order (test enforces it).                                                                                    |
| 2.2     | ✅     | Zod schemas in `data/schema.ts`, validated at load time (build fails on bad data).                                                                          |
| 2.3     | ✅     | Every component has its own CSS Module. `globals.css` keeps only tokens/primitives. Accent colours tokenised (`--accent-soft`, `--accent-line`).            |
| 2.4     | ✅     | Spotlight pauses off-screen/idle and is off on touch. CopyEmail cleans its timer and uses `role="status"`. Nav has Escape, `inert` and scroll-lock cleanup. |
| 2.5     | ✅     | `ProjectCard` (link / external / coming-soon variants), `revealDelay()` and `cx()` helpers, utils tests.                                                    |
| 3.1     | ⚠️     | `git init` done on `main`. **Not committed or pushed yet.** Do that when you're ready.                                                                      |
| 3.2     | ✅     | 129 Vitest tests + 20 Playwright e2e tests (desktop + mobile).                                                                                              |
| 3.3     | ✅     | ESLint (`eslint-config-next` + TS + Prettier) and Prettier. TS 6 API aliased side-by-side with TS 7 (see AGENTS.md).                                        |
| 3.4     | ⚠️     | GitHub Actions CI with format, lint, typecheck, tests, build, e2e and **axe**. Lighthouse CI not added (needs a deployed URL or extra setup).               |
| 3.5–3.6 | ✅     | README and AGENTS.md rewritten. Empty `.env` removed. `.env.example` added.                                                                                 |
| 4.1–4.3 | ✅     | Per-language OG images, `metadataBase`, canonical + hreflang, Twitter card, `sitemap.xml`, `robots.txt`.                                                    |
| 4.4     | ✅     | JSON-LD `Person` on the home page (XSS-safe serialisation).                                                                                                 |
| 4.5     | ✅     | Localised 404 (`[lang]/not-found.tsx` + catch-all).                                                                                                         |
| 4.6     | ✅     | `--muted` was 4.66–5.19:1 (passes AA, only just). Raised to `#8a8f99` (≥ 5.5:1). axe finds no serious issues.                                               |
| 4.7     | ✅     | Film grain disabled on `(pointer: coarse)`.                                                                                                                 |
| 5.1     | ⚠️⏳   | Case-study route, sitemap and card linking are built. **Needs your real write-ups** (`caseStudy: true` + `work.caseStudies` in both dictionaries).          |
| 5.2     | ✅     | Full EN / PT-PT site: `/en`, `/pt`, Accept-Language redirect, language switch, translated metadata.                                                         |
| 5.3     | ⚠️⏳   | Contact form (Server Action + Zod + honeypot + Resend) is built and tested. **Needs `RESEND_API_KEY`** (and a verified sender) to appear.                   |
| 5.4     | ✅     | Learning supports real `progress`, multiple courses, links and a "recently completed" list.                                                                 |
| 5.5     | ⏳     | Blog not built: needs content and a decision on MDX.                                                                                                        |
| 5.6     | ✅     | See 1.8.                                                                                                                                                    |
| 5.7     | ⏳     | GitHub integration not built: needs your GitHub username (and which repos to show).                                                                         |
| 5.8     | ⏳     | Analytics not added: needs a provider choice (Vercel Analytics, Plausible, Umami…).                                                                         |
| 5.9     | ⚠️     | ⌘K command palette ✅. Light theme, testimonials and `/uses` not built (need design decisions or content).                                                  |

---

## 1. Bugs and inconsistencies

| #   | Priority | Where                                                 | Issue                                                                                                                                                                                                                           | Suggested fix                                                                             |
| --- | -------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 1.1 | P1       | `src/components/Contact.tsx`                          | The Contact section label is hard-coded as **`05`**, but Work is now `05` and the nav shows Contact as `06`.                                                                                                                    | Change it to `06`. Better: see 2.1, which derives the numbers automatically.              |
| 1.2 | P1       | `About.tsx`, `Hero.tsx`, `Journey.tsx`, `Contact.tsx` | The page is **statically prerendered**, so `yearsSince()`, `duration(..., now)` and the footer `new Date().getFullYear()` are computed **at build time**. "5+ years", "2 yrs 7 mo" and "© 2026" go stale until the next deploy. | Add `export const revalidate = 86400` (daily ISR), or compute these values on the client. |
| 1.3 | P2       | `Hero.tsx`                                            | The terminal card hard-codes `"Porto, PT"` and the stack array, so it can drift from `profile.location` and `coreStack`.                                                                                                        | Generate them from `profile` and `coreStack`.                                             |
| 1.4 | P2       | `Hero.tsx`                                            | The coordinates `41.1579° N, 8.6291° W` are hard-coded.                                                                                                                                                                         | Move them to `profile.coords`.                                                            |
| 1.5 | P2       | `Nav.tsx`                                             | The clock label `PRT` is not a real time-zone abbreviation for Portugal (it should be WET/WEST).                                                                                                                                | Derive it with `Intl.DateTimeFormat(..., { timeZoneName: "short" })`, or use "Porto".     |
| 1.6 | P2       | `About.tsx`                                           | The country count uses `location.includes("Brazil") ? "BR" : "PT"`, which breaks as soon as a third country appears.                                                                                                            | Add a `country` field to each `Role` and count unique values.                             |
| 1.7 | P2       | `About.tsx`                                           | The stat "2 App stores owned end-to-end" is hard-coded in the component.                                                                                                                                                        | Move all stats into `profile.ts`.                                                         |
| 1.8 | P2       | `public/Vital_Camilo_CV_2026.pdf`                     | The downloadable CV is maintained separately and probably still lists Java, which no longer matches the site.                                                                                                                   | Update the PDF, or generate the CV from `profile.ts` (see 4.6).                           |
| 1.9 | P3       | `Hero.tsx`                                            | The "Download CV" button uses the `↗` (external) arrow, but it downloads a file. Contact uses `↓` for the same action.                                                                                                          | Use `↓` consistently.                                                                     |

---

## 2. Code quality and architecture

### 2.1 Single source of truth for sections (P2)

Section ids, labels and index numbers are duplicated in three places: `Nav.tsx` (`links`), each component's `SectionHead index="0X"`, and `page.tsx` (render order). That duplication caused bug 1.1.
**Suggestion:** create one config and derive the nav, the numbering and the render order from it:

```ts
// src/data/sections.ts
export const sections = [
  { id: "about", label: "About", Component: About },
  { id: "learning", label: "Learning", Component: Learning },
  ...
] as const;
```

### 2.2 Data typing and validation (P2)

`profile.ts` is a plain object. Dates are `"MM/YYYY"` strings that `parseMonthYear()` parses without any validation, so a typo produces `NaN` silently.

- Add explicit types (`Profile`, `Learning`, `Skill`) or validate with **Zod**. Zod is already in the listed stack, so using it here also shows the skill.
- Use ISO dates (`"2023-05"`) and fail the build on invalid values.

### 2.3 CSS organisation (P2)

- `globals.css` is about 1,500 lines in one file. Splitting it into **CSS Modules** per component (or per-section partials) would make changes safer.
- The accent colour is repeated as a literal `rgba(212, 255, 58, …)` **29 times**. Use `color-mix(in srgb, var(--accent) 35%, transparent)` or extra tokens (`--accent-20`, `--accent-35`) so the accent can be changed in one place, which also makes a theme toggle possible.
- Breakpoints (`1080 / 900 / 640`) are repeated as literals. Document them as tokens or comments.

### 2.4 Client components (P2)

- **`Spotlight.tsx`**: the `requestAnimationFrame` loop runs forever, even when the hero is off-screen or the cursor is idle. Pause it with an `IntersectionObserver`, or stop when `x≈tx && y≈ty`. Also skip it on touch devices (`(pointer: coarse)`).
- **`CopyEmail.tsx`**: the `setTimeout` is never cleared on unmount. Also, `aria-live` on a `<button>` is unreliable. Use a separate visually-hidden `<span role="status">`.
- **`Nav.tsx`**:
  - `document.body.style.overflow` is not reset on unmount.
  - There is no **Escape** key to close the mobile menu, and focus is not trapped inside it.
  - When the mobile menu is closed it is only `opacity: 0`, so its links stay **keyboard-focusable** while invisible. Add `inert` (or `visibility: hidden`) when closed.
- **`RevealObserver.tsx`**: it only queries `[data-reveal]` once, on mount. That is fine today, but anything rendered later (a filtered project list, i18n switch) will stay invisible. Consider a small `<Reveal>` wrapper component, or a `MutationObserver`.

### 2.5 Small cleanups (P3)

- `Work.tsx`: the polymorphic `const Tag = p.href ? "a" : "div"` with spread props loses type-safety. Two small components (`ProjectLink` / `ProjectCard`) are clearer.
- Repeated inline `style={{ ["--d" as string]: ... }}` casts: a `delay(ms)` helper returning a typed `CSSProperties` would remove them.
- `utils.ts` → `duration()`: add unit tests for edge cases (same month, exactly 12 months, end before start).

---

## 3. Tooling, testing and DX

| #   | Priority | Item                                                                                                                                                                                                                      |
| --- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3.1 | P1       | **The project is not a git repository.** Run `git init`, commit, and push to GitHub. `.gitignore` already covers `.env`, `.next` and `*.tsbuildinfo`.                                                                     |
| 3.2 | P1       | **No tests at all.** That contradicts the site's own "Tested by default" principle. Add **Vitest + Testing Library** (utils and components) and a **Playwright** smoke test (page loads, nav links scroll, CV downloads). |
| 3.3 | P2       | `npm run lint` only runs `tsc`. Add **ESLint** (`eslint-config-next`) and **Prettier**, and keep `tsc` as `npm run typecheck`.                                                                                            |
| 3.4 | P2       | Add **CI** (GitHub Actions): typecheck, lint, tests and build on every PR. Add **Lighthouse CI** and **axe** accessibility checks.                                                                                        |
| 3.5 | P2       | The README is out of date: it does not mention `learning`, `coreStack` or how to reorder sections. Update it whenever 2.1 lands.                                                                                          |
| 3.6 | P3       | An empty `.env` file exists. Delete it, or add a `.env.example` once a feature needs env vars (contact form, analytics).                                                                                                  |

---

## 4. SEO, sharing and accessibility

Read the docs in `node_modules/next/dist/docs/app/api-reference/file-conventions/metadata/` before implementing; this Next.js version has its own conventions.

| #   | Priority | Item                                                                                                                                                                                  |
| --- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 4.1 | P1       | **No Open Graph image.** Links shared on LinkedIn or WhatsApp show no preview. Add `src/app/opengraph-image.tsx` (generated with `next/og`, reusing the dark/accent style).           |
| 4.2 | P1       | Add `metadataBase`, a canonical URL and Twitter card metadata in `layout.tsx`.                                                                                                        |
| 4.3 | P1       | Add `src/app/sitemap.ts` and `src/app/robots.ts`.                                                                                                                                     |
| 4.4 | P2       | Add **JSON-LD `Person` schema** (name, jobTitle, sameAs LinkedIn, knowsAbout = coreStack) for richer Google results.                                                                  |
| 4.5 | P2       | Add a custom **`not-found.tsx`** in the site's style (the default 404 is currently used).                                                                                             |
| 4.6 | P2       | Check colour contrast of `--muted` (`#7d828c`) on `--bg` for small 11px mono text. It is likely below WCAG AA.                                                                        |
| 4.7 | P3       | The fixed film-grain overlay (`body::after`, `z-index: 100`) covers the whole viewport. Check scroll performance on low-end phones, and consider disabling it on `(pointer: coarse)`. |

---

## 5. New features to build

Ordered by impact for a developer portfolio.

### 5.1 Real portfolio case studies (P1, highest impact)

The Work section shows three placeholders ("Case Study 01/02/03"). Recruiters look at this section first.

- Create dynamic routes **`/work/[slug]`** written in **MDX**: problem, role, architecture diagram, stack, results and screenshots.
- Add `generateStaticParams` + per-page metadata/OG images.
- Even 1–2 side projects (e.g. a React Native app and a Node.js API) beat three "coming soon" cards.

### 5.2 Portuguese / English toggle (P1)

You are based in Porto and target PT and international teams. Use `next-intl` (or Next's i18n routing) with `/pt` and `/en`, and move all copy from `profile.ts` into per-locale message files.

### 5.3 Contact form instead of a raw email (P2)

The email is printed in plain HTML, which makes it easy for spam bots to harvest. Add a form using a **Server Action** + **Resend** (or similar), validated with **Zod**, with a honeypot or Cloudflare Turnstile. This also showcases Node.js and TypeScript skills.

### 5.4 Richer "Currently learning" section (P2)

- Support **multiple courses** with a real `progress` percentage (the bar is currently indeterminate), plus start/finish dates and certificate links.
- Add a **"Completed"** list so past learning builds up over time.
- Optional: a short **learning log** (dated notes, e.g. "Built my first MCP server"), which shows momentum.

### 5.5 Blog / notes (P2)

An MDX blog (`/notes`) for short technical write-ups on React Native releases, TanStack Query patterns, AI agents and similar topics. It is good for SEO and shows communication skills.

### 5.6 CV generated from data (P2)

A printable **`/cv`** route styled with `@media print`, generated from `profile.ts`. The site and the CV then never drift apart again (see 1.8). Optionally export a PDF at build time.

### 5.7 GitHub integration (P3)

Show pinned repos or a contribution graph using the GitHub API with ISR caching (`revalidate`). It is proof of activity without manual updates.

### 5.8 Analytics (P3)

A privacy-friendly tool (Vercel Analytics, Plausible or Umami) to track visits, CV downloads, email copies and LinkedIn clicks, so you know which sections work.

### 5.9 Interaction polish (P3)

- A **⌘K command palette** (jump to sections, copy email, download CV): a fun touch for a developer audience.
- A **light theme** toggle (easy after 2.3 tokenises the colours).
- **Testimonials / LinkedIn recommendations** section.
- A **"/uses"** page (editor, tools, hardware).

---

## 6. Suggested roadmap

1. **Quick fixes (about an hour):** 1.1, 1.2, 1.3–1.5, 3.1, 4.2, 4.3.
2. **Foundation (about a day):** 2.1 sections config, 2.2 Zod schema, 3.2 tests, 3.3 ESLint/Prettier, 3.4 CI, 4.1 OG image.
3. **Content and features:** 5.1 case studies → 5.2 PT/EN → 5.3 contact form → 5.4 richer learning section.
4. **Polish:** 2.3 CSS refactor, 2.4 a11y fixes, 5.5–5.9.
