# mtm6407-static-site-terh0011

A personal interest site about the fan-made Star Wars games, mods and web projects I build.

- **Name:** Peter Terhune
- **Student Number:** 000000000 <!-- replace with your student number -->
- **Static Site Generator:** [VitePress](https://vitepress.dev)

**Live site:** https://terh0011.github.io/mtm6407-static-site-terh0011/

## Pages

| Page | Template (VitePress layout) |
| --- | --- |
| Home (`docs/index.md`) | `home`: hero banner and feature cards |
| Projects (`docs/projects/index.md`) | `page`: full-width custom page with Vue card-grid components |
| About, Classic Games, Modding Guide, Force Battles, Star Wars Miniatures Online, Mod Experiments | `doc`: article layout with sidebar and on-page outline |

The site-wide navigation (top nav bar plus sidebar) is set in `docs/.vitepress/config.mts`. The default theme is responsive and collapses the navigation into a menu on small screens. The custom components use CSS grid with `auto-fill`/`auto-fit` so they reflow on any width.

## Run locally

```bash
npm install
npm run docs:dev      # dev server at http://localhost:5173/mtm6407-static-site-terh0011/
npm run docs:build    # production build into docs/.vitepress/dist
npm run docs:preview  # preview the production build
```

## Deploy (GitHub Pages)

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

If your GitHub username or repo name changes, update the `repo` constant at the top of `docs/.vitepress/config.mts` so the `base` path matches.
