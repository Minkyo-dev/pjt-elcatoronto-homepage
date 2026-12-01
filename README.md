# ELCA Toronto — Website (Phase 1 prototype)

Front-end prototype of the ELCA (Entrepreneurial Leadership Canada) website: Next.js 16 App Router,
EN/KO, mock data shaped for a future Sanity CMS. Design specs live in [`docs/`](docs/README.md).

> All people, numbers, sponsors, and reports are **samples** (marked "Sample"). Facts taken from the
> previous site are marked "Needs review". Forms are **demos** — nothing is sent anywhere.

## Requirements

- **Node 24** (pinned in `.nvmrc`). This repo does not change your global default; other repos keep
  whatever Node default you have (`nvm use` applies per shell):
  ```bash
  nvm install 24   # once
  nvm use          # in this repo, every new shell
  ```
- npm 11 (bundled with Node 24)

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:3000 (redirects to `/en` or `/ko`) |
| `npm run build && npm start` | Production build and server |
| `npm run typecheck` | Generate route types and run `tsc` |
| `npm run lint` | ESLint |
| `npm run test` | Unit tests (Vitest, configured in `vitest.config.mts`) |
| `npm run test:e2e` | Builds, starts on :3100, runs Playwright (desktop 1280 + mobile 375) |

First E2E run: `npx playwright install chromium`.

E2E specs must import `{test, expect}` from `tests/e2e/fixtures.ts`, not from `@playwright/test`.
Its `page.goto` waits for `<html data-hydrated="true">`, which `components/layout/HydrationMarker.tsx`
sets after hydration, so tests never interact with a page before React is ready. `page.reload()` does
not wait; wait for `html[data-hydrated="true"]` yourself after a reload.

Component IDs for design review: add `?ids=1` to any URL (or press Shift+Alt+I) to outline every section and
component with its ID. The full list is in [`docs/component-ids.md`](docs/component-ids.md).

UI Lab (component showcase for designers): build with `NEXT_PUBLIC_ENABLE_UI_LAB=1`, then open `/en/ui-lab`.
It returns 404 otherwise.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Base URL for canonical links, Open Graph, and the sitemap. Defaults to `http://localhost:3000`. |
| `ELCA_NOW` | ISO timestamp that pins the "current time" used for event status and the footer year. E2E sets `2026-10-13T12:00:00-04:00`. Unset, real time is used and live pages revalidate about every 15 minutes (default `cacheLife`). |
| `NEXT_PUBLIC_ENABLE_UI_LAB` | Set to `1` at build time to expose `/en/ui-lab`. |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` / `NEXT_PUBLIC_SANITY_DATASET` | Sanity project and dataset (defaults `awp2kac0` / `production`). |
| `SANITY_API_READ_TOKEN` | Only if the dataset is private. Server-only; never prefix with `NEXT_PUBLIC_`. |
| `ELCA_CONTENT_SOURCE` | `mock` reads mentors/mentees from `data/mock/**` instead of Sanity. Unit and E2E tests set it. |

## Routes

`/{en|ko}` + `/`, `/about`, `/about/reports`, `/get-involved/mentorship`, `/get-involved/mentors`,
`/get-involved/donate`, `/events-news`, `/events-news/[slug]`, `/contact`.

## Structure

```
app/[locale]/         Routes (prerendered at build for en + ko; dynamic `[slug]` shells revalidate)
components/ui/        Primitives — the only place (with app/globals.css) that makes visual decisions
components/layout/    Header, Footer, floating buttons, overlay registry
components/sections/  Reusable page sections (Hero, cards, FAQ, …)
components/pages/     Page-specific sections and demo forms
data/mock/            Mock content — { en, ko } fields, same shape as future Sanity documents
lib/content/          Server-only repository: the ONLY way pages read data (swap point for Sanity)
lib/i18n/             Routing, navigation, locale resolver, metadata helpers
lib/validation/       zod schemas for every demo form
messages/             UI labels (en.json / ko.json — identical keys, unit-tested)
types/                Domain types (Doc = stored shape, View = locale-resolved)
tests/unit, tests/e2e Vitest and Playwright (e2e fixtures in tests/e2e/fixtures.ts)
```

## Sanity Studio

The Studio is embedded at `/studio` (`sanity.config.ts`, sidebar in `sanity.structure.ts`, schemas in
`schemaTypes/`). The sidebar follows the site:

| Sidebar | Document type | Shown on |
| --- | --- | --- |
| 멘토링 › 멘토 | `mentor` | Mentors page, home featured mentors, mentor testimonials |
| 멘토링 › 멘티 · 성공 사례(후기) | `mentee` | Testimonials on the home and mentorship pages |
| 멘토링 › 전문분야 | `expertise` | Tags picked on each mentor |
| 멘토링 › 다음 기수 | `nextCohort` (single document) | Mentorship page "Apply" box (next cohort, deadline) |
| Events & News › 행사·워크숍 | `event` | Events & News, event detail pages, home hero/highlights |
| Events & News › 블로그 글 (뉴스/스토리) | `post` | Events & News, post detail pages, home highlights |
| About ELCA › 임팩트 통계 | `stat` | Impact numbers on home and About (per-page group) |
| About ELCA › 걸어온 길 | `timelineEntry` | About › Our story |
| About ELCA › 임원진 | `teamMember` | About › Leadership & team |
| About ELCA › 보고서 | `report` | About › Reports (PDF download when a file is uploaded) |
| 스폰서 | `sponsor` | Home sponsor bar (logo and link when set) |

Every text field has English and 한국어 inputs. Fields marked `*` are required (in either language);
optional fields are hidden on the site when empty. When only one language is filled, the site shows it in
both locales (the Studio shows a warning). Event and post dates are entered in Toronto time. Events and posts
share `/events-news/<slug>`, so the Studio rejects a slug already used by the other type.

Published changes reach the site within about a minute (`cacheLife('minutes')`): the first request after that
triggers a background refresh, so reload once or twice. Soft navigations inside the site can keep showing a
page for up to 5 minutes; a full reload does not. Page copy (headings, intros, CTAs) is still in `data/mock/pages`;
until "다음 기수" is published, the mentorship page shows the sample cohort from there.

First-time setup: add `http://localhost:3000` (and the production URL) as a CORS origin with credentials in
sanity.io/manage. Sample content can be loaded per group (re-running overwrites only the seeded documents):

```bash
npx sanity exec scripts/seed-sanity.ts --with-user-token -- events posts stats   # or: all
```

## Editing content

- Mentors, mentees, events, posts, stats, sponsors, history, team, reports, next cohort → Sanity Studio at `/studio` (see above).
- Page copy and the remaining collections (FAQ, core values, donation tiers, site settings) → `data/mock/**` (both `en` and `ko`; a missing `ko` falls back to `en`).
- Button labels, form labels, errors → `messages/*.json` (keep keys identical in both files).
- Images → `data/mock/images.ts` (Unsplash stand-ins; replace with real photos).
- Design tokens → `app/globals.css` (`@theme`). Designer updates should only touch this file and `components/ui/*`.

## Known limitations

- **Event status is computed when a page is rendered.** Mock events are dated 2026-11 → 2027-03 (upcoming)
  and 2024-11 → 2026-06 (past). Builds outside that window will show different upcoming/past splits.
- Page copy, FAQ, core values, donation tiers, and site settings are still mock data. No deployment, auth, payments, email, or subscriptions (see `docs/specs/06-roadmap-sanity-vercel.md`).
- Social icons are lettermarks; the logo is a text wordmark.
