# Vital Camilo — Personal Site

Portfolio built with Next.js 16 (App Router), React 19 and TypeScript, in English (`/en`) and Portuguese (`/pt`).

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: site URL, contact form
npm run dev                  # http://localhost:3000
```

| Script                              | Purpose                                             |
| ----------------------------------- | --------------------------------------------------- |
| `npm run check`                     | lint + typecheck + unit tests + production build    |
| `npm test`                          | unit/component tests (watch)                        |
| `npm run build && npm run test:e2e` | end-to-end + accessibility tests (Playwright + axe) |
| `npm run format`                    | Prettier                                            |

## Editing content

- **Facts** (companies, dates, stacks, links, courses, projects): `src/data/profile.ts`. Validated with Zod, so a typo
  fails the build with a clear message.
- **Text** (everything you read on the site): `src/i18n/dictionaries/en.ts` and `pt.ts`. Both must have the same keys.
- **Learning progress**: set `progress: 0–100` on a course; mark it `status: "completed"` with `completedOn` when done.
- **Case study**: set `caseStudy: true` on a project and add its write-up under `work.caseStudies` in both dictionaries.
- **Section order**: `src/config/sections.ts`.
- **CV**: generated from the same data at `/en/cv` and `/pt/cv` (print → "Save as PDF").
- **Availability badge**: `profile.available`.

## Features

- Locale detection (Accept-Language) and language switch, hreflang, sitemap, robots, per-language Open Graph images,
  JSON-LD `Person`.
- ⌘K / Ctrl+K command menu.
- Optional contact form (Server Action + Resend), shown only when `RESEND_API_KEY` is set.
- Daily ISR so "years of experience" and durations stay current.

Project structure and coding conventions: [AGENTS.md](AGENTS.md).
