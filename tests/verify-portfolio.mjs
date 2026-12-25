import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
    BIZMIND_STAGE_DETAILS,
    ILLUSTRATIVE_DATASETS,
    validateContactFields,
    buildMailtoHref
} from '../assets/js/main.js';
import { OFFICE_STATIONS } from '../assets/js/pixel-office.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const HTML_PAGES = ['index.html', 'bizmind.html'];

function readFile(rel) {
    return fs.readFileSync(path.join(ROOT, rel), 'utf8');
}

test('required root SEO and GitHub Pages files exist', () => {
    for (const file of ['index.html', 'bizmind.html', 'favicon.svg', 'robots.txt', 'sitemap.xml', '.nojekyll']) {
        assert.ok(fs.existsSync(path.join(ROOT, file)), `Missing required file: ${file}`);
    }
});

test('all local href and src asset references resolve on disk with forward slashes', () => {
    const attrRegex = /(?:src|href|data-preview-src)="([^"]+)"/g;
    for (const page of HTML_PAGES) {
        const html = readFile(page);
        let match;
        while ((match = attrRegex.exec(html)) !== null) {
            const raw = match[1];
            assert.ok(!raw.includes('\\'), `Backslash found in ${page}: ${raw}`);
            if (
                raw.startsWith('http://') ||
                raw.startsWith('https://') ||
                raw.startsWith('mailto:') ||
                raw.startsWith('tel:') ||
                raw.startsWith('#')
            ) {
                continue;
            }
            const cleanPath = raw.split('#')[0].split('?')[0];
            if (!cleanPath) continue;
            const fullPath = path.join(ROOT, cleanPath);
            assert.ok(fs.existsSync(fullPath), `Broken local reference in ${page}: ${raw}`);
        }
    }
});

test('no dead legacy ohana-biz.infinityfreeapp.com link or raw Screenshot png references remain', () => {
    for (const page of HTML_PAGES) {
        const html = readFile(page);
        assert.ok(!html.includes('ohana-biz.infinityfreeapp.com'), `Stale dead URL found in ${page}`);
        assert.ok(!html.includes('Screenshot 2026-'), `Unoptimized Screenshot filename found in ${page}`);
        assert.ok(!html.includes('21 years old'), `Outdated static age found in ${page}`);
        assert.ok(!html.includes('Licida'), `Address typo "Licida" found in ${page}`);
    }
});

test('all anchor fragments inside index.html and bizmind.html target real element IDs', () => {
    const indexHtml = readFile('index.html');
    const bizHtml = readFile('bizmind.html');

    const getIds = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    const indexIds = getIds(indexHtml);
    const bizIds = getIds(bizHtml);

    for (const [page, html, ownIds] of [
        ['index.html', indexHtml, indexIds],
        ['bizmind.html', bizHtml, bizIds]
    ]) {
        for (const match of html.matchAll(/href="([^"]*#[^"]+)"/g)) {
            const href = match[1];
            if (href.startsWith('http')) continue;
            const [filePart, hash] = href.split('#');
            const targetIds = filePart === 'index.html' ? indexIds : filePart === 'bizmind.html' ? bizIds : ownIds;
            assert.ok(targetIds.has(hash), `Missing anchor #${hash} referenced in ${page} (${href})`);
        }
    }

    // Also verify pixel-office navigation station targets exist in index.html
    for (const st of OFFICE_STATIONS) {
        if (st.target && st.target.startsWith('#')) {
            assert.ok(indexIds.has(st.target.slice(1)), `Pixel office target ${st.target} missing in index.html`);
        }
    }
});

test('semantic HTML, SEO metadata, accessibility hooks, and single H1 per page', () => {
    for (const page of HTML_PAGES) {
        const html = readFile(page);
        const h1Count = (html.match(/<h1\b/g) || []).length;
        assert.equal(h1Count, 1, `${page} must have exactly one <h1>, found ${h1Count}`);
        assert.ok(html.includes('<main id="main-content">'), `${page} missing <main id="main-content">`);
        assert.ok(html.includes('class="skip-link"'), `${page} missing skip-to-content link`);
        assert.ok(html.includes('rel="canonical"'), `${page} missing canonical URL`);
        assert.ok(html.includes('property="og:image"'), `${page} missing Open Graph image`);
        assert.ok(html.includes('id="theme-toggle"'), `${page} missing theme toggle`);
    }
});

test('all images include alt attributes and explicit dimensions', () => {
    for (const page of HTML_PAGES) {
        const html = readFile(page);
        for (const match of html.matchAll(/<img\b[^>]*>/g)) {
            const tag = match[0];
            if (tag.includes('id="preview-modal-img"')) continue;
            assert.ok(/\balt="/.test(tag), `Image missing alt attribute in ${page}: ${tag}`);
            assert.ok(/\bwidth="/.test(tag) && /\bheight="/.test(tag), `Image missing width/height in ${page}: ${tag}`);
        }
    }
});

test('BIZMIND stages, 5 agents, and illustrative datasets are complete and non-empty', () => {
    assert.deepEqual(Object.keys(BIZMIND_STAGE_DETAILS), ['1', '2', '3', '4']);
    for (const key of ['harvestmart', 'copperline', 'clifton']) {
        const ds = ILLUSTRATIVE_DATASETS[key];
        assert.ok(ds, `Missing dataset ${key}`);
        assert.equal(ds.kpis.length, 4, `${key} must provide 4 KPIs`);
        assert.ok(ds.bars.length >= 4, `${key} must provide chart bars`);
        assert.ok(ds.badge.toLowerCase().includes('illustrative'), `${key} must clearly label itself illustrative`);
    }

    const bizHtml = readFile('bizmind.html');
    for (const agent of ['Mira', 'Jon', 'Lina', 'Amara', 'Dev']) {
        assert.ok(bizHtml.includes(agent), `Agent ${agent} missing from bizmind.html`);
    }
});

test('contact form validation rejects incomplete inputs and accepts valid inquiry', () => {
    const emptyErrors = validateContactFields({ name: '', email: 'bad', inquiryType: '', message: 'hi' });
    assert.ok(emptyErrors.name);
    assert.ok(emptyErrors.email);
    assert.ok(emptyErrors.inquiryType);
    assert.ok(emptyErrors.message);

    const okErrors = validateContactFields({
        name: 'Maria Santos',
        email: 'maria@example.com',
        inquiryType: 'Website or Web Application',
        message: 'We need a simple order tracker for our bakery.'
    });
    assert.deepEqual(okErrors, {});

    const mailto = buildMailtoHref({
        name: 'Maria Santos',
        email: 'maria@example.com',
        inquiryType: 'Website or Web Application',
        message: 'Hello Ivan!'
    });
    assert.ok(mailto.startsWith('mailto:ivanleedorillo@gmail.com?subject='));
    assert.ok(mailto.includes('Maria%20Santos'));
});

test('all built and contributed projects remain preserved with separate contributions section', () => {
    const html = readFile('index.html');
    for (const project of [
        'BIZMIND',
        'ResearchVault',
        'HorizonDownload',
        'HorizonBias',
        'SecretWall',
        'Craigslist Redesign',
        'PHP Learning Journey',
        'Corner Cravings',
        'Ohana Biz'
    ]) {
        assert.ok(html.includes(`<h3>${project}</h3>`), `Missing project card: ${project}`);
    }
    assert.ok(html.includes('id="contributions"'), 'Missing separate Contributions section');
});
