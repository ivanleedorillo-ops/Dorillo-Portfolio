/**
 * Dorillo Portfolio V3.2 — Core Interactions
 * Theme toggle, accessible nav, Problem-Build-Solution hero workspace,
 * BIZMIND tabbed showcase & compact sample explorer, visual-first project
 * library + rich Project Detail modal, About toggle, and Reception Desk form.
 */

import { initHeroWorkspace } from './hero-workspace.js';
import { initScrollAnimations } from './scroll-animations.js';
import { initBizmindVisuals } from './bizmind-visuals.js';

export const BIZMIND_STAGE_DETAILS = {
    1: {
        title: 'Stage 1 — Upload Sales CSV',
        summary: 'Drop a POS, accounting, or e-commerce CSV export. Smart Auto Import inspects encoding, delimiters, headers (including Filipino aliases), and duplicates before committing.',
        actor: 'Mira · Data Engineer (Deterministic)'
    },
    2: {
        title: 'Stage 2 — Analyze & Check Coverage',
        summary: 'Exact decimal math (brick/math) calculates net revenue, discounts, credit notes, gross margin where costs exist, and causal rolling-origin forecasts.',
        actor: 'BigDecimal Engine · Calculation v11'
    },
    3: {
        title: 'Stage 3 — Multi-Agent Review',
        summary: 'Jon (Sales) and Lina (Growth) interpret approved aggregate figures in parallel while Amara reviews drafts, rejects unsupported claims, and runs up to two revision rounds.',
        actor: 'Evidence-Constrained AI · Raw IDs Private'
    },
    4: {
        title: 'Stage 4 — Understand & Plan',
        summary: 'Dev compiles approved findings into Executive, Comprehensive, and Action Plan reports verified by 21 automated checks before publication.',
        actor: '21-Check Validated · Owner Decides'
    }
};

export const ILLUSTRATIVE_DATASETS = {
    harvestmart: {
        name: 'HarvestMart Retail',
        badge: 'Illustrative Precomputed Sample · Synthetic Retail Fixture',
        kpis: [
            { label: 'Net Revenue', value: 'PHP 713.6k', sub: '876 receipts' },
            { label: 'Gross Margin', value: '21.14%', sub: 'PHP 150.9k profit' },
            { label: 'Avg. Receipt', value: 'PHP 814.61', sub: 'After discounts' },
            { label: 'Coverage', value: '365 / 365 d', sub: 'Confirmed full year' }
        ],
        bars: [
            { label: 'Q1', value: 198, display: '198k', forecast: false },
            { label: 'Q2', value: 196, display: '196k', forecast: false },
            { label: 'Q3', value: 184, display: '184k', forecast: false },
            { label: 'Q4', value: 136, display: '136k', forecast: false },
            { label: 'Next 4w*', value: 154, display: '38.5k*', forecast: true }
        ],
        insight: '90-day revenue slowed 35.9% as average receipt dipped from PHP 907 to PHP 584. Missing prior-year data is withheld as "Not comparable" rather than guessed.',
        action: 'Review staple-item pricing and discount rules over the next 30 days. Gross profit excludes operating overhead.'
    },
    copperline: {
        name: 'Copperline Coffee (5-Yr)',
        badge: 'Illustrative Precomputed Sample · 60-Month Summary Fixture',
        kpis: [
            { label: '5-Yr Net Sales', value: 'USD 7.04M', sub: '60 months · 3 channels' },
            { label: 'Gross Margin', value: '54.53%', sub: 'USD 3.84M gross' },
            { label: 'Contribution', value: 'USD 2.84M', sub: 'After ship & ads' },
            { label: 'Best Forecast', value: '7.05% WAPE', sub: 'Linear trend' }
        ],
        bars: [
            { label: '2022', value: 1120, display: '1.12M', forecast: false },
            { label: '2023', value: 1290, display: '1.29M', forecast: false },
            { label: '2024', value: 1410, display: '1.41M', forecast: false },
            { label: '2025', value: 1442, display: '1.44M', forecast: false },
            { label: '2026*', value: 1773, display: '1.77M*', forecast: true }
        ],
        insight: 'E-commerce revenue grew to USD 474k in 2025, yet contribution swung to a USD 18.1k loss because discounts, shipping, and ad costs outpaced sales.',
        action: 'Audit e-commerce discount stacking and fulfillment charges alongside Retail Café before expanding promotions.'
    },
    clifton: {
        name: 'Clifton Wholesale (5-Yr)',
        badge: 'Illustrative Precomputed Sample · Pseudonymous Account Fixture',
        kpis: [
            { label: '5-Yr Net Sales', value: 'GBP 1.95M', sub: '4,524 invoices/credits' },
            { label: 'After Shipping', value: 'GBP 629k', sub: 'GBP 168k shipping' },
            { label: 'Accounts', value: '393 IDs', sub: 'Hashed privately' },
            { label: '2025 Shift', value: '-GBP 114k', sub: '1 key account drop' }
        ],
        bars: [
            { label: '2021', value: 225, display: '225k', forecast: false },
            { label: '2022', value: 392, display: '392k', forecast: false },
            { label: '2023', value: 529, display: '529k', forecast: false },
            { label: '2024', value: 461, display: '461k', forecast: false },
            { label: '2025', value: 347, display: '347k', forecast: false }
        ],
        insight: 'Overall 2025 sales fell GBP 114k even though other buyers grew GBP +57.6k—isolated to one key account (45.8% of 2024 sales) that paused after March 2025.',
        action: 'Check that account privately via owner-only lookup and review South East shipping costs while diversifying accounts.'
    }
};

