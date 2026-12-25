/**
 * Authentic BIZMIND Pixel-Art Character & Portrait Engine
 * Adapted directly from BIZMIND's Apache-2.0 first-party sprite renderer
 * (resources/js/features/headquarters/office-characters.ts) with zero Phaser dependency,
 * plus a custom IVAN developer wardrobe matching Ivan Lee Dorillo's identity.
 */

export const CHARACTER_WIDTH = 36;
export const CHARACTER_HEIGHT = 52;

export const WARDROBE = {
    IVAN: {
        cut: 'curly',
        skin: '#e5ba96',
        skinShade: '#cb9b76',
        hair: '#1e2028',
        hairLight: '#393d4a',
        glasses: true,
        blazer: '#2c3d52',
        lapel: '#415975',
        blazerShadow: '#1d2938',
        tie: '#45654e',
        tieShade: '#314b38',
        trousers: '#252e38',
        trousersLight: '#36424f',
        tall: 0,
        build: 0
    },
    A01: {
        cut: 'short',
        skin: '#ecc09d',
        skinShade: '#d5a27d',
        hair: '#2f2421',
        hairLight: '#4c3a35',
        glasses: true,
        blazer: '#2f4c73',
        lapel: '#466894',
        blazerShadow: '#223856',
        tie: '#5e7e82',
        tieShade: '#476367',
        trousers: '#2b3642',
        trousersLight: '#3c4a59',
        tall: 0,
        build: 0
    },
    A02: {
        cut: 'swept',
        skin: '#c9956b',
        skinShade: '#ae7a52',
        hair: '#3e2b1f',
        hairLight: '#5a402f',
        blazer: '#556252',
        lapel: '#6f7f6b',
        blazerShadow: '#3e483c',
        tie: '#577378',
        tieShade: '#42595e',
        trousers: '#30393f',
        trousersLight: '#434e56',
        tall: 1,
        build: 1
    },
    A03: {
        cut: 'long',
        skin: '#e8bfa0',
        skinShade: '#cf9f7d',
        hair: '#5a3d2e',
        hairLight: '#7a5542',
        blazer: '#6e4d69',
        lapel: '#8c6887',
        blazerShadow: '#52374f',
        tie: '#577d80',
        tieShade: '#426164',
        trousers: '#2d343e',
        trousersLight: '#414a57',
        tall: 0,
        build: 0
    },
    A04: {
        cut: 'natural',
        skin: '#ad7852',
        skinShade: '#8f5f3d',
        hair: '#1f2228',
        hairLight: '#383d47',
        blazer: '#745d4a',
        lapel: '#927862',
        blazerShadow: '#584536',
        tie: '#5a7a7e',
        tieShade: '#445e62',
        trousers: '#2c333b',
        trousersLight: '#3f4852',
        tall: 1,
        build: 0
    },
    A05: {
        cut: 'executive',
        skin: '#cfa281',
        skinShade: '#b38564',
        hair: '#343c47',
        hairLight: '#4d5766',
        temple: '#929ba3',
        blazer: '#2d3845',
        lapel: '#455466',
        blazerShadow: '#1e2630',
        tie: '#d2ad56',
        tieShade: '#a6853c',
        trousers: '#242d37',
        trousersLight: '#35414f',
        tall: 2,
        build: 1
    }
};

