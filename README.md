# Annya S - Portfolio

A single-page portfolio website for Annya S, a 10th-standard student at Genius Global School, Bengaluru.
Built with [Astro](https://astro.build), styled entirely with Astro scoped CSS plus one global stylesheet.
No Tailwind, no CSS framework, no prebuilt theme, no UI component library.

The site is one scrolling page (`src/pages/index.astro`) made of anchored sections: Home (hero), About, Sports, Dance, Art, Music, MUN, and Podcast.
A sticky header links to each section and includes a light/dark mode toggle.

## Project status

The site is complete: project setup, layout shell, header, footer, the design system (`src/styles/global.css`), and all eight page sections are built and wired into `src/pages/index.astro`.
Each section lives as its own component under `src/components/` (`Hero`, `About`, `Sports`, `Dance`, `Art`, `Music`, `Mun`, `Podcast`) and is composed onto the single page in that order, matching the header nav.

## Run locally

Requires Node 18.20+, 20.3+, or 22+.

```bash
npm install
npm run dev
```

The dev server prints a local URL (typically `http://localhost:4321`).

## Build

```bash
npm run build
```

Output goes to `dist/`.

```bash
npm run preview
```

serves the built `dist/` output locally, useful for a final check before deploying.

## Deploy to GitHub Pages

This project is configured for a GitHub Pages **user/root site** (a site served at `https://USERNAME.github.io`, no sub-path).

1. Create a GitHub repository named exactly `USERNAME.github.io` (replace `USERNAME` with your actual GitHub username).
2. In `astro.config.mjs`, replace the placeholder `USERNAME` in the `site` value with your actual GitHub username.
3. Push this project to that repository's `main` branch.
4. In the repository, go to Settings -> Pages, and under "Build and deployment" set Source to "GitHub Actions".
5. Push to `main` (or re-run the workflow manually from the Actions tab).
   The workflow at `.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages automatically.

If you instead want a **project site** (served at `https://USERNAME.github.io/repo-name`), you must additionally set `base: '/repo-name'` in `astro.config.mjs` and update `site` to match; the current config assumes a root site and does not set `base`.

## Design system

`src/styles/global.css` defines every color, spacing, typography, radius, and shadow token, plus the reusable classes (`.container`, `.section`, `.section-title`, `.section-kicker`, `.card`, `.card-grid`, `.btn` / `.btn-primary` / `.btn-secondary` / `.btn-outline`, `.tag` / `.chip`) that every section component should build on.
Read the comment block at the top of that file before adding a new section.

## Where things live

- `src/layouts/BaseLayout.astro` - shared HTML shell (head, Header, Footer, slot for page content).
- `src/components/Header.astro` - sticky nav and the dark-mode toggle.
- `src/components/Footer.astro` - footer with placeholder social/podcast links.
- `src/styles/global.css` - the design system (tokens and reusable classes).
- `src/pages/index.astro` - the single page; section components get composed here.
- `public/favicon.svg` - site favicon.

## Privacy

This site is about a minor and intentionally shows only her name, school, city, and interests.
It does not include any contact form, email address, or family information.
