// Portfolio Dossier — Vanilla JS Module
// Theme, Scroll Spy, Reveals, Signal Count-Up, Marker Pulse

(function() {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');

  // ============================================
  // THEME MANAGEMENT
  // ============================================
  const themeToggle = document.querySelector('.theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function getStoredTheme() {
    return localStorage.getItem('theme');
  }

  function setTheme(theme) {
    root.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    updateToggleAria(theme);
  }

  function updateToggleAria(theme) {
    if (themeToggle) {
      const isDark = theme === 'dark';
      themeToggle.setAttribute('aria-pressed', isDark);
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
  }

  function toggleTheme() {
    const current = root.dataset.theme;
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
  }

  // Initialize theme (inline script in head handles initial paint)
  // This ensures toggle ARIA is correct on load
  updateToggleAria(root.dataset.theme || (prefersDark.matches ? 'dark' : 'light'));

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // ============================================
  // SCROLL SPY (ACTIVE NAV)
  // ============================================
  const sectionLinks = Array.from(document.querySelectorAll('[data-section]'));
  const menuCurrent = document.querySelector('[data-nav-current]');
  const sections = sectionLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  function setActiveSection(sectionId) {
    let activeLabel = '';
    sectionLinks.forEach((link) => {
      const isActive = link.dataset.section === sectionId;
      if (isActive) {
        link.setAttribute('aria-current', 'true');
        activeLabel = link.textContent.trim();
      } else {
        link.removeAttribute('aria-current');
      }
    });
    if (menuCurrent && activeLabel) {
      menuCurrent.textContent = activeLabel;
    }
  }

  sectionLinks.forEach((link) => {
    link.addEventListener('click', () => {
      setActiveSection(link.dataset.section);
    });
  });

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, {
      rootMargin: '-25% 0px -65% 0px',
      threshold: 0
    });

    sections.forEach((section) => sectionObserver.observe(section));
  } else {
    const updateSectionFromScroll = () => {
      const marker = window.scrollY + 140;
      const currentSection = sections.reduce((current, section) => (
        section.offsetTop <= marker ? section : current
      ), sections[0]);
      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', updateSectionFromScroll, { passive: true });
    updateSectionFromScroll();
  }

  // ============================================
  // MOBILE SECTION MENU
  // ============================================
  const railNav = document.getElementById('rail-nav');
  const menuToggle = document.querySelector('.rail-menu-toggle');
  const desktopNavQuery = window.matchMedia('(min-width: 761px)');

  function setMenuOpen(isOpen) {
    if (!railNav || !menuToggle) return;
    railNav.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  }

  if (railNav && menuToggle) {
    menuToggle.addEventListener('click', () => {
      setMenuOpen(!railNav.classList.contains('is-open'));
    });

    railNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && railNav.classList.contains('is-open')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    desktopNavQuery.addEventListener?.('change', (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    });
  }

  // ============================================
  // REVEAL ON SCROLL
  // ============================================
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  function revealAll() {
    revealElements.forEach((element) => element.classList.add('is-revealed'));
  }

  function observeReveals() {
    if (reducedMotionQuery.matches || !('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    }, {
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.08
    });

    revealElements.forEach((element) => revealObserver.observe(element));
  }

  observeReveals();

  reducedMotionQuery.addEventListener?.('change', () => {
    if (reducedMotionQuery.matches) {
      revealAll();
    } else {
      revealElements.forEach((element) => element.classList.remove('is-revealed'));
      observeReveals();
    }
  });

  // ============================================
  // SIGNAL METRIC COUNT-UP
  // ============================================
  const signalStrip = document.querySelector('.signal-strip');
  const signalValues = signalStrip ? Array.from(signalStrip.querySelectorAll('.signal strong')) : [];

  function animateCountUp(element, target) {
    const duration = 1000;
    const start = performance.now();
    const isDecimal = target.includes('.');
    const targetNum = parseFloat(target);

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const current = targetNum * eased;
      element.textContent = isDecimal ? current.toFixed(1) : Math.round(current);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        element.textContent = target;
      }
    }

    requestAnimationFrame(tick);
  }

  function initSignalCountUp() {
    if (!signalStrip || reducedMotionQuery.matches) {
      // Reduced motion: show final values immediately
      signalValues.forEach((el) => {
        el.textContent = el.dataset.value || el.textContent;
      });
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        signalValues.forEach((el, i) => {
          const target = el.dataset.value || el.textContent;
          setTimeout(() => animateCountUp(el, target), i * 100);
        });
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -20% 0px', threshold: 0.1 });

    observer.observe(signalStrip);
  }

  // ============================================
  // EXPERIENCE MARKER PULSE
  // ============================================
  const experienceEntries = Array.from(document.querySelectorAll('.experience-entry'));

  function initMarkerPulse() {
    if (reducedMotionQuery.matches) return;

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const marker = entry.target.querySelector('.entry-marker');
        if (marker) {
          marker.classList.add('pulse');
          setTimeout(() => marker.classList.remove('pulse'), 600);
        }
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -30% 0px', threshold: 0.1 });

    experienceEntries.forEach((entry) => observer.observe(entry));
  }

  // ============================================
  // INITIALIZATION
  // ============================================
  document.addEventListener('DOMContentLoaded', () => {
    initSignalCountUp();
    initMarkerPulse();
  });

})();