export function initScrollAnimations() {
  if (!window.IntersectionObserver) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Animate on entry only. Elements have no hidden resting state.
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        reveal.unobserve(el);
        el.classList.add('seen');
      }
    },
    { threshold: 0.04 },
  );
  for (const group of document.querySelectorAll('[data-reveal-stagger],.timeline')) {
    group
      .querySelectorAll(':scope > [data-reveal]')
      .forEach((el, i) => el.style.setProperty('--delay', Math.min(i, 4) * 55 + 'ms'));
  }
  if (!reduced.matches) document.querySelectorAll('[data-reveal]').forEach((el) => reveal.observe(el));
  const links = [...document.querySelectorAll('nav a[href^="#"]')];
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const a = links.find((link) => link.hash === '#' + entry.target.id);
        if (entry.isIntersecting) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      }
    },
    { rootMargin: '-15% 0px -55%' },
  );
  links.forEach((a) => spy.observe(document.querySelector(a.hash)));
}
