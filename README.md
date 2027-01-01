# casawizappweb

Marketing website for Casawiz, the shared household organizer. A static site in English (`/`) and Spanish (`/es/`), published on GitHub Pages.

Built with [Astro](https://astro.build) 7, Tailwind CSS 4 and TypeScript. The pages ship no JavaScript of their own, no cookies and no trackers.

## Work on it

Needs Node.js 22.23.4 or newer (`.nvmrc` has the version CI uses).

```sh
npm install
npm run dev      # http://localhost:4321/casawizappweb/
npm run build    # type check, then build to dist/
npm run preview  # serve dist/
```

| To change | Edit |
|---|---|
| Wording | `src/i18n/en.ts` and `src/i18n/es.ts` (the build fails if a key is missing) |
| Coming soon, invite-only or open sign-ups | `src/config.ts` |
| Privacy policy | `src/i18n/privacy.ts`; it is published only once `PRIVACY.operator` in `src/config.ts` is filled in |
| Sections and layout | `src/components/Landing.astro`, `House.astro` |
| Demo (`/demo/`, `/es/demo/`) | Household: `src/demo-data.ts`; wording: `src/i18n/demo.ts`; screens: `src/components/demo/` |
| Colors and type | `src/styles/global.css` |
| Screenshots | `src/assets/shots/<en or es>-<name>.png` (made-up family, never real data) |
| Link previews | `public/og-en.png`, `public/og-es.png` (1200 × 630) |

Positioning, claims we avoid and how to measure the site: [docs/website-brief.md](docs/website-brief.md).

## Publish

1. Once: repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main`. `.github/workflows/deploy.yml` builds and publishes to <https://mafevelasquez.github.io/casawizappweb/>. Pull requests are only built.

**Custom domain** (such as `www.casawizapp.com`): set it under Settings → Pages, add the DNS record GitHub shows, then run the workflow again. The build reads the address from the Pages settings, so no code changes.
