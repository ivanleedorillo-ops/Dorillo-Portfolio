/**
 * Interactive Pixel Office — The Digital Office of Ivan Lee Dorillo
 * Original lightweight integer-scaled HTML5 Canvas pixel-art scene
 * with accessible keyboard hotspots, daytime/nighttime lighting, and Easter eggs.
 */

const DEV_TIPS = [
    'Tip #1: Understand the workflow on paper before opening your editor.',
    'Tip #2: Deterministic math first — let AI explain numbers, never invent them.',
    'Tip #3: A clear problem statement saves hours of unnecessary features.',
    'Tip #4: Test edge cases early: empty states, missing columns, and slow screens.',
    'Tip #5: Imagine. Plan. Build. — then test and refine with real feedback.'
];

export const OFFICE_STATIONS = [
    {
        id: 'computer',
        label: 'Workstation Monitor',
        actionText: 'Open Featured Project: BIZMIND',
        target: '#bizmind',
        rect: { x: 96, y: 88, w: 46, h: 36 }
    },
    {
        id: 'character',
        label: 'Ivan at the Desk',
        actionText: 'Jump to About Me & Office ID',
        target: '#about',
        rect: { x: 143, y: 74, w: 30, h: 46 }
    },
    {
        id: 'bookshelf',
        label: 'Project Bookshelf',
        actionText: 'Browse Project Library',
        target: '#projects',
        rect: { x: 12, y: 26, w: 50, h: 84 }
    },
    {
        id: 'whiteboard',
        label: 'Planning Whiteboard',
        actionText: 'View How I Work (5-Step Process)',
        target: '#process',
        rect: { x: 186, y: 18, w: 78, h: 52 }
    },
    {
        id: 'mailbox',
        label: 'Office Mailbox',
        actionText: 'Go to Contact & Reception Desk',
        target: '#contact',
        rect: { x: 14, y: 132, w: 38, h: 44 }
    },
    {
        id: 'bizmind-wall',
        label: 'BIZMIND Live Board',
        actionText: 'Jump to BIZMIND Case Study Highlight',
        target: '#bizmind',
        rect: { x: 272, y: 20, w: 38, h: 38 }
    },
    {
        id: 'coffee',
        label: 'Warm Coffee Mug',
        actionText: 'Click for a fresh steam puff',
        easterEgg: 'coffee',
        rect: { x: 177, y: 103, w: 18, h: 18 }
    },
    {
        id: 'plant',
        label: 'Office Monstera',
        actionText: 'Click to give the plant a happy wiggle',
        easterEgg: 'plant',
        rect: { x: 268, y: 142, w: 38, h: 50 }
    },
    {
        id: 'sticky-note',
        label: 'Yellow Sticky Note',
        actionText: 'Click to read a short development tip',
        easterEgg: 'sticky',
        rect: { x: 160, y: 45, w: 18, h: 17 }
    },
    {
        id: 'cat',
        label: 'Pixel Office Cat',
        actionText: 'Say hi to the visiting black office cat',
        easterEgg: 'cat',
        rect: { x: 182, y: 162, w: 30, h: 24 }
    }
];

function px(ctx, x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}

function getPalette(isDark) {
    if (isDark) {
        return {
            outline: '#111622',
            wallTop: '#242C3D',
            wallTrim: '#39465E',
            wallBase: '#1C2230',
            floorA: '#352D2B',
            floorB: '#2D2624',
            floorLine: '#231D1B',
            rugOuter: '#354840',
            rugInner: '#435C52',
            rugTrim: '#7D9E86',
            woodLight: '#9E734E',
            woodMid: '#7F593A',
            woodDark: '#593C25',
            sky: '#141D35',
            skyAccent: '#1E2C4D',
            whiteboard: '#DCE3ED',
            cabinet: '#455973',
            cabinetDark: '#334358',
            monitorFrame: '#161C28',
            screenBg: '#102A24',
            screenGlow: 'rgba(116, 214, 166, 0.22)',
            lampGlow: 'rgba(255, 206, 120, 0.24)',
            pot: '#A65F40',
            potDark: '#7C432B',
            leafLight: '#7DA678',
            leafMid: '#5A8057',
            leafDark: '#3E5E3C',
            mug: '#E5DCCB',
            coffee: '#4A2C1D',
            sticky: '#E8C962',
            paper: '#EDE7DA',
            accentBlue: '#7D92E2',
            accentSage: '#83B88C',
            accentAmber: '#F2C16B',
            skin: '#DFB38F',
            skinShade: '#C69570',
            hair: '#1B1D24',
            shirt: '#3C547B',
            shirtShade: '#2B3E5C',
            glasses: '#D5DEE8'
        };
    }

    return {
        outline: '#253247',
        wallTop: '#F3ECE0',
        wallTrim: '#DFD4C2',
        wallBase: '#E5DAC8',
        floorA: '#D9B994',
        floorB: '#CFA980',
        floorLine: '#BE966C',
        rugOuter: '#7F9C7A',
        rugInner: '#95B08E',
        rugTrim: '#E9EFE4',
        woodLight: '#C99B70',
        woodMid: '#B98B62',
        woodDark: '#8C623D',
        sky: '#B7DCF0',
        skyAccent: '#D8EEF9',
        whiteboard: '#FFFDF7',
        cabinet: '#637D9C',
        cabinetDark: '#4B627E',
        monitorFrame: '#253247',
        screenBg: '#15382C',
        screenGlow: 'rgba(101, 120, 200, 0.14)',
        lampGlow: 'rgba(255, 224, 150, 0.12)',
        pot: '#C67752',
        potDark: '#9D5738',
        leafLight: '#94B68A',
        leafMid: '#6E9467',
        leafDark: '#4D7048',
        mug: '#FFFDF7',
        coffee: '#5C3824',
        sticky: '#F8DC78',
        paper: '#FFFDF7',
        accentBlue: '#6578C8',
        accentSage: '#6EB88A',
        accentAmber: '#E8AD4F',
        skin: '#E6BC98',
        skinShade: '#CE9F79',
        hair: '#22242E',
        shirt: '#4A628A',
        shirtShade: '#35496B',
        glasses: '#253247'
    };
}

