/**
 * Dorillo Portfolio V2.0 — Core Interactions
 * Theme toggle, accessible nav, BIZMIND 4-stage pipeline,
 * illustrative synthetic dataset demo, project filters, screenshot lightbox,
 * and honest Reception Desk contact form (FormSubmit AJAX + mailto fallback).
 */

import { initPixelOffice } from './pixel-office.js';
import { initBizmindVisuals } from './bizmind-visuals.js';

export const BIZMIND_STAGE_DETAILS = {
    1: {
        title: 'Stage 1 — Upload Sales CSV',
        summary: 'A business owner drops a POS, accounting, or e-commerce CSV export into BIZMIND. Smart Auto Import inspects encoding, delimiters, column headers (including English and Filipino aliases), and duplicate files before committing any rows.',
        actor: 'Handled deterministically by Mira (Data Engineer · 0 AI calls for ledger calculations).'
    },
    2: {
        title: 'Stage 2 — Analyze & Check Coverage',
        summary: 'BIZMIND computes revenue bridges, discounts, signed credit notes, gross margin (only when costs exist), multi-year unit-cost changes, and rolling-origin forecasts using exact decimal arithmetic (brick/math)—never invented by an LLM.',
        actor: 'Verified coverage distinguishes recorded days from confirmed complete periods.'
    },
    3: {
        title: 'Stage 3 — Multi-Agent Review',
        summary: 'Jon (Sales & Financial) and Lina (Marketing & Growth) interpret only verified aggregate evidence IDs in parallel. Amara (Chief Analyst) then reviews both drafts in the Conference Room, flagging unsupported claims and requesting up to two revision rounds.',
        actor: 'Raw CSV rows and raw customer IDs never leave the application to external AI providers.'
    },
    4: {
        title: 'Stage 4 — Understand & Plan',
        summary: 'Dev (Executive Strategist) synthesizes approved findings into an Executive Overview, 20-section Comprehensive Report, and 30-60-90 Day Action Plan—checked by 21 automated consistency validations before publication for owner review.',
        actor: 'Decision-support output only: business owners always review and decide final actions.'
    }
};

/**
 * Precomputed illustrative demonstration datasets grounded in BIZMIND's
 * documented synthetic validation scenarios (clearly labeled illustrative,
 * never presented as real client outcomes or live backend calls).
 */
