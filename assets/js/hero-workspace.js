/**
 * Hero Interactive Workspace Controller (PROBLEM -> BUILD -> SOLUTION)
 * - Manual tab selection + ARIA keyboard navigation (ArrowLeft, ArrowRight, Home, End)
 * - Lightweight auto-progression with pause/resume control
 * - Automatically pauses on manual interaction, hover, focus, hidden tab,
 *   off-screen scroll (IntersectionObserver), or prefers-reduced-motion.
 */

export const WORKSPACE_STAGES = Object.freeze(['problem', 'build', 'solution']);

const STAGE_PROGRESS = Object.freeze({
    problem: 0.3333,
    build: 0.6667,
    solution: 1
});

const AUTO_INTERVAL_MS = 4500;

export function initHeroWorkspace() {
    const root = document.getElementById('hero-workspace');
    if (!root) return null;

    const tabs = Array.from(root.querySelectorAll('[data-ws-stage]'));
    const panels = Array.from(root.querySelectorAll('[data-ws-panel]'));
    const progressFill = document.getElementById('ws-progress-fill');
    const stepCounter = document.getElementById('ws-step-counter');
    const playToggle = document.getElementById('ws-play-toggle');

    if (tabs.length === 0 || panels.length === 0) return null;

    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let activeIndex = 0;
    let userPaused = reducedQuery.matches;
    let pointerPaused = false;
    let focusPaused = false;
    let inViewport = true;
    let timerId = null;

    function syncPlayButton() {
        if (!playToggle) return;
        const playing = !userPaused && !reducedQuery.matches;
        playToggle.setAttribute('aria-pressed', String(playing));
        playToggle.setAttribute('aria-label', playing ? 'Pause automatic stage cycle' : 'Play automatic stage cycle');
        playToggle.textContent = playing ? 'Pause' : 'Play';
    }

    function setStage(index) {
        const safeIdx = ((index % WORKSPACE_STAGES.length) + WORKSPACE_STAGES.length) % WORKSPACE_STAGES.length;
        activeIndex = safeIdx;
        const stageKey = WORKSPACE_STAGES[safeIdx];

        tabs.forEach((btn) => {
            const isCurrent = btn.dataset.wsStage === stageKey;
            btn.setAttribute('aria-selected', String(isCurrent));
            btn.setAttribute('tabindex', isCurrent ? '0' : '-1');
        });

        panels.forEach((panel) => {
            const isCurrent = panel.dataset.wsPanel === stageKey;
            panel.classList.toggle('is-active', isCurrent);
            panel.setAttribute('aria-hidden', String(!isCurrent));
        });

        if (progressFill) {
            progressFill.style.transform = `scaleX(${STAGE_PROGRESS[stageKey] || 1})`;
        }

        if (stepCounter) {
            stepCounter.textContent = `0${safeIdx + 1} / 0${WORKSPACE_STAGES.length}`;
        }

        root.dataset.activeStage = stageKey;
    }

    function stopTimer() {
        if (timerId !== null) {
            window.clearInterval(timerId);
            timerId = null;
        }
    }

    function syncTimer() {
        stopTimer();
        if (userPaused || pointerPaused || focusPaused || !inViewport || document.hidden || reducedQuery.matches) {
            return;
        }
        timerId = window.setInterval(() => {
            setStage(activeIndex + 1);
        }, AUTO_INTERVAL_MS);
    }

    tabs.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            userPaused = true;
            setStage(idx);
            syncPlayButton();
            syncTimer();
        });

        btn.addEventListener('keydown', (event) => {
            let nextIdx = null;
            if (event.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
            else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
            else if (event.key === 'Home') nextIdx = 0;
            else if (event.key === 'End') nextIdx = tabs.length - 1;
            if (nextIdx === null) return;

            event.preventDefault();
            userPaused = true;
            setStage(nextIdx);
            tabs[nextIdx].focus();
            syncPlayButton();
            syncTimer();
        });
    });

    if (playToggle) {
        playToggle.addEventListener('click', () => {
            if (reducedQuery.matches) return;
            userPaused = !userPaused;
            syncPlayButton();
            syncTimer();
        });
    }

    root.addEventListener('pointerenter', () => {
        pointerPaused = true;
        syncTimer();
    });

    root.addEventListener('pointerleave', () => {
        pointerPaused = false;
        syncTimer();
    });

    root.addEventListener('focusin', () => {
        focusPaused = true;
        syncTimer();
    });

    root.addEventListener('focusout', (event) => {
        if (!root.contains(event.relatedTarget)) {
            focusPaused = false;
            syncTimer();
        }
    });

    document.addEventListener('visibilitychange', syncTimer);

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
            (entries) => {
                inViewport = entries.some((e) => e.isIntersecting);
                syncTimer();
            },
            { threshold: 0.15 }
        );
        io.observe(root);
    }

    reducedQuery.addEventListener('change', (e) => {
        if (e.matches) userPaused = true;
        syncPlayButton();
        syncTimer();
    });

    setStage(0);
    syncPlayButton();
    syncTimer();

    return {
        setStage,
        getStage: () => WORKSPACE_STAGES[activeIndex]
    };
}