function drawArticulatedArm(ctx, arm, colors) {
    const [sx, sy] = arm.shoulder;
    const [ex, ey] = arm.elbow;
    const [wx, wy] = arm.wrist;

    const strokeSegment = (x0, y0, x1, y1, size, color) => {
        const steps = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
        const half = Math.floor(size / 2);
        ctx.fillStyle = color;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            ctx.fillRect(
                Math.round(x0 + (x1 - x0) * t) - half,
                Math.round(y0 + (y1 - y0) * t) - half,
                size,
                size
            );
        }
    };

    strokeSegment(sx, sy, ex, ey, 4, colors.outline);
    strokeSegment(ex, ey, wx, wy, 4, colors.outline);
    strokeSegment(sx, sy, ex, ey, 2, colors.upper);
    strokeSegment(ex, ey, wx, wy, 2, colors.lower);

    const dx = wx - ex;
    const dy = wy - ey;
    const len = Math.hypot(dx, dy) || 1;
    const cuffX = Math.round(wx - (dx / len) * 1.4);
    const cuffY = Math.round(wy - (dy / len) * 1.4);
    ctx.fillStyle = colors.shirt;
    ctx.fillRect(cuffX - 1, cuffY - 1, 2, 2);

    const hx = Math.round(wx) - 1;
    const hy = Math.round(wy) - 1;
    ctx.fillStyle = colors.outline;
    ctx.fillRect(hx - 1, hy - 1, 5, 5);
    ctx.fillStyle = colors.skin;
    ctx.fillRect(hx, hy, 3, 3);
    ctx.fillStyle = colors.skinShade;
    ctx.fillRect(hx, hy + 2, 3, 1);
}

/**
 * Render an authentic 36x52 BIZMIND articulated pixel character at ctx origin.
 */
