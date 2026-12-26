import { initHeroWorkspace } from './hero-workspace.js';
import { initScrollAnimations } from './scroll-animations.js';
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  toggleBtn.hidden = false;

  function syncAria() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    document.querySelectorAll('[data-dark]').forEach((a) => {
      a.dataset.light ??= a.getAttribute('href');
      a.href = current === 'dark' ? a.dataset.dark : a.dataset.light;
      a.querySelector('img').src = a.href;
    });
    toggleBtn.setAttribute('aria-pressed', String(current === 'dark'));
  }

  syncAria();

  toggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {}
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
  toggle.hidden = false;

  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !nav.contains(e.target)) closeNav();
  });
  document.addEventListener('focusin', (e) => {
    if (!toggle.contains(e.target) && !nav.contains(e.target)) closeNav();
  });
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

  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNav));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeNav();
      toggle.focus();
    }
  });
}

export function validateContactFields({ name, email, inquiryType, message }) {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
    errors.email = 'Please enter a valid email address.';
  if (!inquiryType || inquiryType.trim() === '') errors.inquiryType = 'Please choose an inquiry type.';
  if (!message || message.trim().length < 10)
    errors.message = 'Please enter a short message (at least 10 characters).';
  return errors;
}

export function buildMailtoHref({ name, email, inquiryType, organization, message, details }) {
  const subject = encodeURIComponent(`[Portfolio · ${inquiryType}] from ${name}`);
  const body = encodeURIComponent(
    [name, email, organization, inquiryType, message, details].filter(Boolean).join('\n\n'),
  );
  return `mailto:ivanleedorillo@gmail.com?subject=${subject}&body=${body}`;
}

export function confirmed(ok, data) {
  return (
    ok &&
    (data?.success === true || data?.success === 'true') &&
    !/activat|confirm your email/i.test(data.message || '')
  );
}

function initContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const button = form.querySelector('[type=submit]');
  const status = document.querySelector('#contact-status');
  const fields = [...form.querySelectorAll('[required]')];
  function error(field, text) {
    field.setAttribute('aria-invalid', String(!!text));
    document.getElementById('error-' + field.name).textContent = text || '';
  }
  form.addEventListener('input', (e) => {
    if (e.target.required) error(e.target, '');
    if (!button.disabled) status.replaceChildren();
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (button.disabled) return;
    const values = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    if (values._honey) return;
    const errors = validateContactFields(values);
    for (const input of fields) error(input, errors[input.name] || input.validationMessage);
    const invalid = fields.find((f) => f.getAttribute('aria-invalid') === 'true');
    if (invalid) {
      status.textContent = 'Please check the highlighted fields.';
      invalid.focus();
      return;
    }
    const fallback = () => {
      status.textContent = 'I can’t confirm submission. Your text is still here. ';
      const a = document.createElement('a');
      a.href = buildMailtoHref(values);
      a.textContent = 'Open a draft in your email app';
      status.append(a);
    };
    if (location.protocol === 'file:') return fallback();
    button.disabled = true;
    status.textContent = 'Sending your inquiry…';
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, _subject: `Portfolio inquiry · ${values.inquiryType}` }),
      });
      if (!confirmed(res.ok, await res.json())) return fallback();
      // Preserve any edits made while the request was in flight.
      if ([...new FormData(form)].every(([k, v]) => v.trim() === values[k])) form.reset();
      status.textContent = 'Thanks! FormSubmit accepted your inquiry.';
    } catch {
      fallback();
    } finally {
      clearTimeout(timer);
      button.disabled = false;
    }
  });
  form.noValidate = true;
}
function initTabs(root) {
  const list = root.querySelector('.tabs');
  const buttons = [...list.querySelectorAll('button')];
  list.setAttribute('role', 'tablist');
  function select(index) {
    buttons.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(index === i));
      tab.tabIndex = index === i ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = index !== i;
    });
  }
  buttons.forEach((tab, i) => {
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    tab.setAttribute('role', 'tab');
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (e) => {
      const n = buttons.length;
      const target = { ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1 }[e.key];
      if (target === undefined) return;
      e.preventDefault();
      select(target);
      buttons[target].focus();
    });
  });
  select(0);
  list.hidden = false;
}
function initFilters() {
  const filters = document.querySelector('.filters');
  if (!filters) return;
  const cards = [...document.querySelectorAll('[data-project-categories]')];
  const controls = filters.querySelectorAll('button');
  function show(filter) {
    controls.forEach((b) => b.setAttribute('aria-pressed', String(filter === b.dataset.filter)));
    cards.forEach(
      (c) => (c.hidden = filter !== 'all' && !c.dataset.projectCategories.split(',').includes(filter)),
    );
    document.querySelector('#count').textContent = cards.filter((c) => !c.hidden).length + ' projects shown';
  }
  controls.forEach((b) => b.addEventListener('click', () => show(b.dataset.filter)));
  // Capability links and bookmarks must still work when a filter hides the target.
  function revealTarget() {
    const target = cards.find((card) => '#' + card.id === location.hash);
    if (target?.hidden) {
      show('all');
      target.scrollIntoView({ block: 'start' });
    }
  }
  show('featured');
  revealTarget();
  window.addEventListener('hashchange', revealTarget);
  document.querySelectorAll('a[href^="#project-"]').forEach((a) => {
    a.addEventListener('click', () => {
      if (a.hash === location.hash) revealTarget();
    });
  });
  filters.hidden = false;
}
function initDialogs() {
  if (!window.HTMLDialogElement?.prototype.showModal) return;
  const preview = document.querySelector('#preview-modal');
  const frame = document.querySelector('#image-frame');
  const zoom = document.querySelector('#zoom');
  function setZoom(enabled) {
    frame.classList.toggle('zoomed', enabled);
    zoom.setAttribute('aria-pressed', String(enabled));
    frame.scrollTo(0, 0);
  }
  zoom.onclick = () => {
    setZoom(!frame.classList.contains('zoomed'));
    if (frame.classList.contains('zoomed')) frame.focus();
  };
  const project = document.querySelector('#project-modal');
  for (const dialog of document.querySelectorAll('dialog')) {
    dialog.querySelector('[autofocus]').onclick = () => dialog.close();
    dialog.onclick = (e) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        dialog.close();
    };
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-expand]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    preview.querySelector('a').href = a.href;
    const image = preview.querySelector('img');
    image.alt = a.querySelector('img').alt;
    image.src = a.href;
    setZoom(false);
    preview.showModal();
  });
  for (const trigger of document.querySelectorAll('.project-info summary')) {
    // Leave the native disclosure usable until dialog support is available.
    const button = document.createElement('button');
    button.className = 'link';
    button.setAttribute('aria-haspopup', 'dialog');
    button.append(...trigger.childNodes);
    const card = trigger.closest('article');
    const info = trigger.nextElementSibling;
    trigger.parentElement.replaceWith(button);
    button.onclick = () => {
      project.querySelector('h2').textContent = card.querySelector('h3').textContent;
      project
        .querySelector('.project-body')
        .replaceChildren(
          card.querySelector('.preview').cloneNode(true),
          card.querySelector('p').cloneNode(true),
          info,
        );
      project.showModal();
      project.scrollTop = 0;
    };
  }
}
if (typeof document !== 'undefined') {
  initThemeToggle();
  initMobileNav();
  initContactForm();
  initHeroWorkspace();
  document.querySelectorAll('[data-tabs]').forEach(initTabs);
  initFilters();
  initDialogs();
  initScrollAnimations();
}
