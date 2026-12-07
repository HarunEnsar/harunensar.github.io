# 🤖 harunensar.github.io

Personal portfolio website — **Harun Ensarioğlu**, Robotic Software Developer.

## 🔗 Live Site
[https://harunensar.github.io](https://harunensar.github.io)

## 💻 Local Preview
Opening HTML files directly via `file://` can trigger YouTube embed restrictions (`Error 153`) and `localStorage` isolation between folders. Run a local HTTP server from the repository root to preview the site exactly as it behaves on GitHub Pages:

```bash
# Option 1: Windows / Linux / macOS (Python 3, IPv4 bind)
python -m http.server 5500 --bind 127.0.0.1
# (WSL/Linux: python3 -m http.server 8000 --bind 127.0.0.1)

# Option 2: Node.js
npx serve -l 5500 .
```

Then open [http://127.0.0.1:5500](http://127.0.0.1:5500) in your browser.

## 🛠️ Tech Stack
- **HTML5** — Semantic structure, Open Graph, JSON-LD (Schema.org)
- **Vanilla CSS3** — Design system with custom properties (Dark & Light themes)
- **Vanilla JavaScript** — Neural particle animation, i18n, theme persistence
- **GitHub Pages** — Static hosting

## 📂 Structure
```
├── index.html          # Landing page (Asymmetric Hero with live Asimov-1 RL video + Explore Strip)
├── projects/index.html # Featured & full robotics/software projects + interactive detail modal & lightbox
├── about/index.html    # About, Skills, Experience & Education
├── blog/index.html     # Blog listing with category filters
├── blog/posts/         # Individual technical blog posts
├── cv/index.html       # CV page (TR/EN toggle, PDF embed)
├── contact/index.html  # Contact channels (one-click email copy) + WSL2 terminal card
├── 404.html            # Custom terminal-styled 404 page
├── assets/css/         # Design system, components, page styles
├── assets/js/          # Theme toggle, calm particles, main interactions
├── assets/img/         # Favicon, project screenshots & blog covers
├── assets/videos/      # Asimov-1 humanoid RL showcase video
├── sitemap.xml         # Search engine sitemap
├── robots.txt          # Crawler rules
├── cv_en.tex           # LaTeX source (EN)
└── cv_tr.tex           # LaTeX source (TR)
```

## ✨ Features
- Clean multi-page portfolio architecture (`Home`, `Projects`, `About`, `Blog`, `CV`, `Contact`)
- Balanced graphite/ink dark & lab-paper light themes with cross-page `localStorage` persistence
- Toned-down single-accent Canvas particle backdrop in the hero section
- Interactive project detail modal, auto-advancing galleries, and fullscreen image lightbox
- Refined `harun@wsl2:~/robotics` terminal block on the contact page
- TR/EN language toggle with `localStorage` persistence
- Responsive design with mobile navigation drawer across all pages
- Technical blog with category filtering, SVG/CSS engineering charts & Error-153-safe YouTube embeds
- SEO ready (`sitemap.xml`, `robots.txt`, canonical links, Open Graph, JSON-LD)

## 📄 License
© 2026 Harun Ensarioğlu. All rights reserved.