export const BIZMIND_SHOWCASE_TABS = {
    office: {
        src: 'assets/images/bizmind/hq-workspace-light.webp',
        darkSrc: 'assets/images/bizmind/hq-workspace-dark.webp',
        alt: 'BIZMIND isometric pixel-art AI Headquarters running on synthetic HarvestMart Demo data',
        caption: 'AI Headquarters — Live five-agent isometric Pixel Office synced to queued analysis tasks (synthetic demo data).'
    },
    analytics: {
        src: 'assets/images/bizmind/ui-analytics.webp',
        alt: 'BIZMIND Sales Analytics dashboard showing coverage indicators, net revenue, and gross profit',
        caption: 'Sales Analytics — Exact BigDecimal net revenue, gross margin, and explicit 365-day coverage checks.'
    },
    forecast: {
        src: 'assets/images/bizmind/ui-forecast.webp',
        alt: 'BIZMIND Revenue Forecast chart with four-week projection band and holdout MAE',
        caption: 'Revenue Forecast — Strictly causal rolling-origin statistical models with visible MAE error and freshness dates.'
    },
    report: {
        src: 'assets/images/bizmind/ui-report-cover.webp',
        alt: 'BIZMIND Strategic Business Report with Executive, Comprehensive, and Action Plan views',
        caption: 'Strategic Reports — 21-check validated Executive Overview, 20-section report, Action Plan, and A4 PDF export.'
    }
};

