# AGENTS.md

Static two-page portfolio. No build, no package manager, no tests, no lint, no CI.

## Structure

- `index.html` — AI portfolio (hero, metas, trajetória, footer).
- `projetos-web.html` — web project archive (4 featured projects + 7 lab repos).
- `404.html` — error page using the shared design system.
- `styles.css` — single shared design system. Header/nav/footer markup is duplicated between the two main pages; repeat changes in both.
- `script.js` — single shared script, loaded at end of `<body>` on every page.
- `assets/img/yankee-ai-fox.png` — source hero portrait (1728×2304, heavy). Keep it as source.
- `assets/img/yankee-ai-fox.webp` (1200×1600) and `yankee-ai-fox-600.webp` — optimized derivatives used via `<picture>`/`srcset`. If the source changes, regenerate with Pillow: `LANCZOS` resize, WebP `quality=90, alpha_quality=100`. Never upscale.
- `public/` — project screenshots (`agendia-desktop.png`, `ctrlx-desktop.png`, `fiz-desktop.png`, `boreas-ufrn.png`) used on `projetos-web.html`. Profile photos (`foto_perfil*.png`, `*semfundo.webp`) are archived from the previous design and are not referenced by the current pages. Keep asset paths relative.
- `favicon.svg`, `robots.txt`, `sitemap.xml`, `CNAME` — deploy/meta.
- `linkedin-cover.html` — standalone LinkedIn banner export tool, not linked from the site.
- `README.md` — GitHub profile content, not site content.

## Design system

Identity: minimal technical/futuristic HUD. Carbon black `#09090B` + subtle 64px grid (`rgba(255,255,255,0.03)`); surfaces `#111114`; hairlines `rgba(255,255,255,0.08)`; text `#F4F4F5` / `#A1A1AA`; sole accent orange `#FF5500` with glow `rgba(255,85,0,0.25)`. Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (labels, status, numbers). Fox logo is an inline SVG `<symbol id="fox-mark">` reused with `<use>`; do not replace it with a raster.

Hero image uses `mask-image: linear-gradient(to bottom, #000 74%, transparent 100%)` on `.portrait` plus HUD corners/lines. Keep mask on the wrapper, not on the HUD overlays. Motion uses `cubic-bezier(0.16, 1, 0.3, 1)`.

## Run / preview

No dev server configured. Preview with any static server, e.g. `python3 -m http.server` in repo root. Open via `http://localhost:8000/index.html`, not `file://`.

## Conventions (script.js ↔ HTML contract)

- `data-reveal` — hidden until `IntersectionObserver` adds `.visible`; 1.5s safety timer force-reveals; `<noscript>` style reveals with JS off. Optional inline `--delay` for stagger.
- `data-year` — footer year auto-filled.
- `data-nav-toggle` + `aria-controls="nav-principal"` — mobile nav; opens/closes on click, link click, Escape, and resize >900px.
- `data-goal` — goal card; observer adds `.is-filled`, which animates `.meter-fill` to `--progress`. Keep `role="progressbar"` + `aria-valuenow` in sync with the visible value and `--progress`.
- Index nav anchors (`#inicio`, `#metas`, `#trajetoria`) are scroll-spied by `script.js`. Sections need `scroll-margin-top` (already on `.section`).
- Featured project cards use IDs `#agendia`, `#ctrlx`, `#fiz`, `#boreas`; README deep links point to `projetos-web.html#...`.
- Cartões de projeto não têm demo pública própria: preserve only real links (GitHub). Boreas is `Privado / Interno`.
- Responsive breakpoints: `1080px` (lab grid 3 cols), `1024px` (goals 2 cols), `900px` (mobile nav, hero stacks, footer stacks), `720px` (featured projects 1 col), `560px` (goals/lab 1 col, compact header).
- Pages are `lang="pt-BR"`. Keep copy in Portuguese.

## Deploy

Static hosting via GitHub Pages. Push to `main` serves from repo root; keep all asset paths relative (`styles.css`, `script.js`, `*.html`, `assets/`, `public/`) with no leading `/`.

## Git

Never run `git commit`, `git push`, or any other git command on your own. Only run git commands when the user explicitly asks.
