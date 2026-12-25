/**
 * Cohesive Pixel-Art Mini Illustrations for BIZMIND
 * - 4-Stage Pipeline Canvases (Upload -> Analyze -> Review -> Understand & Plan)
 * - 5-Agent Workforce Portraits (Mira, Jon, Lina, Amara, Dev)
 * All rendered cleanly on integer pixel grids honoring prefers-reduced-motion.
 */

function r(ctx, x, y, w, h, c) {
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
        const bg = isDark ? '#1B212C' : '#F8F4EA';
        const ink = isDark ? '#111622' : '#253247';
        const paper = '#FFFDF7';
        const wood = '#B98B62';
        const sage = '#598268';
        const mint = '#87C89E';
        const blue = '#6578C8';
        const amber = '#E6B56A';

        r(ctx, 0, 0, W, H, bg);

        if (stageNum === 1) {
            // Stage 1: Upload — CSV sheet sliding into inbox tray
            const slide = reducedMotion.matches ? 2 : (step % 4);
            // Tray
            r(ctx, 22, 16, 15, 7, ink);
            r(ctx, 23, 17, 13, 5, wood);
            r(ctx, 25, 18, 9, 2, bg);
            // Moving CSV file
            const fx = 5 + slide * 3;
            r(ctx, fx, 6, 11, 13, ink);
            r(ctx, fx + 1, 7, 9, 11, paper);
            r(ctx, fx + 3, 9, 5, 2, sage);
            r(ctx, fx + 3, 12, 5, 1, '#9BA9BC');
            r(ctx, fx + 3, 14, 4, 1, '#9BA9BC');
            // Tiny arrow
            r(ctx, 18, 12, 3, 1, blue);
            r(ctx, 20, 11, 1, 3, blue);
        } else if (stageNum === 2) {
            // Stage 2: Analyze — Growing pixel bar chart + data quality check
            const grow = reducedMotion.matches ? 2 : (step % 3);
            r(ctx, 5, 4, 32, 19, ink);
            r(ctx, 6, 5, 30, 17, '#15382C');
            const heights = [4 + grow, 7 + (grow % 2), 10 + grow, 8 + (grow > 0 ? 2 : 0)];
            heights.forEach((h, i) => {
                r(ctx, 9 + i * 6, 20 - h, 4, h, i === 2 ? amber : mint);
            });
            // Tiny verified dot
            r(ctx, 31, 7, 3, 3, '#A6EECA');
        } else if (stageNum === 3) {
            // Stage 3: Review — Conference table with 5 agent colored dots
            const active = reducedMotion.matches ? 3 : (step % 5);
            // Conference table
            r(ctx, 11, 9, 20, 10, ink);
            r(ctx, 12, 10, 18, 8, wood);
            r(ctx, 16, 12, 10, 4, paper);
            const agents = [
                { x: 6, y: 12, c: '#5b82a8' },
                { x: 14, y: 4, c: '#598268' },
                { x: 24, y: 4, c: '#8a6b8c' },
                { x: 14, y: 20, c: '#b07b57' },
                { x: 24, y: 20, c: '#c29b50' }
            ];
            agents.forEach((a, idx) => {
                const lift = idx === active ? -1 : 0;
                r(ctx, a.x, a.y + lift, 5, 5, ink);
                r(ctx, a.x + 1, a.y + 1 + lift, 3, 3, a.c);
            });
        } else if (stageNum === 4) {
            // Stage 4: Understand & Plan — Tiny printer outputting report + green check
            const out = reducedMotion.matches ? 2 : (step % 3);
            // Printer body
            r(ctx, 7, 11, 20, 11, ink);
            r(ctx, 8, 12, 18, 9, '#637D9C');
            r(ctx, 10, 14, 14, 2, '#253247');
            // Emerging report page
            r(ctx, 11, 4 - out, 12, 9 + out, ink);
            r(ctx, 12, 5 - out, 10, 8 + out, paper);
            r(ctx, 14, 7 - out, 6, 1, blue);
            r(ctx, 14, 9 - out, 5, 1, sage);
            // Green checkmark badge
            r(ctx, 29, 7, 9, 9, ink);
            r(ctx, 30, 8, 7, 7, sage);
            r(ctx, 31, 11, 2, 2, '#FFFDF7');
            r(ctx, 33, 12, 1, 1, '#FFFDF7');
            r(ctx, 34, 10, 2, 2, '#FFFDF7');
        }
    }

    const AGENT_STYLES = {
        mira: { blazer: '#5b82a8', hair: '#232836', skin: '#E5BC99', glasses: true, accent: '#A6C8E8' },
        jon: { blazer: '#598268', hair: '#3B2C22', skin: '#DDA982', glasses: false, accent: '#A6D8B4' },
        lina: { blazer: '#8a6b8c', hair: '#2D1E2E', skin: '#EBC4A4', glasses: false, accent: '#DFC2E2' },
        amara: { blazer: '#b07b57', hair: '#221A18', skin: '#B57B56', glasses: true, accent: '#F2CFA8' },
        dev: { blazer: '#c29b50', hair: '#252A34', skin: '#DFB38D', glasses: false, accent: '#F7DF9E' }
    };

    function drawAgent(canvas, key, step) {
        const ctx = canvas.getContext('2d');
        const st = AGENT_STYLES[key];
        if (!ctx || !st) return;

        const S = 22;
        if (canvas.width !== S) canvas.width = S;
        if (canvas.height !== S) canvas.height = S;
        ctx.imageSmoothingEnabled = false;

        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const bg = isDark ? '#1D2430' : '#F4EFE4';
        const ink = '#1B2434';
        const blink = !reducedMotion.matches && ((step + key.length * 3) % 11 === 0);

        // Backdrop + accent top band
        r(ctx, 0, 0, S, S, bg);
        r(ctx, 0, 0, S, 4, st.accent);

        // Shoulders & role blazer
        r(ctx, 4, 14, 14, 8, ink);
        r(ctx, 5, 15, 12, 7, st.blazer);
        r(ctx, 9, 15, 4, 4, '#FFFDF7');

        // Head
        r(ctx, 6, 5, 10, 10, ink);
        r(ctx, 7, 7, 8, 7, st.skin);

        // Hair
        r(ctx, 6, 4, 10, 4, st.hair);
        r(ctx, 5, 6, 2, 4, st.hair);
        r(ctx, 15, 6, 2, 4, st.hair);

        // Eyes / Glasses
        if (st.glasses) {
            r(ctx, 7, 9, 3, 2, ink);
            r(ctx, 12, 9, 3, 2, ink);
            r(ctx, 10, 9, 2, 1, ink);
            if (!blink) {
                r(ctx, 8, 10, 1, 1, '#FFFDF7');
                r(ctx, 13, 10, 1, 1, '#FFFDF7');
            }
        } else if (blink) {
            r(ctx, 8, 10, 2, 1, ink);
            r(ctx, 12, 10, 2, 1, ink);
        } else {
            r(ctx, 8, 9, 1, 2, ink);
            r(ctx, 13, 9, 1, 2, ink);
        }

        // Desk strip at bottom
        r(ctx, 0, 19, S, 3, '#B98B62');
        r(ctx, 0, 19, S, 1, ink);
    }

    function renderAll() {
        for (const c of stageCanvases) {
            drawStage(c, Number(c.dataset.bizmindStageCanvas), tick);
        }
        for (const c of agentCanvases) {
            drawAgent(c, c.dataset.agentAvatar, tick);
        }
    }

    renderAll();

    const interval = window.setInterval(() => {
        if (!reducedMotion.matches) {
            tick += 1;
            renderAll();
        }
    }, 650);

    const themeObserver = new MutationObserver(() => renderAll());
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    window.addEventListener('beforeunload', () => window.clearInterval(interval));
}
