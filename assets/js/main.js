(function () {
  'use strict';

  const root = document.documentElement;
  const body = document.body;

  const themeToggle = document.querySelector('[data-theme-toggle]');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const THEME_COLORS = { light: '#f7f7f5', dark: '#0a0a0a' };

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (metaTheme) metaTheme.setAttribute('content', THEME_COLORS[theme] || THEME_COLORS.light);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'
      );
    }
  }

  applyTheme(root.getAttribute('data-theme') || 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  }

  const nav = document.getElementById('nav');

  function onScroll() {
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const menuToggle = document.querySelector('[data-menu-toggle]');
  const menu = document.getElementById('menu');
  const menuLinks = menu ? menu.querySelectorAll('a') : [];

  function openMenu() {
    if (!menu || !menuToggle) return;
    menu.dataset.open = 'true';
    menu.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Fechar menu');
    body.classList.add('no-scroll');
    if (menuLinks.length) menuLinks[0].focus({ preventScroll: true });
  }

  function closeMenu(restoreFocus) {
    if (!menu || !menuToggle) return;
    menu.dataset.open = 'false';
    menu.setAttribute('aria-hidden', 'true');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    body.classList.remove('no-scroll');
    if (restoreFocus) menuToggle.focus({ preventScroll: true });
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      isOpen ? closeMenu(true) : openMenu();
    });
  }

  menuLinks.forEach(function (link) {
    link.addEventListener('click', function () { closeMenu(false); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu && menu.dataset.open === 'true') {
      closeMenu(true);
    }
  });

  const mq = window.matchMedia('(min-width: 821px)');
  mq.addEventListener('change', function (e) {
    if (e.matches) closeMenu(false);
  });

  const clock = document.querySelector('[data-clock]');
  if (clock) {
    const fmt = new Intl.DateTimeFormat('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/Sao_Paulo'
    });
    const tick = function () { clock.textContent = fmt.format(new Date()); };
    tick();
    setInterval(tick, 15000);
  }

  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const items = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );

    items.forEach(function (el) {
      const siblings = Array.prototype.slice.call(
        el.parentElement.querySelectorAll(':scope > .reveal')
      );
      const index = siblings.indexOf(el);
      el.style.transitionDelay = Math.min(index, 6) * 70 + 'ms';
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();