export function initPixelOffice() {
    const canvas = document.getElementById('pixel-office-canvas');
    const hotspotLayer = document.getElementById('office-hotspots');
    const tooltip = document.getElementById('office-tooltip');
    const tipToast = document.getElementById('office-tip-toast');
    const tipText = document.getElementById('office-tip-text');
    const tipClose = document.getElementById('office-tip-close');
    const motionToggle = document.getElementById('office-motion-toggle');

    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 320;
    const H = 210;
    const mobileQuery = window.matchMedia('(max-width: 640px)');
    let isMobileMode = mobileQuery.matches;

    function syncCanvasResolution() {
        isMobileMode = mobileQuery.matches;
        if (isMobileMode) {
            canvas.width = 200;
            canvas.height = 132;
        } else {
            canvas.width = W;
            canvas.height = H;
        }
        ctx.imageSmoothingEnabled = false;
    }
    syncCanvasResolution();

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let motionPaused = reducedMotionQuery.matches;
    let hoveredId = null;
    let frame = 0;
    let lastTime = 0;
    let tipIndex = 0;

    // Interactive Easter egg states
    let steamBoost = 0;
    let plantWiggle = 0;
    let catPurr = 0;
    let catVisible = true;
    let catCycleTimer = 0;

    function updateMotionLabel() {
        if (!motionToggle) return;
        motionToggle.textContent = motionPaused ? 'Play Motion' : 'Pause Motion';
        motionToggle.setAttribute('aria-pressed', String(motionPaused));
    }
    updateMotionLabel();

    if (motionToggle) {
        motionToggle.addEventListener('click', () => {
            motionPaused = !motionPaused;
            updateMotionLabel();
            render(performance.now());
        });
    }

    reducedMotionQuery.addEventListener('change', (e) => {
        motionPaused = e.matches;
        updateMotionLabel();
        render(performance.now());
    });

    function showTooltip(station) {
        if (!tooltip) return;
        if (!station) {
            if (isMobileMode) {
                tooltip.innerHTML = '<strong>DIGITAL OFFICE · DESK VIEW</strong>Tap the desk for a quick dev tip, or pick a station below to jump right in.';
            } else {
                tooltip.innerHTML = '<strong>DIGITAL OFFICE · ROOM 204</strong>Click the monitor, bookshelf, whiteboard, mailbox, or Ivan to explore.';
            }
            return;
        }
        tooltip.innerHTML = `<strong>${station.label}</strong>${station.actionText}`;
    }

    function showToast(message) {
        if (!tipToast || !tipText) return;
        tipText.textContent = message;
        tipToast.hidden = false;
    }

    if (tipClose && tipToast) {
        tipClose.addEventListener('click', () => {
            tipToast.hidden = true;
        });
    }

    function triggerStation(station) {
        if (!station) return;
        if (station.easterEgg === 'coffee') {
            steamBoost = 90;
            showToast('Freshly brewed coffee! Extra pixel steam activated.');
            render(performance.now());
            return;
        }
        if (station.easterEgg === 'plant') {
            plantWiggle = 45;
            showToast('The office monstera appreciates the attention!');
            render(performance.now());
            return;
        }
        if (station.easterEgg === 'sticky') {
            const msg = DEV_TIPS[tipIndex % DEV_TIPS.length];
            tipIndex += 1;
            showToast(msg);
            return;
        }
        if (station.easterEgg === 'cat') {
            catVisible = true;
            catPurr = 70;
            showToast('Purr... The office cat approves of clean, well-tested code.');
            render(performance.now());
            return;
        }
        if (station.target) {
            const el = document.querySelector(station.target);
            if (el) {
                el.scrollIntoView({ behavior: motionPaused ? 'auto' : 'smooth', block: 'start' });
                const heading = el.querySelector('h2, h3');
                if (heading) {
                    heading.setAttribute('tabindex', '-1');
                    heading.focus({ preventScroll: true });
                }
            }
        }
    }

    // Build keyboard-accessible overlay buttons mapped accurately to logical coordinates
    if (hotspotLayer) {
        hotspotLayer.innerHTML = '';
        for (const st of OFFICE_STATIONS) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'office-hotspot';
            btn.dataset.station = st.id;
            btn.setAttribute('aria-label', `${st.label}: ${st.actionText}`);
            btn.style.left = `${(st.rect.x / W) * 100}%`;
            btn.style.top = `${(st.rect.y / H) * 100}%`;
            btn.style.width = `${(st.rect.w / W) * 100}%`;
            btn.style.height = `${(st.rect.h / H) * 100}%`;

            btn.addEventListener('mouseenter', () => {
                hoveredId = st.id;
                showTooltip(st);
                if (motionPaused) render(performance.now());
            });
            btn.addEventListener('mouseleave', () => {
                hoveredId = null;
                showTooltip(null);
                if (motionPaused) render(performance.now());
            });
            btn.addEventListener('focus', () => {
                hoveredId = st.id;
                showTooltip(st);
                if (motionPaused) render(performance.now());
            });
            btn.addEventListener('blur', () => {
                hoveredId = null;
                showTooltip(null);
                if (motionPaused) render(performance.now());
            });
            btn.addEventListener('click', () => triggerStation(st));
            hotspotLayer.appendChild(btn);
        }
    }

    function drawRoom(p, isDark, t) {
        // Back wall
        px(ctx, 0, 0, W, 92, p.wallTop);
        px(ctx, 0, 82, W, 3, p.wallTrim);
        px(ctx, 0, 85, W, 7, p.wallBase);
        px(ctx, 0, 91, W, 1, p.outline);

        // Subtle wall texture dots
        for (let wx = 10; wx < W; wx += 24) {
            px(ctx, wx, 12, 2, 1, p.wallTrim);
            px(ctx, wx + 12, 74, 2, 1, p.wallTrim);
        }

        // Oak wood plank floor
        px(ctx, 0, 92, W, H - 92, p.floorA);
        for (let y = 92; y < H; y += 12) {
            if (((y - 92) / 12) % 2 === 1) {
                px(ctx, 0, y, W, 12, p.floorB);
            }
            px(ctx, 0, y, W, 1, p.floorLine);
            const offset = (((y - 92) / 12) % 2) * 28;
            for (let x = offset; x < W; x += 56) {
                px(ctx, x, y, 1, 12, p.floorLine);
            }
        }

        // Woven rug under desk area
        px(ctx, 84, 146, 152, 48, p.outline);
        px(ctx, 85, 147, 150, 46, p.rugOuter);
        px(ctx, 89, 151, 142, 38, p.rugInner);
        px(ctx, 91, 153, 138, 1, p.rugTrim);
        px(ctx, 91, 186, 138, 1, p.rugTrim);
        for (let fy = 150; fy < 190; fy += 4) {
            px(ctx, 82, fy, 2, 2, p.rugTrim);
            px(ctx, 236, fy, 2, 2, p.rugTrim);
        }

        // Daytime sunbeam diagonal tint
        if (!isDark) {
            ctx.fillStyle = 'rgba(255, 246, 206, 0.14)';
            ctx.beginPath();
            ctx.moveTo(78, 64);
            ctx.lineTo(148, 64);
            ctx.lineTo(192, 146);
            ctx.lineTo(106, 146);
            ctx.closePath();
            ctx.fill();
        }
    }

    function drawWindow(p, isDark, t) {
        const x = 76;
        const y = 14;
        const w = 74;
        const h = 50;

        px(ctx, x, y, w, h, p.outline);
        px(ctx, x + 2, y + 2, w - 4, h - 4, p.woodMid);
        px(ctx, x + 5, y + 5, w - 10, h - 10, p.sky);

        if (isDark) {
            // Night sky band + crescent moon + twinkling stars + distant skyline
            px(ctx, x + 5, y + 32, w - 10, 13, p.skyAccent);
            // Distant buildings
            px(ctx, x + 8, y + 34, 8, 11, '#0F1526');
            px(ctx, x + 18, y + 30, 10, 15, '#11182C');
            px(ctx, x + 32, y + 35, 9, 10, '#0F1526');
            px(ctx, x + 46, y + 31, 11, 14, '#11182C');
            px(ctx, x + 60, y + 36, 7, 9, '#0F1526');
            // Tiny lit windows in skyline
            px(ctx, x + 21, y + 34, 2, 2, '#E8BA6B');
            px(ctx, x + 50, y + 35, 2, 2, '#8D9FE8');
            // Crescent moon
            px(ctx, x + 52, y + 10, 7, 7, '#F7E39C');
            px(ctx, x + 55, y + 10, 5, 5, p.sky);
            // Twinkling stars
            const twinkle = Math.floor(t / 700) % 2 === 0;
            px(ctx, x + 12, y + 11, 1, 1, twinkle ? '#FFFDF7' : '#8EA2C9');
            px(ctx, x + 26, y + 15, 1, 1, twinkle ? '#8EA2C9' : '#FFFDF7');
            px(ctx, x + 40, y + 12, 1, 1, '#FFFDF7');
            px(ctx, x + 18, y + 22, 1, 1, '#CFE0FF');
            px(ctx, x + 62, y + 21, 1, 1, twinkle ? '#FFFDF7' : '#8EA2C9');
        } else {
            // Soft sunlit daytime sky + slow drifting pixel cloud
            px(ctx, x + 5, y + 33, w - 10, 12, p.skyAccent);
            px(ctx, x + 10, y + 9, 8, 8, '#FCE18D');
            px(ctx, x + 12, y + 11, 4, 4, '#FFF8D6');
            const cloudShift = motionPaused ? 0 : Math.floor((t / 180) % 44);
            const cx = x + 12 + ((cloudShift) % 40);
            px(ctx, cx, y + 20, 14, 4, '#FFFDF7');
            px(ctx, cx + 3, y + 17, 8, 3, '#FFFDF7');
            // Soft distant hills
            px(ctx, x + 5, y + 38, 28, 7, '#99B892');
            px(ctx, x + 31, y + 36, 38, 9, '#88AA81');
        }

        // Window mullion bars + sill
        px(ctx, x + 36, y + 4, 2, h - 8, p.woodMid);
        px(ctx, x + 4, y + 26, w - 8, 2, p.woodMid);
        px(ctx, x - 2, y + h - 2, w + 4, 4, p.outline);
        px(ctx, x - 1, y + h - 1, w + 2, 2, p.woodLight);
    }

    function drawClockAndSticky(p, t) {
        // Wall clock
        const cx = 160;
        const cy = 20;
        px(ctx, cx, cy, 18, 18, p.outline);
        px(ctx, cx + 1, cy + 1, 16, 16, p.woodMid);
        px(ctx, cx + 3, cy + 3, 12, 12, p.paper);
        // Clock ticks
        px(ctx, cx + 8, cy + 4, 2, 1, p.outline);
        px(ctx, cx + 8, cy + 13, 2, 1, p.outline);
        px(ctx, cx + 4, cy + 8, 1, 2, p.outline);
        px(ctx, cx + 13, cy + 8, 1, 2, p.outline);
        // Animated hands
        const tick = motionPaused ? 0 : Math.floor(t / 1200) % 4;
        px(ctx, cx + 8, cy + 8, 2, 2, p.outline);
        px(ctx, cx + 9, cy + 5, 1, 4, p.outline);
        if (tick === 0) px(ctx, cx + 10, cy + 8, 3, 1, p.accentBlue);
        else if (tick === 1) px(ctx, cx + 9, cy + 10, 1, 3, p.accentBlue);
        else if (tick === 2) px(ctx, cx + 5, cy + 8, 3, 1, p.accentBlue);
        else px(ctx, cx + 9, cy + 6, 1, 2, p.accentBlue);

        // Sticky note (Easter egg)
        const sx = 162;
        const sy = 46;
        px(ctx, sx, sy, 14, 14, p.outline);
        px(ctx, sx + 1, sy + 1, 12, 12, p.sticky);
        px(ctx, sx + 6, sy + 2, 2, 2, '#C84B4B');
        px(ctx, sx + 3, sy + 6, 8, 1, '#9E7D28');
        px(ctx, sx + 3, sy + 9, 6, 1, '#9E7D28');
        if (hoveredId === 'sticky-note') {
            px(ctx, sx - 1, sy - 1, 16, 1, '#FFE49E');
            px(ctx, sx - 1, sy + 14, 16, 1, '#FFE49E');
        }
    }

    function drawBookshelf(p) {
        const x = 14;
        const y = 30;
        const w = 46;
        const h = 76;

        // Shadow on floor
        px(ctx, x + 2, y + h - 2, w - 2, 4, 'rgba(0,0,0,0.16)');
        // Outer wood cabinet
        px(ctx, x, y, w, h, p.outline);
        px(ctx, x + 2, y + 2, w - 4, h - 4, p.woodMid);
        px(ctx, x + 4, y + 4, w - 8, h - 10, p.woodDark);

        // 3 shelves
        const shelves = [y + 22, y + 44, y + 66];
        for (const sy of shelves) {
            px(ctx, x + 3, sy, w - 6, 3, p.woodLight);
        }

        // Colorful books & project binders
        const bookPalette = ['#6578C8', '#91AD88', '#D2815A', '#E6BA62', '#637D9C', '#9A78A8'];
        const rows = [
            { y: y + 7, heights: [14, 12, 15, 11, 14, 13, 12] },
            { y: y + 29, heights: [13, 14, 11, 14, 12, 14, 11] },
            { y: y + 51, heights: [14, 13, 14, 12, 13, 11, 14] }
        ];
        rows.forEach((row, rIdx) => {
            let bx = x + 6;
            row.heights.forEach((bh, i) => {
                const bw = 4;
                const col = bookPalette[(i + rIdx * 2) % bookPalette.length];
                px(ctx, bx, row.y + (15 - bh), bw, bh, col);
                px(ctx, bx, row.y + (15 - bh) + 2, bw, 1, 'rgba(255,255,255,0.35)');
                bx += bw + 1;
            });
        });

        // Little folder box on top of bookshelf
        px(ctx, x + 8, y - 8, 14, 8, p.outline);
        px(ctx, x + 9, y - 7, 12, 6, p.accentSage);
        px(ctx, x + 26, y - 6, 12, 6, p.outline);
        px(ctx, x + 27, y - 5, 10, 4, p.paper);
    }

    function drawWhiteboard(p, t) {
        const x = 188;
        const y = 20;
        const w = 74;
        const h = 48;

        px(ctx, x, y, w, h, p.outline);
        px(ctx, x + 2, y + 2, w - 4, h - 4, p.woodMid);
        px(ctx, x + 4, y + 4, w - 8, h - 10, p.whiteboard);

        // Workflow diagram boxes (Understand -> Plan -> Build -> Test -> Improve)
        const activeStep = motionPaused ? 2 : Math.floor(t / 1100) % 5;
        const nodes = [
            { nx: x + 9, ny: y + 11, color: '#637D9C' },
            { nx: x + 27, ny: y + 11, color: '#6578C8' },
            { nx: x + 45, ny: y + 11, color: '#598268' },
            { nx: x + 18, ny: y + 27, color: '#C28A48' },
            { nx: x + 38, ny: y + 27, color: '#8A6B8C' }
        ];
        // Connecting lines
        px(ctx, x + 21, y + 15, 6, 1, '#9BA9BC');
        px(ctx, x + 39, y + 15, 6, 1, '#9BA9BC');
        px(ctx, x + 51, y + 20, 1, 5, '#9BA9BC');
        px(ctx, x + 24, y + 24, 28, 1, '#9BA9BC');
        px(ctx, x + 30, y + 31, 8, 1, '#9BA9BC');

        nodes.forEach((n, idx) => {
            px(ctx, n.nx, n.ny, 12, 9, p.outline);
            px(ctx, n.nx + 1, n.ny + 1, 10, 7, idx === activeStep ? n.color : '#E6EBF2');
            px(ctx, n.nx + 3, n.ny + 4, 6, 1, idx === activeStep ? '#FFFDF7' : '#637D9C');
        });

        // Marker tray at bottom
        px(ctx, x + 10, y + h - 5, w - 20, 3, p.woodDark);
        px(ctx, x + 16, y + h - 6, 8, 2, '#6578C8');
        px(ctx, x + 28, y + h - 6, 8, 2, '#598268');
        px(ctx, x + 40, y + h - 6, 8, 2, '#C86A4B');
    }

    function drawBizmindWallDisplay(p, t) {
        const x = 274;
        const y = 22;
        const w = 34;
        const h = 34;
        px(ctx, x, y, w, h, p.outline);
        px(ctx, x + 2, y + 2, w - 4, h - 4, '#15382C');
        // Tiny BIZMIND bars
        const pulse = motionPaused ? 0 : Math.floor(t / 650) % 3;
        px(ctx, x + 6, y + 8, 10, 2, '#A6EECA');
        px(ctx, x + 20, y + 8, 8, 2, '#59C99B');
        const heights = [6 + pulse, 10 - (pulse % 2), 13, 11 + (pulse === 2 ? 2 : 0)];
        heights.forEach((bh, i) => {
            px(ctx, x + 6 + i * 6, y + 28 - bh, 4, bh, i % 2 === 0 ? '#42B585' : '#8EE2BD');
        });
    }

    function drawFilingCabinet(p) {
        const x = 268;
        const y = 76;
        const w = 36;
        const h = 48;
        px(ctx, x + 2, y + h - 2, w - 2, 4, 'rgba(0,0,0,0.16)');
        px(ctx, x, y, w, h, p.outline);
        px(ctx, x + 2, y + 2, w - 4, h - 4, p.cabinet);
        // Two drawers
        px(ctx, x + 4, y + 6, w - 8, 16, p.cabinetDark);
        px(ctx, x + 4, y + 26, w - 8, 16, p.cabinetDark);
        // Label plates & handles
        px(ctx, x + 13, y + 10, 10, 3, p.paper);
        px(ctx, x + 14, y + 16, 8, 2, p.accentAmber);
        px(ctx, x + 13, y + 30, 10, 3, p.paper);
        px(ctx, x + 14, y + 36, 8, 2, p.accentAmber);
        // Folder tab on top
        px(ctx, x + 6, y - 5, 12, 5, p.outline);
        px(ctx, x + 7, y - 4, 10, 4, '#E8C589');
    }

    function drawCharacter(p, t) {
        // Seated behind the desk so the visitor sees Ivan's friendly face, curly hair, glasses, and typing motion!
        const x = 148;
        const y = 76;
        const cycle = motionPaused ? 0 : Math.floor(t / 350);
        const isBlinking = !motionPaused && (cycle % 14 === 0);
        const isStretching = !motionPaused && (cycle % 34 >= 31);
        const lookMonitor = !motionPaused && (cycle % 18 >= 6 && cycle % 18 <= 13);
        const bob = isStretching ? -2 : (cycle % 4 === 0 && !motionPaused ? -1 : 0);

        // Office chair high back behind Ivan
        px(ctx, x - 3, y + 14, 24, 26, p.outline);
        px(ctx, x - 1, y + 16, 20, 22, '#3C4B64');
        px(ctx, x + 1, y + 18, 16, 18, '#4D5F7D');

        // Torso (casual navy dev jacket + white collar)
        px(ctx, x + 1, y + 21 + bob, 16, 17, p.outline);
        px(ctx, x + 2, y + 22 + bob, 14, 15, p.shirt);
        px(ctx, x + 7, y + 22 + bob, 4, 6, '#FFFDF7');
        px(ctx, x + 8, y + 24 + bob, 2, 6, p.accentBlue);

        // Arms (typing vs occasional friendly stretch)
        if (isStretching) {
            px(ctx, x - 4, y + 14 + bob, 5, 10, p.shirt);
            px(ctx, x - 4, y + 12 + bob, 4, 3, p.skin);
            px(ctx, x + 17, y + 14 + bob, 5, 10, p.shirt);
            px(ctx, x + 18, y + 12 + bob, 4, 3, p.skin);
        } else {
            const leftTap = (!motionPaused && cycle % 2 === 0) ? 1 : 0;
            const rightTap = (!motionPaused && cycle % 2 === 1) ? 1 : 0;
            px(ctx, x - 1, y + 26 + bob, 4, 10, p.shirtShade);
            px(ctx, x + 15, y + 26 + bob, 4, 10, p.shirtShade);
            // Hands near keyboard
            px(ctx, x + 1, y + 35 + leftTap, 4, 3, p.skin);
            px(ctx, x + 13, y + 35 + rightTap, 4, 3, p.skin);
        }

        // Head + curly dark hair matching Ivan's portrait
        px(ctx, x + 2, y + 5 + bob, 14, 16, p.outline);
        px(ctx, x + 3, y + 8 + bob, 12, 12, p.skin);
        px(ctx, x + 3, y + 18 + bob, 12, 2, p.skinShade);

        // Curly hair silhouette
        px(ctx, x + 2, y + 2 + bob, 14, 6, p.hair);
        px(ctx, x + 4, y + 1 + bob, 10, 2, p.hair);
        px(ctx, x + 1, y + 5 + bob, 3, 6, p.hair);
        px(ctx, x + 14, y + 5 + bob, 3, 6, p.hair);
        px(ctx, x + 5, y + 3 + bob, 2, 1, '#3A3E4E');
        px(ctx, x + 11, y + 3 + bob, 2, 1, '#3A3E4E');

        // Glasses + expressive eyes
        const eyeShift = lookMonitor ? -1 : 0;
        px(ctx, x + 4, y + 11 + bob, 5, 4, p.glasses);
        px(ctx, x + 10, y + 11 + bob, 5, 4, p.glasses);
        px(ctx, x + 9, y + 12 + bob, 1, 1, p.glasses);
        px(ctx, x + 5, y + 12 + bob, 3, 2, p.skin);
        px(ctx, x + 11, y + 12 + bob, 3, 2, p.skin);

        if (isBlinking) {
            px(ctx, x + 5, y + 13 + bob, 3, 1, p.outline);
            px(ctx, x + 11, y + 13 + bob, 3, 1, p.outline);
        } else {
            px(ctx, x + 6 + eyeShift, y + 12 + bob, 1, 2, p.outline);
            px(ctx, x + 12 + eyeShift, y + 12 + bob, 1, 2, p.outline);
        }

        // Friendly subtle smile
        px(ctx, x + 7, y + 17 + bob, 4, 1, '#8D5B47');
    }

    function drawDeskAndObjects(p, isDark, t) {
        const dx = 92;
        const dy = 112;
        const dw = 136;
        const dh = 40;

        // Floor shadow under desk
        px(ctx, dx + 4, dy + dh - 2, dw - 8, 5, 'rgba(0,0,0,0.18)');

        // Desk legs + modesty panel
        px(ctx, dx + 2, dy + 14, dw - 4, 26, p.outline);
        px(ctx, dx + 4, dy + 15, dw - 8, 23, p.woodDark);
        px(ctx, dx + 8, dy + 17, dw - 16, 17, p.woodMid);
        // Subtle "ILD" nameplate on front of desk
        px(ctx, dx + 56, dy + 23, 24, 7, p.outline);
        px(ctx, dx + 57, dy + 24, 22, 5, p.paper);
        px(ctx, dx + 60, dy + 26, 2, 2, p.outline);
        px(ctx, dx + 64, dy + 26, 4, 2, p.accentBlue);
        px(ctx, dx + 70, dy + 26, 6, 2, p.accentSage);

        // Warm oak desktop surface
        px(ctx, dx, dy, dw, 16, p.outline);
        px(ctx, dx + 2, dy + 2, dw - 4, 12, p.woodLight);
        px(ctx, dx + 2, dy + 12, dw - 4, 2, p.woodMid);

        // Keyboard & mouse in front of Ivan
        px(ctx, 146, dy + 5, 24, 6, p.outline);
        px(ctx, 147, dy + 6, 22, 4, '#DCE2EC');
        for (let kx = 149; kx < 167; kx += 3) {
            px(ctx, kx, dy + 7, 2, 1, '#637D9C');
            px(ctx, kx, dy + 9, 2, 1, '#637D9C');
        }
        px(ctx, 173, dy + 6, 5, 5, p.outline);
        px(ctx, 174, dy + 7, 3, 3, '#DCE2EC');

        // Monitor (left-center of desk -> BIZMIND animated chart!)
        const mx = 98;
        const my = 90;
        // Monitor glow halo
        px(ctx, mx - 3, my - 3, 46, 32, p.screenGlow);
        px(ctx, mx, my, 40, 26, p.outline);
        px(ctx, mx + 2, my + 2, 36, 20, p.screenBg);
        // Monitor stand
        px(ctx, mx + 17, my + 26, 6, 5, p.outline);
        px(ctx, mx + 12, my + 30, 16, 3, p.outline);
        px(ctx, mx + 13, my + 31, 14, 1, '#637D9C');
        // Animated mini chart on monitor
        const barPhase = motionPaused ? 1 : Math.floor(t / 550) % 4;
        px(ctx, mx + 5, my + 5, 12, 2, '#9BE8C3');
        const chartH = [
            5 + (barPhase % 2),
            8 + (barPhase === 1 ? 2 : 0),
            11 + (barPhase === 2 ? 2 : 0),
            9 + (barPhase === 3 ? 3 : 0),
            13
        ];
        chartH.forEach((hVal, i) => {
            px(ctx, mx + 6 + i * 6, my + 20 - hVal, 4, hVal, i === 4 ? '#F2C16B' : '#53C492');
        });
        // Blinking cursor pixel
        if (motionPaused || Math.floor(t / 500) % 2 === 0) {
            px(ctx, mx + 32, my + 5, 2, 3, '#FFFDF7');
        }

        // Coffee mug (Easter egg)
        const cx = 182;
        const cy = 107;
        px(ctx, cx, cy, 10, 10, p.outline);
        px(ctx, cx + 1, cy + 1, 8, 8, p.mug);
        px(ctx, cx + 2, cy + 2, 6, 2, p.coffee);
        px(ctx, cx + 10, cy + 3, 3, 4, p.outline);
        px(ctx, cx + 10, cy + 4, 2, 2, p.mug);

        // Steam wisps (boosted when clicked!)
        const steamSpeed = steamBoost > 0 ? 180 : 480;
        const sStep = motionPaused ? 0 : Math.floor(t / steamSpeed) % 4;
        const steamAlpha = steamBoost > 0 ? 'rgba(255,253,247,0.85)' : 'rgba(255,253,247,0.45)';
        px(ctx, cx + 3 + (sStep % 2), cy - 3 - sStep, 1, 2, steamAlpha);
        px(ctx, cx + 6 - (sStep % 2), cy - 5 - ((sStep + 1) % 3), 1, 2, steamAlpha);
        if (steamBoost > 0) {
            px(ctx, cx + 4, cy - 8 - (sStep % 3), 2, 2, steamAlpha);
            px(ctx, cx + 7, cy - 10 - (sStep % 2), 1, 2, steamAlpha);
            steamBoost = Math.max(0, steamBoost - 1);
        }

        // Desk Lamp (warm glow in dark mode with subtle flicker)
        const lx = 204;
        const ly = 94;
        const flicker = (!motionPaused && isDark && Math.floor(t / 240) % 11 === 0) ? 0.18 : 0.28;
        if (isDark) {
            ctx.fillStyle = `rgba(255, 206, 120, ${flicker})`;
            ctx.beginPath();
            ctx.arc(lx + 7, ly + 18, 28, 0, Math.PI * 2);
            ctx.fill();
        }
        // Lamp stand & shade
        px(ctx, lx + 5, ly + 21, 10, 3, p.outline);
        px(ctx, lx + 6, ly + 22, 8, 1, p.accentAmber);
        px(ctx, lx + 9, ly + 10, 2, 11, p.outline);
        px(ctx, lx + 3, ly + 3, 14, 8, p.outline);
        px(ctx, lx + 4, ly + 4, 12, 6, '#598268');
        px(ctx, lx + 5, ly + 10, 10, 2, isDark ? '#FFE6A0' : '#F4D98E');
    }

    function drawMailbox(p, t) {
        const x = 18;
        const y = 136;
        // Post
        px(ctx, x + 12, y + 20, 6, 18, p.outline);
        px(ctx, x + 13, y + 21, 4, 16, p.woodMid);
        px(ctx, x + 8, y + 36, 14, 3, p.outline);
        // Box
        px(ctx, x + 2, y + 6, 26, 15, p.outline);
        px(ctx, x + 3, y + 7, 24, 13, p.cabinet);
        px(ctx, x + 3, y + 7, 24, 4, p.accentBlue);
        // White envelope slot
        px(ctx, x + 7, y + 12, 12, 5, p.paper);
        px(ctx, x + 8, y + 13, 10, 1, '#9BA9BC');
        // Little red flag (wiggles when hovered)
        const flagLift = hoveredId === 'mailbox' ? -4 : (!motionPaused && Math.floor(t / 1400) % 2 === 0 ? -1 : 0);
        px(ctx, x + 28, y + 8 + flagLift, 2, 8, p.outline);
        px(ctx, x + 28, y + 6 + flagLift, 6, 4, '#D15B4B');
    }

    function drawPlant(p, t) {
        const x = 274;
        const y = 148;
        const sway = plantWiggle > 0
            ? Math.round(Math.sin(plantWiggle * 0.7) * 2)
            : (motionPaused ? 0 : (Math.floor(t / 1400) % 2 === 0 ? 0 : 1));
        if (plantWiggle > 0) plantWiggle -= 1;

        // Shadow
        px(ctx, x + 3, y + 37, 22, 4, 'rgba(0,0,0,0.16)');
        // Terracotta pot
        px(ctx, x + 5, y + 22, 18, 17, p.outline);
        px(ctx, x + 6, y + 23, 16, 15, p.pot);
        px(ctx, x + 3, y + 20, 22, 5, p.outline);
        px(ctx, x + 4, y + 21, 20, 3, p.potDark);

        // Lush pixel leaves
        px(ctx, x + 12 + sway, y + 10, 3, 11, p.leafDark);
        px(ctx, x + 4 + sway, y + 8, 9, 8, p.leafMid);
        px(ctx, x + 6 + sway, y + 9, 5, 4, p.leafLight);
        px(ctx, x + 15 + sway, y + 7, 9, 8, p.leafMid);
        px(ctx, x + 17 + sway, y + 8, 5, 4, p.leafLight);
        px(ctx, x + 9 + sway, y + 1, 10, 9, p.leafLight);
        px(ctx, x + 11 + sway, y + 3, 6, 5, p.leafMid);
    }

    function drawOfficeCat(p, t) {
        if (!catVisible) return;
        const x = 188;
        const y = 166;
        const blink = !motionPaused && Math.floor(t / 600) % 9 === 0;
        const tailWag = motionPaused ? 0 : Math.floor(t / 450) % 2;

        // Cozy curled black cat (nod to Ivan's GitHub profile!)
        px(ctx, x + 2, y + 14, 20, 3, 'rgba(0,0,0,0.15)');
        // Body
        px(ctx, x + 4, y + 7, 14, 9, '#1A1E28');
        px(ctx, x + 6, y + 8, 10, 6, '#272C3A');
        // Head + pointed ears
        px(ctx, x + 2, y + 3, 9, 8, '#1A1E28');
        px(ctx, x + 2, y + 1, 2, 2, '#1A1E28');
        px(ctx, x + 9, y + 1, 2, 2, '#1A1E28');
        px(ctx, x + 3, y + 2, 1, 1, '#D88E8E');
        px(ctx, x + 9, y + 2, 1, 1, '#D88E8E');
        // Eyes
        if (blink || catPurr > 0) {
            px(ctx, x + 4, y + 6, 2, 1, '#F2C16B');
            px(ctx, x + 8, y + 6, 2, 1, '#F2C16B');
        } else {
            px(ctx, x + 4, y + 6, 1, 2, '#F2C16B');
            px(ctx, x + 8, y + 6, 1, 2, '#F2C16B');
        }
        // Tail
        px(ctx, x + 18, y + 10 - tailWag, 4, 2, '#1A1E28');
        px(ctx, x + 21, y + 8 - tailWag, 2, 3, '#1A1E28');

        // Little heart when petted!
        if (catPurr > 0) {
            const floatY = Math.floor((70 - catPurr) / 14);
            px(ctx, x + 5, y - 4 - floatY, 2, 2, '#E06D7A');
            px(ctx, x + 8, y - 4 - floatY, 2, 2, '#E06D7A');
            px(ctx, x + 6, y - 2 - floatY, 3, 2, '#E06D7A');
            catPurr = Math.max(0, catPurr - 1);
        }
    }

    function drawHoverHighlight(p) {
        if (!hoveredId) return;
        const st = OFFICE_STATIONS.find((item) => item.id === hoveredId);
        if (!st) return;
        ctx.strokeStyle = p.accentAmber;
        ctx.lineWidth = 1;
        ctx.strokeRect(st.rect.x + 0.5, st.rect.y + 0.5, st.rect.w - 1, st.rect.h - 1);
    }

    function render(now) {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const p = getPalette(isDark);

        ctx.save();
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (isMobileMode) {
            // Simplified cozy mobile desk vignette: focuses cleanly on Ivan, monitor, window, lamp & coffee
            ctx.translate(-60, -36);
            drawRoom(p, isDark, now);
            drawWindow(p, isDark, now);
            drawCharacter(p, now);
            drawDeskAndObjects(p, isDark, now);
        } else {
            drawRoom(p, isDark, now);
            drawWindow(p, isDark, now);
            drawClockAndSticky(p, now);
            drawBookshelf(p);
            drawWhiteboard(p, now);
            drawBizmindWallDisplay(p, now);
            drawFilingCabinet(p);
            drawCharacter(p, now);
            drawDeskAndObjects(p, isDark, now);
            drawMailbox(p, now);
            drawPlant(p, now);
            drawOfficeCat(p, now);
            drawHoverHighlight(p);
        }

        ctx.restore();
    }

    canvas.addEventListener('click', () => {
        if (!isMobileMode) return;
        steamBoost = 75;
        const msg = DEV_TIPS[tipIndex % DEV_TIPS.length];
        tipIndex += 1;
        showToast(msg);
        render(performance.now());
    });

    mobileQuery.addEventListener('change', () => {
        syncCanvasResolution();
        showTooltip(null);
        render(performance.now());
    });

    function tick(now) {
        if (!motionPaused && now - lastTime >= 110) {
            frame += 1;
            catCycleTimer += 1;
            if (catCycleTimer > 180 && catPurr === 0) {
                catVisible = !catVisible;
                catCycleTimer = 0;
            }
            lastTime = now;
            render(now);
        } else if (steamBoost > 0 || plantWiggle > 0 || catPurr > 0) {
            render(now);
        }
        window.requestAnimationFrame(tick);
    }

    // Re-render immediately on theme change
    const observer = new MutationObserver(() => render(performance.now()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    showTooltip(null);
    render(performance.now());
    window.requestAnimationFrame(tick);
}
