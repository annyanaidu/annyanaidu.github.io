import { defineConfig } from 'astro/config';

// REPLACE "USERNAME" below with your actual GitHub username before deploying.
// This project is configured as a GitHub Pages USER/ROOT site
// (repo must be named "USERNAME.github.io"), so there is no `base` path.
// If you instead deploy this as a PROJECT site (e.g. "USERNAME.github.io/annya-portfolio"),
// you must add `base: '/annya-portfolio'` and update the `site` value to match.
export default defineConfig({
  site: 'https://USERNAME.github.io',
});