export const PROJECT_CATALOG = {
    bizmind: {
        title: 'BIZMIND',
        badge: 'Flagship · Self-Hosted App',
        image: 'assets/images/bizmind/office-preview.webp',
        alt: 'BIZMIND isometric pixel-art AI Headquarters preview',
        role: 'Creator & Maintainer',
        status: 'Published V1.6.2 · Locally Verified V1.6.4 (Apache 2.0)',
        purpose: 'Helps small and growing businesses turn raw sales CSV exports into verified financial analytics, rolling-origin forecasts, and evidence-linked reports.',
        features: [
            'Smart CSV Auto Import with encoding, delimiter, duplicate, and Filipino alias detection',
            'Deterministic decimal analytics (brick/math) separated from five evidence-constrained AI agents',
            'Interactive Phaser 3 Pixel Office, A4 PDF reports, and 21 automated report checks',
            'Verified locally with 231 SQLite tests, 12 MariaDB tests, 50 Vitest tests, and 29 office tests'
        ],
        stack: ['Laravel 13', 'React 19', 'TypeScript', 'Phaser 3', 'MariaDB / SQLite', 'brick/math'],
        links: [
            { label: 'Read Case Study', href: 'bizmind.html', primary: true },
            { label: 'GitHub Repo', href: 'https://github.com/ivanleedorillo-ops/BIZMIND', external: true },
            { label: 'Public Showcase', href: 'https://ivanleedorillo-ops.github.io/BIZMIND/', external: true }
        ]
    },
    researchvault: {
        title: 'ResearchVault',
        badge: 'Academic Capstone · In Development',
        image: 'assets/images/projects/research-vault.webp',
        alt: 'ResearchVault institutional research repository preview',
        role: 'Developer (Academic Capstone)',
        status: 'Active Development — Milestone 1 Foundation Complete',
        purpose: 'Gives schools a centralized, librarian-managed home for approved student research studies so students and faculty can browse and search safely.',
        features: [
            'Librarian-controlled research catalog designed to be branded per school (e.g., AGSNHS)',
            'Public search and browsing without requiring student login accounts',
            'Milestone 1 complete (Laravel, MySQL, base public and admin views); CRUD & PDF storage next'
        ],
        stack: ['Laravel', 'PHP', 'MySQL', 'Blade', 'HTML / CSS'],
        links: [
            { label: 'View on GitHub', href: 'https://github.com/ivanleedorillo-ops/ResearchVault', external: true, primary: true }
        ]
    },
    horizondownload: {
        title: 'HorizonDownload',
        badge: 'Tested Local Web App',
        image: 'assets/images/projects/horizon-download.webp',
        alt: 'HorizonDownload media preparation interface',
        role: 'Creator & Developer',
        status: 'Functional Local App · 222 PHPUnit & 90 Playwright Runs',
        purpose: 'Prepares authorized public YouTube, TikTok, and Facebook media cleanly in a supervised queue, merging adaptive HD video/audio streams before browser download.',
        features: [
            'Strict URL validation, platform allowlists, and redirect-aware SSRF protection',
            'Laravel database queue with FFmpeg/FFprobe stream merging and MP3 audio extraction',
            'Short-lived download tickets and a static GitHub Pages showcase (backend runs locally)'
        ],
        stack: ['Laravel 12', 'PHP 8.2+', 'Alpine.js', 'FFmpeg', 'yt-dlp', 'PHPUnit & Playwright'],
        links: [
            { label: 'View on GitHub', href: 'https://github.com/ivanleedorillo-ops/HorizonDownload', external: true, primary: true },
            { label: 'Static Showcase', href: 'https://ivanleedorillo-ops.github.io/HorizonDownload/', external: true }
        ]
    },
    horizonbias: {
        title: 'HorizonBias',
        badge: 'Featured · Market Analysis & Research',
        image: 'assets/images/projects/horizon-bias.webp',
        alt: 'HorizonBias multi-timeframe spot gold technical bias dashboard',
        role: 'Creator & Developer',
        status: 'Functional Local App with Deterministic Demo Mode (No Live Public Host)',
        purpose: 'An AI-assisted Laravel 12 decision-support platform for XAU/USD (Spot Gold) market analysis and research, pairing deterministic 7-timeframe technical scores with separately displayed macro context—never trade triggers, execution, or profit guarantees.',
        features: [
            'Deterministic local indicators (EMA, Wilder RSI/ATR/ADX, MACD, ROC, confirmed pivots) across 7 completed-candle horizons (5m to 1mo) with zero repainting',
            'Dual-AI macro context (Gemini + Groq GPT-OSS) reading official Fed, BEA, BLS, and Treasury releases with server-hydrated citations and Laravel-computed consensus',
            'Read-only Refresh Status Center, What Changed? delta view, ATR-normalized historical alignment tracking, Document PiP Floating Monitor, and frozen PDF/DOCX/Print reports',
            'Explicit non-signal boundary: educational market context only—no entries, exits, position sizing, or financial advice'
        ],
        stack: ['Laravel 12', 'PHP 8.2+', 'MySQL', 'Alpine.js', 'Gemini / Groq API', 'PHPUnit'],
        links: [
            { label: 'View on GitHub', href: 'https://github.com/ivanleedorillo-ops/HorizonBias', external: true, primary: true }
        ]
    },
    secretwall: {
        title: 'SecretWall',
        badge: 'Personal Web App',
        image: 'assets/images/projects/secret-wall.webp',
        alt: 'SecretWall anonymous message sharing web app',
        role: 'Solo Developer',
        status: 'Live on Free-Tier Hosting (may sleep intermittently)',
        purpose: 'Provides a lightweight, dark-themed community board where visitors can post, browse, and filter anonymous thoughts and messages.',
        features: [
            'Simple message submission with categories and latest-post browsing',
            'Clean responsive interface designed for quick reading and posting'
        ],
        stack: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
        links: [
            { label: 'Visit Site', href: 'https://secretwall.xo.je/', external: true, primary: true }
        ]
    },
    craigslist: {
        title: 'Craigslist Redesign',
        badge: 'UI/UX Redesign Study',
        image: 'assets/images/projects/craigslist-redesign.webp',
        alt: 'Craigslist modern UI/UX redesign concept',
        role: 'UI/UX Designer & Front-End Builder',
        status: 'Design Exercise (Previous free host expired)',
        purpose: 'Reimagined Craigslist’s dense classifieds layout around a prominent search bar, clearer location selector, and cleaner visual hierarchy.',
        features: [
            'Focused search-first hero replacing cluttered multi-column text links',
            'Clear top navigation for location switching, language, account, and creating a post'
        ],
        stack: ['UI/UX Design', 'HTML5', 'CSS3'],
        links: []
    },
    phplearning: {
        title: 'PHP Learning Journey',
        badge: 'Learning Log · Ongoing',
        image: 'assets/images/projects/php-learning-journey.webp',
        alt: 'PHP Learning Journey repository landing page',
        role: 'Learner & Author',
        status: 'Ongoing Public Learning Repository',
        purpose: 'Documents step-by-step backend practice in core PHP and MySQL—building fundamentals cleanly from variables and forms to database queries.',
        features: [
            '27-topic structured syllabus covering syntax, validation, sessions, hashing, and MySQL',
            'Publicly documented exercises built to strengthen core backend understanding'
        ],
        stack: ['PHP', 'MySQL', 'XAMPP', 'HTML', 'Git'],
        links: [
            { label: 'View on GitHub', href: 'https://github.com/ivanleedorillo-ops/PHP-Learning-Journey', external: true, primary: true }
        ]
    },
    cornercravings: {
        title: 'Corner Cravings',
        badge: 'Team Contribution · 5 Merged PRs',
        image: 'assets/images/projects/corner-cravings.webp',
        alt: 'Corner Cravings responsive restaurant website',
        role: 'Contributor — Responsive Frontend & Ordering Workflows',
        status: 'Collaborative Team Repository (Owned by Rheywin Darantan)',
        purpose: 'A neighborhood food business website allowing customers to explore menus, check store info, place orders, and follow order status on mobile or desktop.',
        features: [
            'Five verified merged PRs authored by Ivan in the public repository',
            'Aligned frontend layouts to the high-fidelity Figma design and branding',
            'Connected responsive customer ordering, order tracking, and inventory views'
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'Responsive UI', 'Git PR Workflow'],
        links: [
            { label: 'View Team Repo', href: 'https://github.com/rheywindarantan-web/Corner-Cravings', external: true, primary: true }
        ]
    },
    ohanabiz: {
        title: 'Ohana Biz',
        badge: 'Team Contribution · Client Portal',
        image: 'assets/images/projects/ohana-biz.webp',
        alt: 'Ohana Business Consultancy client progress monitoring portal',
        role: 'Project Contributor',
        status: 'Collaborative Project (Free-Tier Web Host)',
        purpose: 'A work-progress monitoring portal enabling consultancy clients to view services and track the status of document processing requests online.',
        features: [
            'Client sign-in and account registration flow for tracking active requests',
            'Clear service overview and branch contact information for Bulacan clients'
        ],
        stack: ['PHP', 'HTML / CSS', 'Web Portal'],
        links: [
            { label: 'Visit Site', href: 'https://ohanabiz.xo.je/index.php', external: true, primary: true }
        ]
    }
};

