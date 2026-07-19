import { defineConfig } from 'astro/config';

// REPLACE "annyanaidu" below with your actual GitHub username before deploying.
// This project is configured as a GitHub Pages USER/ROOT site
// (repo must be named "annyanaidu.github.io"), so there is no `base` path.
// If you instead deploy this as a PROJECT site (e.g. "annyanaidu.github.io/annya-portfolio"),
// you must add `base: '/annya-portfolio'` and update the `site` value to match.
export default defineConfig({
  site: 'https://annyanaidu.github.io',
});
