import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
    BIZMIND_STAGE_DETAILS,
    BIZMIND_SHOWCASE_TABS,
    ILLUSTRATIVE_DATASETS,
    PROJECT_CATALOG,
    validateContactFields,
    buildMailtoHref
} from '../assets/js/main.js';
import { WORKSPACE_STAGES } from '../assets/js/hero-workspace.js';
import { WARDROBE } from '../assets/js/bizmind-characters.js';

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

test('old hero portrait and isometric room are completely removed and replaced with Problem-Build-Solution workspace', () => {
    const html = readFile('index.html');
    assert.ok(!html.includes('ivan-pixel-portrait'), 'Hero must not contain removed pixel portrait');
    assert.ok(!html.includes('portrait-stage'), 'Hero must not contain removed portrait stage');
    assert.ok(!html.includes('portrait.css'), 'HTML must not link removed portrait.css');
    assert.ok(!html.includes('pixel-office-canvas'), 'Hero must not contain legacy office room');
    assert.ok(!html.includes('STUDIO 01'), 'Hero must not contain Studio 01 room header');

    for (const obsolete of [
        'assets/css/portrait.css',
        'assets/js/portrait-config.js',
        'assets/js/portrait-renderer.js',
        'assets/js/portrait-controller.js',
        'assets/js/pixel-office.js'
    ]) {
        assert.ok(!fs.existsSync(path.join(ROOT, obsolete)), `Obsolete file should be removed: ${obsolete}`);
    }

    assert.ok(html.includes('id="hero-workspace"'), 'Hero must include interactive Problem-Build-Solution workspace');
    assert.deepEqual([...WORKSPACE_STAGES], ['problem', 'build', 'solution']);
    for (const stage of WORKSPACE_STAGES) {
        assert.ok(html.includes(`data-ws-stage="${stage}"`), `Missing workspace stage tab: ${stage}`);
        assert.ok(html.includes(`data-ws-panel="${stage}"`), `Missing workspace stage panel: ${stage}`);
    }
});

test('Featured Projects strictly display BIZMIND, HorizonBias, HorizonDownload and preserve ResearchVault in All Projects', () => {
    const html = readFile('index.html');
    const cardRegex = /<article class="project-card" data-project-categories="([^"]+)"[^>]*>[\s\S]*?<h3>([^<]+)<\/h3>/g;
    const cards = [];
    let m;
    while ((m = cardRegex.exec(html)) !== null) {
        cards.push({
            categories: m[1].split(',').map((s) => s.trim()),
            title: m[2].trim()
        });
    }

    assert.equal(cards.length, 7, 'Expected 7 built project cards in index.html');
    const featured = cards.filter((c) => c.categories.includes('featured')).map((c) => c.title);
    assert.deepEqual(featured, ['BIZMIND', 'HorizonBias', 'HorizonDownload']);

    const horizonMatches = cards.filter((c) => c.title === 'HorizonBias');
    assert.equal(horizonMatches.length, 1, 'HorizonBias must appear exactly once (no duplicate cards)');

    const rv = cards.find((c) => c.title === 'ResearchVault');
    assert.ok(rv, 'ResearchVault must remain in All Projects');
    assert.ok(!rv.categories.includes('featured'), 'ResearchVault must not be in Featured');
    assert.ok(PROJECT_CATALOG.horizonbias.links[0].href.includes('github.com/ivanleedorillo-ops/HorizonBias'));
    assert.ok(PROJECT_CATALOG.horizonbias.image.endsWith('horizon-bias.webp'));
});

test('How I Work timeline uses segment-based connectors (4 connectors for 5 steps) without container pseudo-rails', () => {
    const html = readFile('index.html');
    const css = readFile('assets/css/style.css');
    const steps = html.match(/class="timeline-step"/g) || [];
    const connectors = html.match(/class="timeline-connector"/g) || [];
    assert.equal(steps.length, 5, 'Timeline must have 5 steps');
    assert.equal(connectors.length, 4, 'Timeline must have 4 marker-to-marker connectors (none after step 5)');
    assert.ok(!css.includes('.timeline::before'), 'Legacy overlapping .timeline::before rail must be removed');
    assert.ok(!css.includes('.timeline::after'), 'Legacy overlapping .timeline::after rail must be removed');
});