function initThemeToggle() {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    function syncAria() {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        toggleBtn.setAttribute(
            'aria-label',
            current === 'dark' ? 'Switch to Daytime Office (Light Mode)' : 'Switch to Nighttime Office (Dark Mode)'
        );
        toggleBtn.setAttribute('aria-pressed', String(current === 'dark'));
    }

    syncAria();

    toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try {
            localStorage.setItem('theme', next);
        } catch {}
        syncAria();
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        try {
            if (!localStorage.getItem('theme')) {
                document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
                syncAria();
            }
        } catch {
            document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : 'light');
            syncAria();
        }
    });
}

function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-navigation');
    if (!toggle || !nav) return;

    function closeNav() {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation menu');
    }

    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    });

    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
            closeNav();
            toggle.focus();
        }
    });
}

function initBizmindShowcaseTabs() {
    const tabBtns = Array.from(document.querySelectorAll('[data-showcase-tab]'));
    const mediaView = document.getElementById('showcase-media-view');
    const demoView = document.getElementById('showcase-demo-view');
    const imgEl = document.getElementById('showcase-img');
    const captionEl = document.getElementById('showcase-caption');
    const expandTriggers = Array.from(document.querySelectorAll('[data-showcase-expand]'));

    if (tabBtns.length === 0 || !mediaView || !imgEl) return;

    let currentKey = 'office';
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function syncExpandMeta(src, alt, caption, title) {
        expandTriggers.forEach((btn) => {
            btn.dataset.previewSrc = src;
            btn.dataset.previewAlt = alt;
            btn.dataset.previewCaption = caption;
            btn.dataset.previewTitle = title;
        });
    }

    function renderTab(key, animate = true) {
        currentKey = key;
        tabBtns.forEach((btn) => {
            btn.setAttribute('aria-selected', String(btn.dataset.showcaseTab === key));
        });

        if (key === 'sample') {
            mediaView.hidden = true;
            if (demoView) demoView.hidden = false;
            return;
        }

        const item = BIZMIND_SHOWCASE_TABS[key];
        if (!item) return;
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const nextSrc = isDark && item.darkSrc ? item.darkSrc : item.src;

        mediaView.hidden = false;
        if (demoView) demoView.hidden = true;

        const apply = () => {
            imgEl.src = nextSrc;
            imgEl.alt = item.alt;
            if (captionEl) captionEl.textContent = item.caption;
            syncExpandMeta(nextSrc, item.alt, item.caption, `BIZMIND — ${key.charAt(0).toUpperCase() + key.slice(1)}`);
            imgEl.classList.remove('is-switching');
        };

        if (animate && !reducedMotion.matches && imgEl.getAttribute('src') !== nextSrc) {
            imgEl.classList.add('is-switching');
            window.setTimeout(apply, 110);
        } else {
            apply();
        }
    }

    tabBtns.forEach((btn) => {
        btn.addEventListener('click', () => renderTab(btn.dataset.showcaseTab, true));
    });

    const themeObs = new MutationObserver(() => {
        if (currentKey === 'office') renderTab('office', false);
    });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    renderTab('office', false);
}