export const ILLUSTRATIVE_DATASETS = {
    harvestmart: {
        name: 'HarvestMart Retail (Synthetic Fixture)',
        badge: 'Illustrative Precomputed Sample · 12-Month Retail Fixture',
        kpis: [
            { label: 'Net Revenue', value: 'PHP 713,602', sub: '876 recorded receipts' },
            { label: 'Gross Profit', value: 'PHP 150,885', sub: '21.14% gross margin' },
            { label: 'Avg. Receipt', value: 'PHP 814.61', sub: 'After line discounts' },
            { label: 'Data Coverage', value: '365 / 365 d', sub: 'Confirmed complete' }
        ],
        bars: [
            { label: 'Q1', value: 198, display: '198k', forecast: false },
            { label: 'Q2', value: 196, display: '196k', forecast: false },
            { label: 'Q3', value: 184, display: '184k', forecast: false },
            { label: 'Q4', value: 136, display: '136k', forecast: false },
            { label: 'Next 4w*', value: 154, display: '38.5k/4w', forecast: true }
        ],
        insight: 'Comparable 90-day revenue slowed by 35.92% alongside lower average receipt value (PHP 906.65 down to PHP 583.66). Because prior-year data is absent, BIZMIND withholds year-over-year YTD growth as "Not comparable" instead of guessing.',
        action: 'Review top-selling staple categories and recent discount rules first, then track weekly basket size over the next 30 days. Remember: operating overhead is outside sales CSVs, so gross profit does not equal net profit.',
        check: 'Sample matches documented synthetic HarvestMart Demo validation figures · Illustrative preview only'
    },
    copperline: {
        name: 'Copperline Coffee (Synthetic 5-Year)',
        badge: 'Illustrative Precomputed Sample · Multi-Channel Monthly Summary',
        kpis: [
            { label: '5-Yr Net Sales', value: 'USD 7.04M', sub: '60 months · 3 channels' },
            { label: 'Gross Margin', value: '54.53%', sub: 'USD 3.84M gross profit' },
            { label: 'Contribution', value: 'USD 2.84M', sub: 'After ship & marketing' },
            { label: 'Best Model', value: '7.05% WAPE', sub: 'Linear trend (33 cutoffs)' }
        ],
        bars: [
            { label: '2022', value: 1120, display: '1.12M', forecast: false },
            { label: '2023', value: 1290, display: '1.29M', forecast: false },
            { label: '2024', value: 1410, display: '1.41M', forecast: false },
            { label: '2025', value: 1442, display: '1.44M', forecast: false },
            { label: '2026*', value: 1773, display: '1.77M*', forecast: true }
        ],
        insight: 'E-commerce revenue grew from USD 380k (2024) to USD 474k (2025), yet channel contribution swung to a USD 18.1k loss because discounts, shipping, and marketing rose faster than sales. Open December rows are excluded from official MoM comparisons.',
        action: 'Audit e-commerce discount stacking and fulfillment costs alongside Retail Café (highest contribution margin) before expanding paid promotions. Verify external ad invoices separately before assigning root cause.',
        check: 'Grounded in BIZMIND V1.4 synthetic Copperline validation documentation · Illustrative preview only'
    },
    clifton: {
        name: 'Clifton Wholesale (Synthetic 5-Year)',
        badge: 'Illustrative Precomputed Sample · Privacy-Safe Account Analysis',
        kpis: [
            { label: '5-Yr Net Sales', value: 'GBP 1.95M', sub: '4,478 sales · 46 credits' },
            { label: 'After Shipping', value: 'GBP 629.3k', sub: 'GBP 167.9k shipping' },
            { label: 'Accounts Seen', value: '393 IDs', sub: 'Pseudonymous hashes' },
            { label: '2025 Change', value: '-GBP 114k', sub: '1 key account drop' }
        ],
        bars: [
            { label: '2021', value: 225, display: '225k', forecast: false },
            { label: '2022', value: 392, display: '392k', forecast: false },
            { label: '2023', value: 529, display: '529k', forecast: false },
            { label: '2024', value: 461, display: '461k', forecast: false },
            { label: '2025', value: 347, display: '347k', forecast: false }
        ],
        insight: 'Overall 2025 sales dropped GBP 114.0k, even though all other accounts grew GBP +57.6k combined. Pseudonymous account tracking isolated a single concentrated account (45.8% of 2024 sales) that fell GBP 171.6k with last activity in March 2025.',
        action: 'Use the owner-only private lookup to verify that account’s order status directly and review London & South East shipping expenses (GBP 101.1k over 5 years) while diversifying wholesale buyer concentration.',
        check: 'Grounded in BIZMIND V1.5 synthetic Clifton validation documentation · Raw IDs stay private'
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
        } catch {
            // Ignore storage errors in restricted browsing modes
        }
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

    nav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('is-open')) {
            closeNav();
            toggle.focus();
        }
    });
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
            const isActive = Number(btn.dataset.pipelineStage) === stageNum;
            btn.setAttribute('aria-pressed', String(isActive));
        });
        if (detailTitle) detailTitle.textContent = info.title;
        if (detailSummary) detailSummary.textContent = info.summary;
        if (detailActor) detailActor.textContent = info.actor;
    }

    stageButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            selectStage(Number(btn.dataset.pipelineStage));
        });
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
    const checkEl = document.getElementById('demo-check');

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
                const pct = Math.max(14, Math.round((b.value / maxVal) * 100));
                const cls = b.forecast ? 'demo-bar demo-bar--forecast' : 'demo-bar';
                return `
                    <div class="demo-bar-col">
                        <span class="demo-bar-val">${b.display}</span>
                        <div class="${cls}" style="height: ${pct}%" role="img" aria-label="${b.label}: ${b.display}${b.forecast ? ' (illustrative projection or partial period)' : ''}"></div>
                    </div>`;
            })
            .join('');

        if (barLabelsEl) {
            barLabelsEl.innerHTML = data.bars.map((b) => `<span>${b.label}</span>`).join('');
        }
        if (insightEl) insightEl.textContent = data.insight;
        if (actionEl) actionEl.textContent = data.action;
        if (checkEl) checkEl.textContent = data.check;
    }

    tabButtons.forEach((btn) => {
        btn.addEventListener('click', () => renderDataset(btn.dataset.demoDataset));
    });

    renderDataset('harvestmart');
}

