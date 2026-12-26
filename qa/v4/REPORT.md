# V4.0 audit and verification · December 26, 2026

## Starting point

I inspected the [live homepage](https://ivanleedorillo-ops.github.io/Dorillo-Portfolio/) and [case study](https://ivanleedorillo-ops.github.io/Dorillo-Portfolio/bizmind.html) in Chromium and compared them to the clean local main branch at 310d524. Both pages returned HTTP 200. The original repository used plain HTML, CSS, ES modules, remote fonts and eight passing Node tests. It had no package build, linter or deployment workflow. The GitHub Pages configuration included .nojekyll, robots.txt and a two-page sitemap.

The navigation, theme switch, real photograph, project images, separate team gallery and marker-to-marker timeline were worth preserving. Three hero links competed with a cycling mock file list. Generic service cards and the skill grid offered few concrete decisions for a client. Project information appeared in multiple files, some test counts were stale, and the form claimed inbox delivery from an API response. On a 390px viewport the original case study measured 15,171 CSS pixels tall. The original did fit horizontally at the sampled widths. Long sections, repeated grids, hidden project details and custom dialog focus were higher priorities than page-wide overflow.

## Decisions and files

Ivan is presented as a digital solutions developer and IT student. A business owner can follow one sales question from a file through an annual comparison and a proposed cost review, then open the test evidence. The illustration is a custom SVG and HTML explanation of synthetic Copperline data. It is separate from actual BIZMIND captures.

- The homepage leads through common record, reporting and administrative problems, BIZMIND evidence, possible dashboards, shared internal applications, workflow improvements and AI-assisted summaries. It distinguishes project evidence from possible work. A project library, reliability examples, five collaboration steps, biography and project inquiry follow.
- The case study separates business questions, screenshots, test findings, corrective work, architecture and limitations. Two owner-controlled pages rendered from the Copperline mock report supplement the existing Pixel Office, import, analytics, forecast and strategic report screenshots. The original portrait is unchanged.
- `build.mjs` renders `index.html` and `bizmind.html` from `src/`. This keeps the full text, native disclosures and image links available without JavaScript. The static site still runs directly from the repository root.
- The two stylesheets, theme and navigation, sales illustration, tabbed galleries, native dialogs, form handling, filters and scroll observer were updated. Unreferenced pixel-office.css, bizmind-visuals.js and bizmind-characters.js were removed after checking dependencies. Motion runs on entry, with manual diagram controls and a reduced-motion path.
- The favicon, social preview, sitemap and page metadata were refreshed. The 1200 × 630 preview was rendered from the site itself. Canonical URLs keep the repository subpath. The two HTML files, runtime scripts, CSS and associated assets are ready for static hosting.
- The original Node suite was adapted to the new data location, native disclosures, screenshot metadata and removal of character rendering. Four regression tests and a separate browser suite were added. See the [editing and preview guide](../../README.md).

## Claim review

The [owner profile](https://github.com/ivanleedorillo-ops/ivanleedorillo-ops) supplies the professional account links and email. The featured order is [BIZMIND](https://github.com/ivanleedorillo-ops/BIZMIND), [HorizonBias](https://github.com/ivanleedorillo-ops/HorizonBias) and [HorizonDownload](https://github.com/ivanleedorillo-ops/HorizonDownload). The market tool separates seven technical timeframes from economic commentary. The authorized media tool uses a local worker and has a [static demo](https://ivanleedorillo-ops.github.io/HorizonDownload/). Its test counts are repository records, not reruns here.

[ResearchVault](https://github.com/ivanleedorillo-ops/ResearchVault) stays in All projects. Current public and administrative controllers show more work than its milestone summary. No school deployment is claimed. [PHP Learning Journey](https://github.com/ivanleedorillo-ops/PHP-Learning-Journey) distinguishes completed basics from syllabus items. SecretWall and the Craigslist design exercise retain screenshots and existing role descriptions. SecretWall’s unresponsive free-host link was omitted. [Corner Cravings](https://github.com/rheywindarantan-web/Corner-Cravings/pulls?q=is%3Apr+author%3Aivanleedorillo-ops+is%3Amerged) has five verified merged contributions. The [Ohana Biz portal](https://ohanabiz.xo.je/index.php) rendered in Chromium. Its contributor credit follows the owner’s existing portfolio. No narrower ownership was assumed.

### BIZMIND

The audit used read-only access to the sibling BIZMIND project, its change log, test fixtures, import and coverage checks, analytics and forecasting services, report validator, headquarters assets, test records and PDFs. No private files, customer IDs or raw datasets were added. No live inference or BIZMIND test run was performed.

| Evidence | What was verified |
| --- | --- |
| [Copperline reconciliation](https://github.com/ivanleedorillo-ops/BIZMIND/blob/main/docs/V1_4_FINANCIAL_VALIDATION.md) | Re-summed 734 test rows to $7,035,620.23. The online channel rose from $380,451.51 to $474,054.43 in 2025, up 24.6%. Contribution moved from $56,654.32 to −$18,133.81. The hero uses the monthly channel totals. Full-file values include an incomplete final month. |
| [Clifton lifecycle tests](https://github.com/ivanleedorillo-ops/BIZMIND/blob/main/docs/V1_6_1_ANALYSIS_RUN_LIFECYCLE.md) | Independently grouped fixture net sales by year and account. £461,347.99 fell to £347,356.70. One account declined £171,621.57 and other accounts grew £57,630.28 in aggregate. The cause remains unknown. |
| [HarvestMart and engineering history](https://github.com/ivanleedorillo-ops/BIZMIND/blob/main/docs/PROJECT_STATE.md) | The annual test record shows 876 receipts, ₱713,601.55 net and 21.14% gross margin. A prior-year comparison is unavailable. |
| Local V1.6.4 development record | The December 21 local PROJECT_STATE.md and V1_6_4_QUEUE_RECOVERY.md describe a mock run recovering once with four stages retained and 232 SQLite, 13 MariaDB, 50 frontend and 29 office tests passing. The public repository record checked here was earlier. The [public showcase](https://ivanleedorillo-ops.github.io/BIZMIND/) identified V1.6.2. |
| Report captures | Copperline mock run 86, executive page 1 and action plan page 3. The original PDF identifies provisional coverage. The images are examples of report structure. |

These are test cases. None represents a paying client or realized financial benefit.

## QA results

- The static build, output freshness check, Node syntax checks and all 12 Node tests passed. Internal URLs and IDs resolve. Git whitespace checks passed. No repository lint command existed.
- Chromium covered both pages at 320, 360, 375, 390, 393, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels in both themes. Checks covered overflow, clipped headings and labels, chart spacing and individual timeline gaps. No browser console errors or uncaught exceptions occurred in the HTTP regression run.
- Keyboard tests covered menu focus and Escape, CTA destinations, theme persistence, diagram controls, six project filters, project dialogs, nested previews, zoom, focus restoration and gallery tabs. The case study's seven previews and three test examples were exercised on desktop and mobile. Reduced-motion, normal scroll reveal and JavaScript-disabled paths were checked.
- axe-core 4.14.1 found no violations on either page at 390px and 1440px in both themes. Additional scans covered the full project list, project dialog, image dialog and zoom. This is automated evidence. Screen-reader sessions, Safari, Firefox and physical devices remain untested.
- Gallery and layout screenshots were inspected. At 390px the case study is now 4,951 CSS pixels tall with disclosures closed. The homepage measured 9,382px. The illustration and case controls can be used without waiting for the animation.
- Retained project and evidence URLs returned HTTP 200. LinkedIn rejected automated access with HTTP 999. Its address matches the owner's GitHub profile. The existing GitHub Pages URLs still represent the published version until deployment.
- FormSubmit was reachable in Chromium. Browser checks intercepted submissions and exercised invalid fields, duplicate attempts, optional fields, failure with retained values, email fallback and confirmed acceptance. Unit tests cover activation and ambiguous responses. No live inquiry was sent. Recipient activation, inbox delivery and the live social crawler preview still need an authorized post-publication check.

### Performance

Fresh local Chromium contexts, three loads per page and viewport, unthrottled loopback HTTP, two seconds of observation per load. Times and initial transfer sizes below are medians. Local measurements cannot establish real visitor experience or an INP score.

| Page | Viewport | First contentful paint | Largest contentful paint | Layout shift | Initial transfer |
| --- | --- | --- | --- | --- | --- |
| Home | 390 × 844 | 148 ms | 148 ms | 0 | 293,288 bytes |
| Home | 1440 × 960 | 152 ms | 152 ms | 0 | 656,234 bytes |
| BIZMIND | 390 × 844 | 60 ms | 60 ms | 0 | 263,590 bytes |
| BIZMIND | 1440 × 960 | 64 ms | 64 ms | 0 | 263,590 bytes |

The first pass detected movement from late fonts and mobile navigation. Preloading three local fonts and reserving the enhanced layout during module startup removed observed shifts in all twelve final loads. The gallery keeps secondary screenshots lazy.

### Screenshots

| Page | Mobile | Tablet | Desktop |
| --- | --- | --- | --- |
| Homepage | [390](home390.jpg) | [768](home768.jpg) | [1440](home1440.jpg) |
| Case study | [390](case390.jpg) | [768](case768.jpg) | [1440](case1440.jpg) |

[Dark theme at 1440px](dark.jpg) · [Social preview](../../assets/images/og-preview.png)

### Handoff

The working tree started clean on main. The generated pages, new templates, assets, browser tests and QA files remain local and uncommitted. No deployment, push or change to the BIZMIND application was made. Include the new files when preparing a future commit.
