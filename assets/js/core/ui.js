'use strict';

(function () {
  const StudyHub = window.StudyHub = window.StudyHub || {};
  const { $, $$ } = StudyHub.utils;

  const root = document.documentElement;
  const siteHeader = $('#siteHeader');
  const menuToggle = $('#menuToggle');
  const themeToggle = $('#themeToggle');
  const themeMeta = $('meta[name="theme-color"]');
  const yearEl = $('#year');

  function applyThemeLabel() {
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', isDark ? 'Включить светлую тему' : 'Включить тёмную тему');
      themeToggle.setAttribute('title', isDark ? 'Светлая тема' : 'Тёмная тема');
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#121821' : '#f6f2ea');
    }
  }

  applyThemeLabel();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('polka-theme', next);
      } catch (error) {
        /* Theme choice is a convenience; the page stays usable without storage. */
      }
      applyThemeLabel();
    });
  }

  function closeMenu() {
    if (!siteHeader) return;
    siteHeader.classList.remove('nav-open');
    if (menuToggle) {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Открыть меню');
    }
  }

  if (menuToggle && siteHeader) {
    menuToggle.addEventListener('click', () => {
      const willOpen = !siteHeader.classList.contains('nav-open');
      siteHeader.classList.toggle('nav-open', willOpen);
      menuToggle.setAttribute('aria-expanded', String(willOpen));
      menuToggle.setAttribute('aria-label', willOpen ? 'Закрыть меню' : 'Открыть меню');
    });
  }

  $$('#mainNav a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (siteHeader && !siteHeader.contains(event.target)) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 940) closeMenu();
  });

  const sections = $$('main section[data-section]');
  const navLinks = $$('[data-nav]');
  let scrollScheduled = false;

  function updateOnScroll() {
    scrollScheduled = false;
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', window.scrollY > 8);
    if (!sections.length) return;

    const probe = window.scrollY + window.innerHeight * 0.32;
    let current = '';
    sections.forEach((section) => {
      if (section.offsetTop <= probe) current = section.dataset.section;
    });
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
      current = sections[sections.length - 1].dataset.section;
    }
    navLinks.forEach((link) => {
      const active = link.dataset.nav === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('scroll', () => {
    if (!scrollScheduled) {
      scrollScheduled = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });

  updateOnScroll();

  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  StudyHub.ui = { closeMenu, updateOnScroll };
})();