function initProjectFilters() {
    const filterButtons = Array.from(document.querySelectorAll('[data-project-filter]'));
    const projectCards = Array.from(document.querySelectorAll('[data-project-categories]'));
    const countEl = document.getElementById('project-filter-count');
    const contributionsWrap = document.getElementById('contributions');

    if (filterButtons.length === 0 || projectCards.length === 0) return;

    function applyFilter(filter) {
        let visibleBuilt = 0;
        let visibleContrib = 0;

        filterButtons.forEach((btn) => {
            btn.setAttribute('aria-pressed', String(btn.dataset.projectFilter === filter));
        });

        projectCards.forEach((card) => {
            const cats = (card.dataset.projectCategories || '').split(',').map((s) => s.trim());
            const isContrib = card.dataset.projectOrigin === 'contribution';
            const show = filter === 'all' || cats.includes(filter);
            card.hidden = !show;
            if (show) {
                if (isContrib) visibleContrib += 1;
                else visibleBuilt += 1;
            }
        });

        if (contributionsWrap) {
            contributionsWrap.hidden = visibleContrib === 0;
        }

        if (countEl) {
            const total = visibleBuilt + visibleContrib;
            if (filter === 'contributions') {
                countEl.textContent = `Showing ${visibleContrib} collaborative contribution${visibleContrib === 1 ? '' : 's'}.`;
            } else if (filter === 'all') {
                countEl.textContent = `Showing all ${total} projects (${visibleBuilt} built by Ivan, ${visibleContrib} team contributions).`;
            } else {
                countEl.textContent = `Showing ${total} matching project${total === 1 ? '' : 's'}.`;
            }
        }
    }

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => applyFilter(btn.dataset.projectFilter));
    });

    applyFilter('all');
}

function initPreviewModal() {
    const modal = document.getElementById('preview-modal');
    const modalTitle = document.getElementById('preview-modal-title');
    const modalImg = document.getElementById('preview-modal-img');
    const modalCaption = document.getElementById('preview-modal-caption');
    const closeBtn = document.getElementById('preview-modal-close');

    if (!modal || !modalTitle || !modalImg || !closeBtn) return;

    let lastFocused = null;

    function openModal(trigger) {
        lastFocused = trigger;
        modalTitle.textContent = trigger.dataset.previewTitle || 'Project Preview';
        modalImg.src = trigger.dataset.previewSrc || '';
        modalImg.alt = trigger.dataset.previewAlt || trigger.dataset.previewTitle || 'Preview image';
        if (modalCaption) {
            modalCaption.textContent = trigger.dataset.previewCaption || '';
        }
        modal.hidden = false;
        closeBtn.focus();
    }

    function closeModal() {
        modal.hidden = true;
        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }
    }

    document.querySelectorAll('[data-preview-src]').forEach((trigger) => {
        trigger.addEventListener('click', () => openModal(trigger));
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) closeModal();
    });
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !modal.hidden) {
            closeModal();
        }
    });
}

export function validateContactFields({ name, email, inquiryType, message }) {
    const errors = {};
    if (!name || name.trim().length < 2) {
        errors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email || !emailPattern.test(email.trim())) {
        errors.email = 'Please enter a valid email address so Ivan can reply.';
    }
    if (!inquiryType || inquiryType.trim() === '') {
        errors.inquiryType = 'Please choose what your message is about.';
    }
    if (!message || message.trim().length < 10) {
        errors.message = 'Please share a brief note (at least 10 characters).';
    }
    return errors;
}

