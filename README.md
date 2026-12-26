# Ivan Lee Dorillo · Portfolio V4.1

Independent digital developer in Bulacan, Philippines. Turning ideas into useful digital experiences.

[Portfolio URL](https://ivanleedorillo-ops.github.io/Dorillo-Portfolio/) · [GitHub](https://github.com/ivanleedorillo-ops) · [BIZMIND](https://github.com/ivanleedorillo-ops/BIZMIND) · [V4.1 audit and QA](qa/v4.1/REPORT.md) · [V4.0 project evidence](qa/v4/REPORT.md)

[The Creative Spark brand guide](BRAND_GUIDELINES.md) covers the editable artwork, profile image, icons and spacing.

## Preview and build

The two generated HTML pages are checked in for static GitHub Pages hosting. Start a local server from the repository root and visit http://127.0.0.1:8184/ or http://127.0.0.1:8184/bizmind.html. Opening raw files directly can block module scripts.

```powershell
python -m http.server 8184 --bind 127.0.0.1
```

After editing the source, rebuild with Node.js and check the output. No npm dependencies or PHP server are required.

```powershell
node build.mjs
node build.mjs --check
node --test tests/verify-portfolio.mjs
```

Optional browser tests use Python Playwright with Chromium. Keep the preview running in a second terminal. The tests intercept FormSubmit requests. Set `CHROME_BIN` to use a specific local browser executable or `PORTFOLIO_URL` to test another local preview.

```powershell
python -m pip install playwright
python -m playwright install chromium
python tests/browser.py
```

## Editing guide

- `src/data.mjs` holds the project catalog, evidence links, screenshot captions, workflow and test examples.
- `src/home.mjs` and `src/study.mjs` contain the two pages. `src/shared.mjs` supplies common layout, metadata, gallery and SVG icons. The templates contain trusted editorial content only.
- `assets/css/style.css` and `assets/css/workspace-motion.css` handle themes, responsive layouts, motion and the weekend guide illustration.
- `assets/js/main.js` progressively enhances navigation, project discovery, the screenshot viewer and inquiry form. The smaller JS modules handle the illustrative weekend guide and scroll effects.
- `assets/fonts/` contains Latin WOFF2 files for DM Sans and Newsreader from Fontsource with their OFL texts. No external font requests are needed.
- Preserve `.nojekyll`, both generated pages, relative asset paths and the root SEO files. Include untracked source, fonts and media when preparing a future commit. Update the sitemap date for content changes.

## Contact

The public form uses FormSubmit, with native HTML POST when scripts are unavailable. The enhanced path validates input, waits up to 15 seconds for a confirmed service response and offers a prefilled email link on failure. The old `contact.php` is unused. Changing the recipient requires updating the shared contact address and email fallback and checking activation. Service acceptance alone cannot confirm inbox delivery.

## Publication

The V4.1 work is local. Review the [QA report](qa/v4.1/REPORT.md) for remaining checks. No push, deployment or BIZMIND application changes are part of this update.
