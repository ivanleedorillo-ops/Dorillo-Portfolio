# Dorillo Portfolio V2.0 — The Digital Office of Ivan Lee Dorillo

Personal portfolio website for **Ivan Lee Dorillo** — *Building Practical Digital Solutions. Imagine. Plan. Build.*

Designed as a warm, friendly, pixel-inspired Digital Office focused on practical problems solved, featuring a dedicated evidence-based case study for **BIZMIND**, a filterable project library, team contributions, a planning whiteboard, an Office Staff ID card, and a GitHub Pages-compatible Reception Desk contact form.

## Structure

```text
.
|-- index.html                 # Main Digital Office portfolio
|-- bizmind.html               # Dedicated BIZMIND Case Study page
|-- favicon.svg                # Pixel desk badge icon
|-- robots.txt                 # Search crawler rules
|-- sitemap.xml                # Canonical URLs for GitHub Pages
|-- .nojekyll                  # Static serving marker for GitHub Pages
|-- contact.php                # Legacy local XAMPP script (unused on GitHub Pages)
|-- assets/
|   |-- css/
|   |   |-- style.css          # Daytime & Nighttime Office design tokens, layout, UI
|   |   `-- pixel-office.css   # Interactive pixel office, pipeline, and agent styles
|   |-- js/
|   |   |-- main.js            # Theme, nav, BIZMIND demo, project filters, modal, contact form
|   |   |-- pixel-office.js    # Interactive HTML5 canvas pixel office + mobile vignette
|   |   `-- bizmind-visuals.js # Pixel mini-illustrations for BIZMIND stages & 5 agents
|   `-- images/
|       |-- og-preview.png     # Open Graph social sharing preview (1200x630)
|       |-- profile/           # Personal portrait (.webp)
|       |-- projects/          # Optimized project screenshots (.webp)
|       `-- bizmind/           # First-party Apache-2.0 synthetic BIZMIND captures (.webp)
`-- tests/
    `-- verify-portfolio.mjs   # Automated Node verification & regression suite
```

## Run Locally

Because the site uses native ES modules (`<script type="module">`), serve it over HTTP rather than opening `file://` directly:

### Option A — Node.js / Python static server (recommended)

```powershell
# Using Python (built-in)
python -m http.server 8080
# Open http://127.0.0.1:8080/
```

### Option B — XAMPP Apache

Place the repository inside `C:\xampp\htdocs\Dorillo-Portfolio`, start Apache, and open:

```text
http://localhost/Dorillo-Portfolio/
```

## Run Automated Tests

```powershell
node --test tests/verify-portfolio.mjs
```

## Deploy to GitHub Pages

This repository is zero-build static HTML/CSS/JS and deploys directly from the `main` branch root on GitHub Pages (`https://ivanleedorillo-ops.github.io/Dorillo-Portfolio/`). All internal links and assets use relative paths so sub-path hosting works cleanly.
