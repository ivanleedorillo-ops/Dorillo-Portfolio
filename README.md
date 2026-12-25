# Dorillo Portfolio (V3.2)

Personal portfolio website of **Ivan Lee Dorillo** — *Building Practical Digital Solutions. Imagine. Plan. Build.*

- **Live Site:** https://ivanleedorillo-ops.github.io/Dorillo-Portfolio/
- **GitHub:** https://github.com/ivanleedorillo-ops
- **Flagship Project:** [BIZMIND](https://github.com/ivanleedorillo-ops/BIZMIND)

## Highlights
- **Interactive Problem → Build → Solution Hero Workspace** (`assets/js/hero-workspace.js`, `assets/css/workspace-motion.css`): Code-built 3-stage interactive workspace illustrating messy data, structured logic, and clear dashboard results with manual stage selection, keyboard navigation, and zero layout shift.
- **BIZMIND Flagship Showcase & Case Study** (`index.html`, `bizmind.html`): Authentic BIZMIND Pixel Office & dashboard previews, click-to-expand lightbox, illustrative precomputed sample explorer, and dedicated evidence-based case study.
- **Curated Project Discovery**: Highlights **BIZMIND**, **HorizonBias**, and **HorizonDownload** in Featured Projects by default, with `Show All Projects (7)` (including **ResearchVault**, **SecretWall**, **Craigslist Redesign**, and **PHP Learning Journey**), category filters, and a dedicated **Projects I Contributed To** gallery (**Corner Cravings** and **Ohana Biz**).
- **Aligned How I Work Timeline & Scroll Motion** (`assets/js/scroll-animations.js`): Clean marker-to-marker timeline connectors on both desktop and mobile, progressive-enhancement scroll reveals (`transform` + `opacity`), active sticky navigation indicators, Daytime/Nighttime theming, and `prefers-reduced-motion` support.
- **Static GitHub Pages Ready**: Zero build step, clean ES modules, accessible modals, and FormSubmit AJAX contact form with `mailto:` fallback.

## Local Preview
```powershell
python -m http.server 8080
```
Open `http://127.0.0.1:8080/` in your browser.

## Automated Checks
```powershell
node --test tests/verify-portfolio.mjs
```
