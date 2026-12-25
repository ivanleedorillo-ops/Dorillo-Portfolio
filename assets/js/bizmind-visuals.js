/**
 * Authentic BIZMIND Pixel Visuals
 * - Renders Mira, Jon, Lina, Amara, and Dev using BIZMIND's exact 24x24 drawPortrait()
 * - Renders lightweight 4-stage pixel icons for Upload -> Analyze -> Review -> Plan
 */

import { drawPortrait } from './bizmind-characters.js';

const AGENT_ROLE_MAP = {
    mira: 'A01',
    jon: 'A02',
    lina: 'A03',
    amara: 'A04',
    dev: 'A05'
};

function px(ctx, x, y, w, h, c) {
    ctx.fillStyle = c;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

export function initBizmindVisuals() {
    const stageCanvases = Array.from(document.querySelectorAll('[data-bizmind-stage-canvas]'));
    const agentCanvases = Array.from(document.querySelectorAll('[data-agent-avatar]'));
    if (stageCanvases.length === 0 && agentCanvases.length === 0) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let tick = 0;

    function drawStage(canvas, stageNum, step) {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const W = 42;
        const H = 27;
        if (canvas.width !== W) canvas.width = W;
        if (canvas.height !== H) canvas.height = H;
        ctx.imageSmoothingEnabled = false;

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const bg = isDark ? '#252824' : '#F4F1EA';
        const ink = isDark ? '#141714' : '#26312A';
        const paper = '#FFFDF8';
        const wood = '#A5845D';
        const sage = '#45654E';
        const mint = '#8EB389';
        const amber = '#CFA972';

        px(ctx, 0, 0, W, H, bg);

        if (stageNum === 1) {
            const slide = reducedMotion.matches ? 2 : (step % 4);
            px(ctx, 22, 16, 15, 7, ink);
            px(ctx, 23, 17, 13, 5, wood);
            px(ctx, 25, 18, 9, 2, bg);
            const fx = 5 + slide * 3;
            px(ctx, fx, 6, 11, 13, ink);
            px(ctx, fx + 1, 7, 9, 11, paper);
            px(ctx, fx + 3, 9, 5, 2, sage);
            px(ctx, fx + 3, 12, 5, 1, '#9BA9A0');
            px(ctx, fx + 3, 14, 4, 1, '#9BA9A0');
        } else if (stageNum === 2) {
            const grow = reducedMotion.matches ? 2 : (step % 3);
            px(ctx, 5, 4, 32, 19, ink);
            px(ctx, 6, 5, 30, 17, '#1B3A32');
            [4 + grow, 7 + (grow % 2), 10 + grow, 8 + (grow > 0 ? 2 : 0)].forEach((h, i) => {
                px(ctx, 9 + i * 6, 20 - h, 4, h, i === 2 ? amber : mint);
            });
        } else if (stageNum === 3) {
            const active = reducedMotion.matches ? 3 : (step % 5);
            px(ctx, 11, 9, 20, 10, ink);
            px(ctx, 12, 10, 18, 8, wood);
            px(ctx, 16, 12, 10, 4, paper);
            [
                { x: 6, y: 12, c: '#2f4c73' },
                { x: 14, y: 4, c: '#556252' },
                { x: 24, y: 4, c: '#6e4d69' },
                { x: 14, y: 20, c: '#745d4a' },
                { x: 24, y: 20, c: '#d2ad56' }
            ].forEach((a, idx) => {
                const lift = idx === active ? -1 : 0;
                px(ctx, a.x, a.y + lift, 5, 5, ink);
                px(ctx, a.x + 1, a.y + 1 + lift, 3, 3, a.c);
            });
        } else if (stageNum === 4) {
            const out = reducedMotion.matches ? 2 : (step % 3);
            px(ctx, 7, 11, 20, 11, ink);
            px(ctx, 8, 12, 18, 9, '#5B799C');
            px(ctx, 10, 14, 14, 2, '#26312A');
            px(ctx, 11, 4 - out, 12, 9 + out, ink);
            px(ctx, 12, 5 - out, 10, 8 + out, paper);
            px(ctx, 14, 7 - out, 6, 1, sage);
            px(ctx, 29, 7, 9, 9, ink);
            px(ctx, 30, 8, 7, 7, sage);
            px(ctx, 31, 11, 2, 2, paper);
            px(ctx, 33, 12, 1, 1, paper);
            px(ctx, 34, 10, 2, 2, paper);
        }
    }

    function renderAll() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        for (const c of stageCanvases) {
            drawStage(c, Number(c.dataset.bizmindStageCanvas), tick);
        }
        for (const c of agentCanvases) {
            const role = AGENT_ROLE_MAP[c.dataset.agentAvatar];
            if (!role) continue;
            if (c.width !== 48) c.width = 48;
            if (c.height !== 48) c.height = 48;
            const ctx = c.getContext('2d');
            if (!ctx) continue;
            ctx.imageSmoothingEnabled = false;
            const blink = !reducedMotion.matches && ((tick + role.charCodeAt(2)) % 11 === 0);
            drawPortrait(ctx, role, { scale: 2, dark: isDark, blink });
        }
    }

    renderAll();

    const timer = window.setInterval(() => {
        if (!reducedMotion.matches) {
            tick += 1;
            renderAll();
        }
    }, 650);

    const obs = new MutationObserver(() => renderAll());
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.addEventListener('beforeunload', () => window.clearInterval(timer));
}
