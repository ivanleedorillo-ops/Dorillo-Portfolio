/**
 * Coordinated Scroll Animation & Active Navigation System (V3.2)
 * - Native IntersectionObserver reveals (transform + opacity only)
 * - Progressive enhancement: content stays visible if JavaScript fails or is disabled
 * - Sequential timeline marker highlight + connector fill progression
 * - Full prefers-reduced-motion compliance and active sticky navigation indicator
 */

export function initScrollAnimations() {
    const reducedQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
    const timelines = Array.from(document.querySelectorAll('.timeline'));

    // Assign clean sequential timings to each timeline step & connector
    timelines.forEach((tl) => {
        const steps = Array.from(tl.querySelectorAll('.timeline-step'));
        steps.forEach((step, idx) => {
            step.style.setProperty('--step-delay', `${idx * 95}ms`);
            step.style.setProperty('--connector-delay', `${idx * 95 + 65}ms`);
        });
    });

    function revealAllImmediately() {
        document.documentElement.classList.remove('has-reveal');
        revealEls.forEach((el) => el.classList.add('is-revealed'));
        timelines.forEach((tl) => tl.classList.add('is-timeline-active'));
    }

    if (reducedQuery.matches || !('IntersectionObserver' in window)) {
        revealAllImmediately();
    } else {
        // Restrained stagger delays within sibling groups (capped cleanly)
        document.querySelectorAll('[data-reveal-stagger]').forEach((group) => {
            const items = Array.from(group.querySelectorAll(':scope > [data-reveal]'));
            items.forEach((item, index) => {
                const delay = Math.min(index, 4) * 65;
                item.style.setProperty('--reveal-delay', `${delay}ms`);
            });
        });

        document.documentElement.classList.add('has-reveal');

        const revealVisibleOrPassed = (observer) => {
            const cutoff = window.innerHeight * 0.96;
            revealEls.forEach((el) => {
                if (el.classList.contains('is-revealed') || el.hidden) return;
                const rect = el.getBoundingClientRect();
                if (rect.top <= cutoff) {
                    el.classList.add('is-revealed');
                    if (observer) observer.unobserve(el);
                }
            });
            timelines.forEach((tl) => {
                if (tl.classList.contains('is-timeline-active')) return;
                const rect = tl.getBoundingClientRect();
                if (rect.top <= cutoff) {
                    tl.classList.add('is-timeline-active');
                }
            });
        };

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                let changed = false;
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-revealed');
                        observer.unobserve(entry.target);
                        changed = true;
                    }
                }
                if (changed) revealVisibleOrPassed(observer);
            },
            { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
        );

        revealEls.forEach((el) => revealObserver.observe(el));
        revealVisibleOrPassed(revealObserver);

        const timelineObserver = new IntersectionObserver(
            (entries, observer) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-timeline-active');
                        observer.unobserve(entry.target);
                    }
                }
            },
            { threshold: 0.14 }
        );
        timelines.forEach((tl) => timelineObserver.observe(tl));

        // Passive scroll listener guarantees fast anchor jumps still reveal skipped elements
        let scrollTicking = false;
        const onScroll = () => {
            scrollTicking = false;
            revealVisibleOrPassed(revealObserver);
        };
        window.addEventListener(
            'scroll',
            () => {
                if (!scrollTicking) {
                    scrollTicking = true;
                    window.requestAnimationFrame(onScroll);
                }
            },
            { passive: true }
        );

        window.addEventListener('hashchange', () => {
            window.requestAnimationFrame(() => revealVisibleOrPassed(revealObserver));
        });
    }

    reducedQuery.addEventListener('change', (e) => {
        if (e.matches) revealAllImmediately();
    });

    initActiveSectionNav();
}

function initActiveSectionNav() {
    const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    if (navLinks.length === 0 || !('IntersectionObserver' in window)) return;

    const map = new Map();
    navLinks.forEach((link) => {
        const id = link.getAttribute('href').slice(1);
        const section = document.getElementById(id);
        if (section) map.set(section, link);
    });
    if (map.size === 0) return;

    function setActive(activeLink) {
        navLinks.forEach((lnk) => {
            const match = lnk === activeLink;
            lnk.classList.toggle('is-active', match);
            if (match) lnk.setAttribute('aria-current', 'location');
            else lnk.removeAttribute('aria-current');
        });
    }

    const navObserver = new IntersectionObserver(
        (entries) => {
            const visible = entries
                .filter((e) => e.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
            if (visible.length > 0) {
                const link = map.get(visible[0].target);
                if (link) setActive(link);
            }
        },
        { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    map.forEach((_, section) => navObserver.observe(section));
}
