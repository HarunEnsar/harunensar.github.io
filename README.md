# 🤖 harunensar.github.io

Personal portfolio website — **Harun Ensarioğlu**, Robotic Software Developer.

## 🔗 Live Site
[https://harunensar.github.io](https://harunensar.github.io)

## 💻 Local Preview
Opening HTML files directly via `file://` can trigger YouTube embed restrictions (`Error 153`) and `localStorage` isolation between folders. Run a local HTTP server from the repository root to preview the site exactly as it behaves on GitHub Pages:

```bash
# Option 1: Windows / Linux / macOS (Python 3, IPv4 bind)
python -m http.server 8000 --bind 127.0.0.1
# (WSL/Linux: python3 -m http.server 8000 --bind 127.0.0.1)

# Option 2: Node.js
npx serve -l 8000 .
```

Then open [http://127.0.0.1:8000](http://127.0.0.1:8000) in your browser.

## 🛠️ Tech Stack
- **HTML5** — Semantic structure, Open Graph, JSON-LD (Schema.org)
- **Vanilla CSS3** — Design system with custom properties (Dark & Light themes)
- **Vanilla JavaScript** — Neural particle animation, i18n, theme persistence
- **GitHub Pages** — Static hosting

## 📂 Structure
```
├── index.html          # Main page (Hero, Projects, About, Skills, Experience, Education, Blog Preview, Contact)
├── cv/index.html       # CV page (TR/EN toggle, PDF embed)
├── blog/index.html     # Blog listing with category filters
├── blog/posts/         # Individual blog posts
├── assets/css/         # Design system, components, page styles
├── assets/js/          # Theme toggle, particles, main interactions
├── assets/img/         # Favicon and project screenshots
├── sitemap.xml         # Search engine sitemap
├── robots.txt          # Crawler rules
├── cv_en.tex           # LaTeX source (EN)
└── cv_tr.tex           # LaTeX source (TR)
```

## ✨ Features
- Dark & Light theme toggle with cross-page `localStorage` persistence
- Neural network particle animation (Canvas)
- Glassmorphism cards with hover glow effects & project visuals
- Terminal-style UI elements
- Typing effect and smooth intro auto-scroll in hero section
- Scroll-triggered animations
- TR/EN language toggle with `localStorage` persistence
- Responsive design with mobile navigation drawer
- Blog with category filtering & YouTube embeds
- SEO ready (`sitemap.xml`, `robots.txt`, canonical links, Open Graph, JSON-LD)

## 📄 License
© 2026 Harun Ensarioğlu. All rights reserved.
