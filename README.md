# harunensar.github.io · `v2.0.1`

Personal website of **Harun Ensarioğlu** — Robotic Software Developer (Physical AI, Humanoid & Quadruped Robotics, RL, VLA, UAV Control).

## Releases
- **`v2.0.1`** — Cool anodized aluminum (`#EEF1F4`) + technical cobalt blueprint (`#1648A8`) palette, pure `IBM Plex Sans` + `JetBrains Mono` typography, concrete engineering proof & profile snapshot on homepage, aerospace slate dark mode (`#0B0F14`).
- **`v2.0.0`** — Architectural multi-page redesign with `HE` brand monogram, editorial projects & blog ledgers, restrained optical liquid glass on floating chrome.
- **[`v1.0.0`](https://github.com/HarunEnsar/harunensar.github.io/releases/tag/v1.0.0)** — Initial dark-mode portfolio with particle backdrop and card grid layout.

## Live Site
[https://harunensar.github.io](https://harunensar.github.io)

## Local Preview
Opening HTML files directly via `file://` can trigger YouTube embed restrictions (`Error 153`) and `localStorage` isolation between folders. Run a local HTTP server from the repository root to preview the site as it behaves on GitHub Pages:

```bash
# Option 1: Python 3
python -m http.server 5500 --bind 127.0.0.1

# Option 2: Node.js
npx serve -l 5500 .
```

Then open [http://127.0.0.1:5500](http://127.0.0.1:5500).

## Tech Stack
- **HTML5** — Semantic multi-page architecture, Open Graph, JSON-LD (Schema.org)
- **Vanilla CSS3** — Architectural design system with custom properties (Warm Paper Light default & Obsidian Dark toggle, subtle optical liquid glass on floating chrome)
- **Vanilla JavaScript** — Theme persistence (`theme.js`), TR/EN i18n, project modal, galleries & fullscreen lightbox (`main.js`)
- **GitHub Pages** — Static hosting

## Structure
```
├── index.html          # Single-viewport editorial cover (Identity + Live Asimov-1 RL stage + Highlights strip)
├── projects/index.html # Editorial projects ledger + archive, category filters, modal & lightbox
├── about/index.html    # Profile, KPI strip, technology stack, career & education ledger
├── blog/index.html     # Editorial blog ledger with category filters
├── blog/posts/         # Individual technical write-ups with SVG/CSS charts & Error-153-safe YouTube embeds
├── cv/index.html       # CV viewer (TR/EN toggle, PDF embed & direct downloads)
├── contact/index.html  # Direct channels (one-click email copy) + WSL2 robotics status console
├── 404.html            # Custom 404 page
├── assets/css/         # Design tokens, components, page layouts
├── assets/js/          # Theme toggle & core interactions
├── assets/img/         # Brand monogram favicon, project & blog media
├── assets/videos/      # Asimov-1 25-DOF humanoid RL showcase video
├── sitemap.xml         # Search engine sitemap
├── robots.txt          # Crawler rules
├── cv_en.tex           # LaTeX source (EN)
└── cv_tr.tex           # LaTeX source (TR)
```

## Highlights
- Single-viewport multi-page homepage with zero scroll clutter
- Cool anodized aluminum light theme (`#EEF1F4`) + technical cobalt blueprint accent (`#1648A8`) default, aerospace slate dark mode toggle (`#0B0F14`), WCAG AA/AAA verified contrast (`6.25:1–18.0:1`)
- Restrained optical liquid glass on floating chrome (navbar, video HUD badge, modal, scroll-to-top)
- TR/EN bilingual toggle with `localStorage` persistence
- Responsive layouts with mobile navigation drawer across all pages

## License
© 2026 Harun Ensarioğlu. All rights reserved.