export function drawCharacter(ctx, role, direction = 'left', pose = 'type') {
    const style = WARDROBE[role] || WARDROBE.IVAN;
    const rear = direction.startsWith('back');
    const outline = '#172026';
    const shirt = '#eef2f5';
    const shirtShade = '#d4dde3';
    const seated = ['sit', 'type', 'type-tap', 'mouse', 'sit-wave', 'sit-sip', 'sit-stretch', 'sit-blink'].includes(pose);
    const gesture = pose.startsWith('sit-') ? pose.slice(4) : pose;
    const bob = pose === 'idle-breath' ? 1 : 0;
    const torso = 24 - style.tall + bob + (seated ? 6 : 0);
    const head = torso - 14 + (gesture === 'nod' ? 2 : 0);
    const bodyX = 11 - style.build;
    const bodyW = 14 + style.build * 2;
    const fS = [bodyX - 1, torso + 3];
    const nS = [bodyX + bodyW, torso + 3];

    let farArm = { shoulder: fS, elbow: [fS[0] - 1, torso + 6], wrist: [fS[0] + 1, torso + 9] };
    let nearArm = { shoulder: nS, elbow: [nS[0] + 1, torso + 6], wrist: [nS[0] - 1, torso + 9] };

    if (gesture === 'type' || gesture === 'type-tap' || gesture === 'mouse') {
        const tap = gesture === 'type-tap' ? -1 : 0;
        farArm = { shoulder: fS, elbow: [fS[0], torso + 6], wrist: [fS[0] + 3, torso + 6 + (gesture === 'mouse' ? 1 : tap)] };
        nearArm = { shoulder: nS, elbow: [nS[0] + 2, torso + 6], wrist: [nS[0] + 3, torso + 6 - tap] };
    } else if (gesture === 'wave') {
        nearArm = { shoulder: nS, elbow: [nS[0] + 3, torso + 5], wrist: [nS[0] + 4, torso - 2] };
    } else if (gesture === 'stretch') {
        farArm = { shoulder: fS, elbow: [fS[0] - 2, torso + 1], wrist: [fS[0] - 2, torso - 4] };
        nearArm = { shoulder: nS, elbow: [nS[0] + 2, torso + 1], wrist: [nS[0] + 2, torso - 4] };
    } else if (gesture === 'sip') {
        nearArm = { shoulder: nS, elbow: [nS[0] + 2, torso + 6], wrist: [nS[0] + 1, torso] };
    }

    ctx.save();
    if (direction.endsWith('left')) {
        ctx.translate(CHARACTER_WIDTH, 0);
        ctx.scale(-1, 1);
    }

    const px = (x, y, w, h, color) => {
        ctx.fillStyle = color;
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    const armPalette = {
        outline,
        upper: style.blazer,
        lower: style.lapel,
        shirt,
        skin: style.skin,
        skinShade: style.skinShade
    };

    const isRearDesk = rear && (pose === 'type' || pose === 'type-tap' || pose === 'mouse');
    if (!isRearDesk) {
        drawArticulatedArm(ctx, farArm, { ...armPalette, upper: style.blazerShadow, lower: style.blazer });
    }

    // Seated / standing trousers & shoes
    const shoe = (x, bottom) => {
        px(x, bottom - 3, 8, 3, outline);
        px(x + 1, bottom - 3, 5, 2, '#2a333b');
        px(x + 2, bottom - 3, 3, 1, '#586773');
    };
    const legTop = seated ? 41 : 37;
    px(10, legTop, seated ? 9 : 7, seated ? 7 : 12, outline);
    px(11, legTop + 1, seated ? 7 : 5, seated ? 5 : 9, style.trousers);
    px(12, legTop + 1, 2, seated ? 4 : 8, style.trousersLight);
    px(18, legTop, 7, seated ? 7 : 12, outline);
    px(19, legTop + 1, 5, seated ? 5 : 9, style.trousersLight);
    px(22, legTop + 1, 1, seated ? 4 : 8, style.trousers);
    shoe(10, 51);
    shoe(18 + (seated ? 1 : 0), 51);

    // Tailored blazer
    const bodyH = seated ? 12 : 16;
    px(bodyX, torso, bodyW, bodyH, outline);
    px(bodyX + 1, torso + 1, bodyW - 2, bodyH - 2, style.blazer);
    px(bodyX + 1, torso + 1, bodyW - 3, 2, style.lapel);
    px(bodyX + 1, torso + 3, 2, bodyH - 4, style.blazerShadow);
    px(bodyX + 2, torso + bodyH - 3, bodyW - 4, 1, style.blazerShadow);

    if (rear) {
        px(17, torso + 1, 2, bodyH - 4, style.lapel);
        px(13, torso + bodyH - 4, 10, 1, style.blazerShadow);
    } else {
        px(16, torso + 1, 6, 7, shirt);
        px(16, torso + 1, 1, 6, shirtShade);
        px(14, torso + 2, 2, 5, style.lapel);
        px(15, torso + 5, 1, 3, style.lapel);
        px(22, torso + 2, 2, 5, style.lapel);
        px(18, torso + 2, 2, 2, style.tieShade);
        px(18, torso + 4, 2, seated ? 4 : 6, style.tie);
        px(19, torso + 4, 1, seated ? 3 : 5, style.tieShade);
    }

    if (isRearDesk) {
        const tap = pose === 'type-tap' ? 1 : 0;
        drawArticulatedArm(ctx, {
            shoulder: [bodyX + bodyW, torso + 3],
            elbow: [bodyX + bodyW + 3, torso],
            wrist: [bodyX + bodyW + 5, torso - 5 - tap]
        }, armPalette);
    } else {
        drawArticulatedArm(ctx, nearArm, armPalette);
    }

    // Neck & Head
    px(15, torso - 2, 6, 3, style.skinShade);
    px(16, torso - 2, 4, 2, style.skin);

    const hx = 11;
    const crown = style.cut === 'curly' ? head - 3 : head - 1;
    px(hx - 1, head - 1, 16, 15, outline);
    px(hx, head, 14, 13, rear ? style.hair : style.skin);

    if (!rear) {
        px(hx, head + 10, 14, 3, style.skinShade);
        px(hx + 2, head + 10, 11, 2, style.skin);
        px(hx - 2, head + 6, 2, 4, outline);
        px(hx - 1, head + 7, 2, 2, style.skinShade);
    }

    // Hair silhouette (Ivan's textured curly hair vs BIZMIND short cut)
    px(hx, crown, 14, head - crown + 3, outline);
    px(hx + 1, crown + 1, 12, head - crown + 3, style.hair);
    if (style.cut === 'curly') {
        px(hx - 1, crown + 1, 16, 5, outline);
        px(hx, crown + 1, 14, 5, style.hair);
        px(hx + 2, crown - 1, 4, 2, style.hair);
        px(hx + 7, crown - 1, 5, 2, style.hair);
        px(hx + 2, crown + 1, 2, 1, style.hairLight);
        px(hx + 8, crown + 1, 3, 1, style.hairLight);
        px(hx + 5, crown + 2, 2, 1, style.hairLight);
        px(hx, head + 1, 4, 6, style.hair);
        px(hx + 12, head + 1, 3, 4, style.hair);
        if (rear) {
            px(hx, head + 2, 14, 10, style.hair);
            px(hx + 3, head + 4, 3, 2, style.hairLight);
            px(hx + 8, head + 5, 3, 2, style.hairLight);
        }
    } else {
        px(hx + 3, crown + 1, 6, 2, style.hairLight);
        px(hx, head, 5, 6, style.hair);
        px(hx + 4, head, 9, 3, style.hair);
        if (rear) px(hx, head + 2, 14, 10, style.hair);
    }

    if (rear) {
        px(hx + 3, head + 11, 8, 2, style.skinShade);
    } else {
        const isBlink = pose === 'blink' || pose === 'sit-blink';
        px(hx + 6, head + 4, 3, 1, style.hair);
        px(hx + 11, head + 4, 2, 1, style.hair);
        if (isBlink) {
            px(hx + 6, head + 6, 3, 1, outline);
            px(hx + 11, head + 6, 2, 1, outline);
        } else {
            px(hx + 6, head + 5, 2, 2, outline);
            px(hx + 6, head + 5, 1, 1, '#f4f7f8');
            px(hx + 11, head + 5, 2, 2, outline);
            px(hx + 11, head + 5, 1, 1, '#f4f7f8');
        }
        if (style.glasses) {
            const frame = '#2e3842';
            const glint = '#cfe4ea';
            px(hx + 2, head + 6, 4, 1, frame);
            px(hx + 5, head + 5, 5, 1, frame);
            px(hx + 5, head + 8, 5, 1, frame);
            px(hx + 5, head + 5, 1, 4, frame);
            px(hx + 9, head + 5, 1, 4, frame);
            px(hx + 10, head + 6, 1, 1, frame);
            px(hx + 11, head + 5, 4, 1, frame);
            px(hx + 11, head + 8, 4, 1, frame);
            px(hx + 11, head + 5, 1, 4, frame);
            px(hx + 14, head + 5, 1, 4, frame);
            px(hx + 8, head + 6, 1, 1, glint);
            px(hx + 13, head + 6, 1, 1, glint);
        }
        px(hx + 10, head + 7, 1, 2, style.skinShade);
        px(hx + 8, head + 10, 4, 1, '#8c5a4a');
    }

    ctx.restore();
}

const PORTRAIT_BG = {
    daylight: { wall: '#eae3d4', trim: '#d9ceb8', floor: '#c9b492', window: '#dfe8e6', pane: '#f6f2e8' },
    night: { wall: '#343731', trim: '#464a42', floor: '#2b2c27', window: '#2a3235', pane: '#3c4648' }
};

/**
 * Exact 24x24 BIZMIND executive pixel portrait renderer from office-characters.ts.
 */
export function drawPortrait(ctx, role, { scale = 2, dark = false, blink = false } = {}) {
    const style = WARDROBE[role];
    if (!style) return;
    const bg = dark ? PORTRAIT_BG.night : PORTRAIT_BG.daylight;
    const p = (x, y, w, h, color) => {
        ctx.fillStyle = color;
        ctx.fillRect(x * scale, y * scale, w * scale, h * scale);
    };

    p(0, 0, 24, 24, bg.wall);
    p(2, 1, 20, 12, bg.window);
    p(3, 2, 8, 10, bg.pane);
    p(13, 2, 8, 10, bg.pane);
    p(0, 13, 24, 1, bg.trim);
    p(0, 19, 24, 5, bg.floor);
    p(0, 19, 24, 1, bg.trim);

    if (style.cut === 'long') {
        p(5, 4, 14, 11, style.hair);
        p(5, 11, 3, 5, style.hair);
        p(16, 11, 3, 5, style.hair);
    }

    p(4, 15, 16, 7, style.blazer);
    p(5, 14, 14, 2, style.blazer);
    p(4, 16, 2, 5, style.blazerShadow);
    p(18, 16, 2, 5, style.blazerShadow);
    p(4, 20, 2, 2, style.skin);
    p(18, 20, 2, 2, style.skin);
    p(7, 22, 4, 2, style.trousers);
    p(13, 22, 4, 2, style.trousers);

    p(9, 14, 6, 4, '#eef2f5');
    p(10, 17, 4, 2, '#dce4e9');
    p(7, 14, 2, 3, style.lapel);
    p(8, 16, 2, 2, style.lapel);
    p(15, 14, 2, 3, style.lapel);
    p(14, 16, 2, 2, style.lapel);
    p(8, 15, 1, 1, style.blazerShadow);
    p(15, 15, 1, 1, style.blazerShadow);
    p(11, 15, 2, 1, style.tieShade);
    p(11, 16, 2, 4, style.tie);
    p(11, 19, 2, 1, style.tieShade);

    p(10, 13, 4, 2, style.skinShade);
    p(6, 8, 1, 3, style.skinShade);
    p(17, 8, 1, 3, style.skinShade);
    p(7, 6, 10, 7, style.skin);
    p(8, 12, 8, 2, style.skin);
    p(8, 13, 8, 1, style.skinShade);

    if (style.cut === 'short' || style.cut === 'curly') {
        p(7, 3, 10, 3, style.hair);
        p(6, 4, 12, 3, style.hair);
        p(8, 3, 6, 1, style.hairLight);
        p(6, 6, 1, 2, style.hair);
        p(17, 6, 1, 2, style.hair);
    } else if (style.cut === 'swept') {
        p(7, 2, 9, 4, style.hair);
        p(6, 4, 11, 3, style.hair);
        p(9, 2, 5, 1, style.hairLight);
        p(6, 6, 4, 2, style.hair);
        p(16, 5, 2, 2, style.hair);
    } else if (style.cut === 'long') {
        p(6, 3, 12, 3, style.hair);
        p(5, 4, 14, 3, style.hair);
        p(8, 3, 7, 1, style.hairLight);
        p(5, 6, 2, 8, style.hair);
        p(17, 6, 2, 8, style.hair);
        p(6, 6, 1, 3, style.hairLight);
    } else if (style.cut === 'natural') {
        p(6, 2, 11, 4, style.hair);
        p(14, 1, 4, 4, style.hair);
        p(5, 4, 13, 3, style.hair);
        p(8, 2, 4, 1, style.hairLight);
        p(14, 2, 2, 1, style.hairLight);
        p(6, 6, 1, 2, style.hair);
        p(17, 6, 1, 2, style.hair);
    } else if (style.cut === 'executive') {
        p(7, 3, 10, 3, style.hair);
        p(6, 4, 12, 2, style.hair);
        p(8, 3, 7, 1, style.hairLight);
        if (style.temple) {
            p(6, 5, 1, 3, style.temple);
            p(17, 5, 1, 3, style.temple);
        }
    }

    const brow = style.cut === 'executive' ? '#2c333d' : style.hair;
    p(8, 7, 2, 1, brow);
    p(14, 7, 2, 1, brow);
    if (blink) {
        p(8, 9, 2, 1, '#5d473d');
        p(14, 9, 2, 1, '#5d473d');
    } else {
        p(8, 9, 2, 1, '#1a2328');
        p(14, 9, 2, 1, '#1a2328');
    }

    if (style.glasses) {
        const frame = '#37424c';
        p(7, 8, 4, 1, frame);
        p(7, 10, 4, 1, frame);
        p(7, 8, 1, 3, frame);
        p(10, 8, 1, 3, frame);
        p(11, 9, 2, 1, frame);
        p(13, 8, 4, 1, frame);
        p(13, 10, 4, 1, frame);
        p(13, 8, 1, 3, frame);
        p(16, 8, 1, 3, frame);
        p(9, 9, 1, 1, '#c8dfe6');
        p(15, 9, 1, 1, '#c8dfe6');
    }

    p(11, 10, 2, 1, style.skinShade);
    p(10, 12, 4, 1, '#8c5a4a');
}