function initBizmindPipeline() {
    const stageButtons = Array.from(document.querySelectorAll('[data-pipeline-stage]'));
    const detailTitle = document.getElementById('pipeline-detail-title');
    const detailSummary = document.getElementById('pipeline-detail-summary');
    const detailActor = document.getElementById('pipeline-detail-actor');
    if (stageButtons.length === 0) return;

    function selectStage(stageNum) {
        const info = BIZMIND_STAGE_DETAILS[stageNum];
        if (!info) return;
        stageButtons.forEach((btn) => {
            btn.setAttribute('aria-pressed', String(Number(btn.dataset.pipelineStage) === stageNum));
        });
        if (detailTitle) detailTitle.textContent = info.title;
        if (detailSummary) detailSummary.textContent = info.summary;
        if (detailActor) detailActor.textContent = info.actor;
    }

    stageButtons.forEach((btn) => {
        btn.addEventListener('click', () => selectStage(Number(btn.dataset.pipelineStage)));
    });
    selectStage(1);
}

function initBizmindDemo() {
    const tabButtons = Array.from(document.querySelectorAll('[data-demo-dataset]'));
    const badgeEl = document.getElementById('demo-dataset-badge');
    const kpisEl = document.getElementById('demo-kpis');
    const barsEl = document.getElementById('demo-bars');
    const barLabelsEl = document.getElementById('demo-bar-labels');
    const insightEl = document.getElementById('demo-insight');
    const actionEl = document.getElementById('demo-action');

    if (tabButtons.length === 0 || !kpisEl || !barsEl) return;

    function renderDataset(key) {
        const data = ILLUSTRATIVE_DATASETS[key];
        if (!data) return;

        tabButtons.forEach((btn) => {
            btn.setAttribute('aria-selected', String(btn.dataset.demoDataset === key));
        });

        if (badgeEl) badgeEl.textContent = data.badge;

        kpisEl.innerHTML = data.kpis
            .map(
                (kpi) => `
                <div class="demo-kpi">
                    <div class="demo-kpi-label">${kpi.label}</div>
                    <div class="demo-kpi-value">${kpi.value}</div>
                    <div class="demo-kpi-sub">${kpi.sub}</div>
                </div>`
            )
            .join('');

        const maxVal = Math.max(...data.bars.map((b) => b.value), 1);
        barsEl.innerHTML = data.bars
            .map((b) => {
                const pct = Math.max(16, Math.round((b.value / maxVal) * 100));
                const cls = b.forecast ? 'demo-bar demo-bar--forecast' : 'demo-bar';
                return `
                    <div class="demo-bar-col">
                        <span class="demo-bar-val">${b.display}</span>
                        <div class="${cls}" style="height: ${pct}%" role="img" aria-label="${b.label}: ${b.display}"></div>
                    </div>`;
            })
            .join('');

        if (barLabelsEl) barLabelsEl.innerHTML = data.bars.map((b) => `<span>${b.label}</span>`).join('');
        if (insightEl) insightEl.textContent = data.insight;
        if (actionEl) actionEl.textContent = data.action;
    }

    tabButtons.forEach((btn) => btn.addEventListener('click', () => renderDataset(btn.dataset.demoDataset)));
    renderDataset('harvestmart');
}