export function buildMailtoHref({ name, email, inquiryType, message }) {
    const subject = encodeURIComponent(`[Portfolio Inquiry · ${inquiryType}] from ${name}`);
    const body = encodeURIComponent(
        `Name: ${name}\nReply Email: ${email}\nInquiry Type: ${inquiryType}\n\nMessage:\n${message}`
    );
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
        Object.keys(errorEls).forEach((key) => {
            if (errorEls[key]) errorEls[key].textContent = '';
            if (fields[key]) fields[key].setAttribute('aria-invalid', 'false');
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
            link.textContent = 'Open Pre-Filled Email App Instead';
            actions.appendChild(link);
            statusBox.appendChild(actions);
        }
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        clearErrors();

        // Spam honeypot check: silently stop automated bots without pretending delivery
        if (fields.honey && fields.honey.value.trim() !== '') {
            return;
        }

        const values = {
            name: fields.name ? fields.name.value.trim() : '',
            email: fields.email ? fields.email.value.trim() : '',
            inquiryType: fields.inquiryType ? fields.inquiryType.value.trim() : '',
            message: fields.message ? fields.message.value.trim() : ''
        };

        const errors = validateContactFields(values);
        const errorKeys = Object.keys(errors);

        if (errorKeys.length > 0) {
            errorKeys.forEach((key) => {
                if (errorEls[key]) errorEls[key].textContent = errors[key];
                if (fields[key]) fields[key].setAttribute('aria-invalid', 'true');
            });
            if (fields[errorKeys[0]]) fields[errorKeys[0]].focus();
            showStatus('error', 'Please review the highlighted fields before sending.');
            return;
        }

        const mailtoFallback = buildMailtoHref(values);

        // FormSubmit requires an HTTP/HTTPS origin; do not pretend local file:// submits succeeded
        if (window.location.protocol === 'file:') {
            showStatus(
                'error',
                'Direct form delivery requires the live HTTPS website. You can send your filled message immediately using your email app below.',
                mailtoFallback
            );
            return;
        }

        const originalLabel = submitBtn ? submitBtn.textContent : 'Send Message';
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Delivering note...';
        }
        if (statusBox) statusBox.hidden = true;

        try {
            const response = await fetch('https://formsubmit.co/ajax/ivanleedorillo@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json'
                },
                body: JSON.stringify({
                    name: values.name,
                    email: values.email,
                    inquiry_type: values.inquiryType,
                    message: values.message,
                    _subject: `Digital Office Inquiry (${values.inquiryType}) from ${values.name}`,
                    _template: 'table'
                })
            });

            const payload = await response.json().catch(() => ({}));
            const confirmed = response.ok && (payload.success === true || payload.success === 'true');

            if (confirmed) {
                form.reset();
                showStatus(
                    'success',
                    'Confirmed — your note was delivered to Ivan’s inbox. Thank you for reaching out!'
                );
            } else {
                showStatus(
                    'error',
                    'The form service did not confirm delivery right now (it may be temporarily unavailable or awaiting activation). Nothing was lost — use the button below to email Ivan directly with your message pre-filled.',
                    mailtoFallback
                );
            }
        } catch {
            showStatus(
                'error',
                'Could not reach the form delivery service from this connection. Use the button below to send your pre-filled message via your email app, or write to ivanleedorillo@gmail.com.',
                mailtoFallback
            );
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = originalLabel;
            }
        }
    });
}

// Guard DOM boot so pure helper functions can also be unit-tested in Node
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        initThemeToggle();
        initMobileNav();
        initPixelOffice();
        initBizmindVisuals();
        initBizmindPipeline();
        initBizmindDemo();
        initProjectFilters();
        initPreviewModal();
        initContactForm();
    });
}