test('all local href, src, and catalog asset references resolve cleanly with forward slashes', () => {
    const attrRegex = /(?:src|href|data-preview-src)="([^"]+)"/g;
    for (const page of HTML_PAGES) {
        const html = readFile(page);
        let match;
        while ((match = attrRegex.exec(html)) !== null) {
            const raw = match[1];
            assert.ok(!raw.includes('\\'), `Backslash found in ${page}: ${raw}`);
            if (/^(?:https?:|mailto:|tel:|#)/.test(raw)) continue;
            const clean = raw.split('#')[0].split('?')[0];
            if (!clean) continue;
            assert.ok(fs.existsSync(path.join(ROOT, clean)), `Broken local reference in ${page}: ${raw}`);
        }
    }

    for (const [key, item] of Object.entries(PROJECT_CATALOG)) {
        assert.ok(fs.existsSync(path.join(ROOT, item.image)), `Broken project image for ${key}: ${item.image}`);
    }
    for (const [key, tab] of Object.entries(BIZMIND_SHOWCASE_TABS)) {
        assert.ok(fs.existsSync(path.join(ROOT, tab.src)), `Broken showcase src for ${key}: ${tab.src}`);
        if (tab.darkSrc) {
            assert.ok(fs.existsSync(path.join(ROOT, tab.darkSrc)), `Broken showcase darkSrc for ${key}: ${tab.darkSrc}`);
        }
    }
});

test('no dead legacy links, raw Screenshot pngs, outdated age, or address typos remain', () => {
    for (const page of HTML_PAGES) {
        const html = readFile(page);
        assert.ok(!html.includes('ohana-biz.infinityfreeapp.com'), `Stale dead URL found in ${page}`);
        assert.ok(!html.includes('Screenshot 2026-'), `Unoptimized Screenshot filename found in ${page}`);
        assert.ok(!html.includes('21 years old'), `Outdated static age found in ${page}`);
        assert.ok(!html.includes('Licida'), `Address typo found in ${page}`);
    }
});

test('all internal anchors resolve to valid element IDs across both pages', () => {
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
            assert.ok(targetIds.has(hash), `Missing anchor #${hash} in ${page}`);
        }
    }
});

test('homepage stays concise, preserves About real photo, all 9 projects, SEO, and contact validation', () => {
    const html = readFile('index.html');
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
    assert.ok(mainMatch);
    const cleanText = mainMatch[1].replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const wordCount = cleanText.split(' ').length;
    assert.ok(wordCount < 850, `Homepage has ${wordCount} words (expected < 850)`);
    assert.ok(html.includes('ivan-dorillo-portrait.webp'), 'About section must preserve real photograph');

    for (const name of [
        'BIZMIND', 'HorizonBias', 'HorizonDownload', 'ResearchVault',
        'SecretWall', 'Craigslist Redesign', 'PHP Learning Journey',
        'Corner Cravings', 'Ohana Biz'
    ]) {
        assert.ok(html.includes(`<h3>${name}</h3>`), `Missing project: ${name}`);
    }

    for (const page of HTML_PAGES) {
        const pageHtml = readFile(page);
        assert.equal((pageHtml.match(/<h1\b/g) || []).length, 1);
        assert.ok(pageHtml.includes('<main id="main-content">'));
        assert.ok(pageHtml.includes('class="skip-link"'));
        assert.ok(pageHtml.includes('rel="canonical"'));
        assert.ok(pageHtml.includes('property="og:image"'));
    }

    for (const role of ['A01', 'A02', 'A03', 'A04', 'A05']) {
        assert.ok(WARDROBE[role]);
    }
    assert.deepEqual(Object.keys(BIZMIND_STAGE_DETAILS), ['1', '2', '3', '4']);
    assert.deepEqual(Object.keys(ILLUSTRATIVE_DATASETS), ['harvestmart', 'copperline', 'clifton']);

    const errs = validateContactFields({ name: '', email: 'nope', inquiryType: '', message: 'short' });
    assert.ok(errs.name && errs.email && errs.inquiryType && errs.message);
    assert.deepEqual(
        validateContactFields({
            name: 'Maria Santos',
            email: 'maria@example.com',
            inquiryType: 'Website or Web App',
            message: 'We need a clean tracking portal for our shop.'
        }),
        {}
    );
    assert.ok(
        buildMailtoHref({
            name: 'Maria Santos',
            email: 'maria@example.com',
            inquiryType: 'Website or Web App',
            message: 'Hello Ivan!'
        }).startsWith('mailto:ivanleedorillo@gmail.com?subject=')
    );
});