function initProjectFilters() {
    const filterButtons = Array.from(document.querySelectorAll('[data-project-filter]'));
    const projectCards = Array.from(document.querySelectorAll('[data-project-categories]'));
    const countEl = document.getElementById('project-filter-count');
    const toggleAllBtn = document.getElementById('projects-toggle-all');
    if (filterButtons.length === 0 || projectCards.length === 0) return;

    let currentFilter = 'featured';

    function applyFilter(filter) {
        currentFilter = filter;
        let visible = 0;
        filterButtons.forEach((btn) => {
            btn.setAttribute('aria-pressed', String(btn.dataset.projectFilter === filter));
        });
        projectCards.forEach((card) => {
            const cats = (card.dataset.projectCategories || '').split(',').map((s) => s.trim());
            const show = filter === 'all' || cats.includes(filter);
            card.hidden = !show;
            if (show) {
                card.classList.add('is-revealed');
                visible += 1;
            }
        });
        if (countEl) {
            if (filter === 'featured') {
                countEl.textContent = `Showing ${visible} featured of ${projectCards.length} projects`;
            } else if (filter === 'all') {
                countEl.textContent = `Showing all ${visible} projects`;
            } else {
                countEl.textContent = `Showing ${visible} matching project${visible === 1 ? '' : 's'}`;
            }
        }
        if (toggleAllBtn) {
            if (filter === 'featured') {
                toggleAllBtn.hidden = false;
                toggleAllBtn.textContent = `Show All Projects (${projectCards.length})`;
                toggleAllBtn.setAttribute('aria-expanded', 'false');
            } else if (filter === 'all') {
                toggleAllBtn.hidden = false;
                toggleAllBtn.textContent = 'Show Featured Only (3)';
                toggleAllBtn.setAttribute('aria-expanded', 'true');
            } else {
                toggleAllBtn.hidden = true;
            }
        }
    }

    filterButtons.forEach((btn) => btn.addEventListener('click', () => applyFilter(btn.dataset.projectFilter)));

    if (toggleAllBtn) {
        toggleAllBtn.addEventListener('click', () => {
            applyFilter(currentFilter === 'all' ? 'featured' : 'all');
        });
    }

    applyFilter('featured');
}

function initProjectModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    const titleEl = document.getElementById('project-modal-title');
    const badgeEl = document.getElementById('project-modal-badge');
    const imgEl = document.getElementById('project-modal-img');
    const purposeEl = document.getElementById('project-modal-purpose');
    const roleEl = document.getElementById('project-modal-role');
    const statusEl = document.getElementById('project-modal-status');
    const featuresEl = document.getElementById('project-modal-features');
    const stackEl = document.getElementById('project-modal-stack');
    const linksEl = document.getElementById('project-modal-links');
    const closeBtn = document.getElementById('project-modal-close');

    let lastFocus = null;

    function openProject(key, trigger) {
        const proj = PROJECT_CATALOG[key];
        if (!proj) return;
        lastFocus = trigger;
        titleEl.textContent = proj.title;
        badgeEl.textContent = proj.badge;
        imgEl.src = proj.image;
        imgEl.alt = proj.alt;
        purposeEl.textContent = proj.purpose;
        roleEl.textContent = proj.role;
        statusEl.textContent = proj.status;
        featuresEl.innerHTML = proj.features.map((f) => `<li>${f}</li>`).join('');
        stackEl.innerHTML = proj.stack.map((t) => `<span class="mono-tag">${t}</span>`).join('');
        linksEl.innerHTML = proj.links
            .map((lnk) => {
                const cls = lnk.primary ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
                const extra = lnk.external ? ' target="_blank" rel="noopener noreferrer"' : '';
                return `<a href="${lnk.href}" class="${cls}"${extra}>${lnk.label}${lnk.external ? ' &nearr;' : ''}</a>`;
            })
            .join('');

        modal.hidden = false;
        closeBtn.focus();
    }

    function closeModal() {
        modal.hidden = true;
        if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    document.querySelectorAll('[data-project-key]').forEach((btn) => {
        btn.addEventListener('click', () => openProject(btn.dataset.projectKey, btn));
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
}

function initPreviewModal() {
    const modal = document.getElementById('preview-modal');
    if (!modal) return;
    const modalTitle = document.getElementById('preview-modal-title');
    const modalImg = document.getElementById('preview-modal-img');
    const modalCaption = document.getElementById('preview-modal-caption');
    const closeBtn = document.getElementById('preview-modal-close');

    let lastFocused = null;

    function openModal(trigger) {
        lastFocused = trigger;
        modalTitle.textContent = trigger.dataset.previewTitle || 'Screenshot Preview';
        modalImg.src = trigger.dataset.previewSrc || '';
        modalImg.alt = trigger.dataset.previewAlt || modalTitle.textContent;
        if (modalCaption) modalCaption.textContent = trigger.dataset.previewCaption || '';
        modal.hidden = false;
        closeBtn.focus();
    }

    function closeModal() {
        modal.hidden = true;
        if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }

    document.querySelectorAll('[data-preview-src]').forEach((trigger) => {
        trigger.addEventListener('click', () => openModal(trigger));
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
}

function initAboutToggle() {
    const btn = document.getElementById('about-more-toggle');
    const panel = document.getElementById('about-more-panel');
    if (!btn || !panel) return;

    btn.addEventListener('click', () => {
        const expanding = panel.hidden;
        panel.hidden = !expanding;
        btn.setAttribute('aria-expanded', String(expanding));
        btn.textContent = expanding ? 'Hide Details' : 'More About Me';
    });
}

export function validateContactFields({ name, email, inquiryType, message }) {
    const errors = {};
    if (!name || name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = 'Please enter a valid email address.';
    if (!inquiryType || inquiryType.trim() === '') errors.inquiryType = 'Please choose an inquiry type.';
    if (!message || message.trim().length < 10) errors.message = 'Please enter a short message (at least 10 characters).';
    return errors;
}

export function buildMailtoHref({ name, email, inquiryType, message }) {
    const subject = encodeURIComponent(`[Portfolio · ${inquiryType}] from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nType: ${inquiryType}\n\n${message}`);
    return `mailto:ivanleedorillo@gmail.com?subject=${subject}&body=${body}`;
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const submitBtn = document.getElementById('contact-submit');
    const statusBox = document.getElementById('contact-status');
    const fields = {
        name: document.getElementById('contact-name'),
        email: document.getElementById('contact-email'),
        inquiryType: document.getElementById('contact-type'),
        message: document.getElementById('contact-message'),
        honey: document.getElementById('contact-honey')
    };
    const errorEls = {
        name: document.getElementById('error-name'),
        email: document.getElementById('error-email'),
        inquiryType: document.getElementById('error-type'),
        message: document.getElementById('error-message')
    };

    function clearErrors() {
        Object.keys(errorEls).forEach((k) => {
            if (errorEls[k]) errorEls[k].textContent = '';
            if (fields[k]) fields[k].setAttribute('aria-invalid', 'false');
        });
    }

    function showStatus(kind, message, mailtoUrl = null) {
        if (!statusBox) return;
        statusBox.hidden = false;
        statusBox.className = `form-status form-status--${kind}`;
        statusBox.innerHTML = '';
        const p = document.createElement('p');
        p.textContent = message;
        statusBox.appendChild(p);
        if (mailtoUrl) {
            const actions = document.createElement('div');
            actions.className = 'form-status-actions';
            const link = document.createElement('a');
            link.href = mailtoUrl;
            link.className = 'btn btn-secondary btn-sm';
            link.textContent = 'Open Email App Instead';
            actions.appendChild(link);
            statusBox.appendChild(actions);
        }
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        clearErrors();
        if (fields.honey && fields.honey.value.trim() !== '') return;

        const values = {
            name: fields.name ? fields.name.value.trim() : '',
            email: fields.email ? fields.email.value.trim() : '',
            inquiryType: fields.inquiryType ? fields.inquiryType.value.trim() : '',
            message: fields.message ? fields.message.value.trim() : ''
        };
        const errors = validateContactFields(values);
        const keys = Object.keys(errors);
        if (keys.length > 0) {
            keys.forEach((k) => {
                if (errorEls[k]) errorEls[k].textContent = errors[k];
                if (fields[k]) fields[k].setAttribute('aria-invalid', 'true');
            });
            if (fields[keys[0]]) fields[keys[0]].focus();
            showStatus('error', 'Please review the highlighted fields.');
            return;
        }

        const mailtoFallback = buildMailtoHref(values);
        if (window.location.protocol === 'file:') {
            showStatus('error', 'Direct submission requires the live HTTPS site. Send via your email app below.', mailtoFallback);
            return;
        }

        const original = submitBtn ? submitBtn.textContent : 'Send Message';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
        }
        if (statusBox) statusBox.hidden = true;

        try {
            const res = await fetch('https://formsubmit.co/ajax/ivanleedorillo@gmail.com', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    name: values.name,
                    email: values.email,
                    inquiry_type: values.inquiryType,
                    message: values.message,
                    _subject: `Portfolio Inquiry (${values.inquiryType}) from ${values.name}`
                })
            });
            const data = await res.json().catch(() => ({}));
            if (res.ok && (data.success === true || data.success === 'true')) {
                form.reset();
                showStatus('success', 'Message delivered to Ivan’s inbox. Thanks for reaching out!');
            } else {
                showStatus('error', 'Delivery could not be confirmed right now. Use the button below to email Ivan directly.', mailtoFallback);
            }
        } catch {
            showStatus('error', 'Could not reach the form service. Use the button below to open your pre-filled email.', mailtoFallback);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = original;
            }
        }
    });
}

if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        initThemeToggle();
        initMobileNav();
        initHeroWorkspace();
        initBizmindVisuals();
        initBizmindShowcaseTabs();
        initBizmindPipeline();
        initBizmindDemo();
        initProjectFilters();
        initProjectModal();
        initPreviewModal();
        initAboutToggle();
        initContactForm();
        initScrollAnimations();
    });
}
