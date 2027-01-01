# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Marketing site for Casawiz (the app itself is another codebase). Static Astro + Tailwind CSS 4 + TypeScript, in English (`/`) and Spanish (`/es/`), hosted on GitHub Pages. The pages ship no JavaScript, cookies or trackers; the privacy policy says so, so keep it that way (the FAQ uses `<details>`, for example).

## Commands

```sh
npm install
npm run dev      # http://localhost:4321/casawizappweb/ (note the base path)
npm run check    # astro check: types only
npm run build    # astro check, then build to dist/
npm run preview  # serve dist/
```

There are no tests and no linter; `npm run build` is the only check, and it is what CI runs on pull requests. Pushing to `main` publishes the site.

## Architecture

**Pages are thin.** Each file in `src/pages` only passes a `locale` to a shared component (`Landing.astro`, `PrivacyPage.astro`), which picks its texts and renders inside `layouts/Base.astro` (head, canonical, hreflang, link previews). Never fork markup per language.

**Demo.** `/demo/` and `/es/demo/` are a static copy of the app's screens (`src/components/demo`, one component per app view), without its data or server. `src/demo-data.ts` holds the made-up household for both languages, computes its totals and lists the pages; `src/i18n/demo.ts` has the wording, copied from the app. When the app's screens change, update these by hand. It has no JavaScript: filters are radio buttons, live counts are CSS (`src/styles/demo.css`, at most 8 numbered checkboxes a page) and pop-ups use `popover`. Anything that would change data is a `Pretend` button that opens the "only a demo" note; do not add real text fields or forms, because the privacy policy says the site has none. Only the demo's first page is indexed.

**Translations.** `src/i18n/en.ts` defines the `Messages` type (`typeof en`) and `es.ts` must satisfy it, so a missing key fails the build. Array lengths are not checked: `everyone.items` is matched by index to `everyoneIcons` in `Landing.astro`, and both languages must have the same items.

**`src/config.ts` holds product facts that change the output:**
- `SIGNUPS` (`'soon' | 'invite' | 'open'`) must match how people can really get in; `'soon'` shows "Coming soon" and points to the demo. It switches the call to action, hero note, first steps, FAQ and closing note in both language files; edit every branch when changing that wording.
- `PRIVACY.operator`: while empty, the privacy pages and footer link are left out of the build (`getStaticPaths` returns nothing) but still show in `npm run dev`. That is why those routes are the dynamic files `[privacy].astro` and `es/[privacidad].astro`.

**Links and base path.** The site is served under `/casawizappweb` by default, and the deploy workflow sets `SITE_URL` and `BASE_PATH` from the GitHub Pages settings, so a custom domain needs no code change. Build internal links with `sitePath`, `homePath` or `privacyPath` from `src/config.ts`, never a hardcoded `/…`. `trailingSlash` is `'always'`.

**Styles.** `src/styles/global.css` clears Tailwind's default palette (`--color-*: initial`), so classes like `bg-gray-100` do nothing. Use the tokens defined there: each app section has a tint and a matching `-ink` text color (`bg-tasks` / `text-tasks-ink`). It also defines the `wrap`, `band`, `btn` and `phone` utilities.

**Screenshots** are loaded by name as `src/assets/shots/<locale>-<name>.png`; the build fails if either language is missing one. They show a made-up family, never real data.

## Content rules

From `docs/website-brief.md`; read it before changing copy.

- Do not claim: testimonials, user counts or ratings; a price or "free"; recipe import from links, AI task suggestions or AI budget analysis; bank sync, reminders, offline use or app-store apps.
- The app's address must not appear anywhere in this repository or site, and the "Open Casawiz" buttons are disabled on purpose (`<button disabled>`). Do not link them until the user asks.
- The page's intended goal is to open Casawiz. Blog, pricing, testimonials, waitlist form and analytics are out of scope for now.
- English and Spanish carry the same content. WCAG 2.2 AA, and no sideways scrolling from 320 px.
- Every statement in `src/i18n/privacy.ts` describes what the app and its hosting really do. When the meaning changes, update both languages and `PRIVACY.updated`.
