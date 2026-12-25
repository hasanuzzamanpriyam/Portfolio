// Hasanuzzaman Priyam — Portfolio (modern dark redesign)
// Theme toggle, mobile menu, header state, scroll-spy, reveal-on-scroll, stat count-up.
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Theme — dark by default, remembered after toggle */
  var toggle = document.querySelector('.theme-toggle');
  function syncToggle() {
    if (!toggle) return;
    var dark = root.dataset.theme === 'dark';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('portfolio-theme-v2', next); } catch (e) {}
      syncToggle();
    });
  }
  syncToggle();

  /* Mobile menu */
  var menuBtn = document.querySelector('.menu-toggle');
  var nav = document.getElementById('main-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
        var check = document.getElementById('menu-check');
        if (check) check.checked = false;
      }
    });
  }

  /* Header shadow after scrolling */
  var header = document.getElementById('site-header');
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Scroll-spy */
  var links = Array.prototype.slice.call(document.querySelectorAll('.main-nav a[data-section]'));
  var sections = links.map(function (l) { return document.getElementById(l.dataset.section); }).filter(Boolean);
  function setActive(id) {
    links.forEach(function (l) {
      if (l.dataset.section === id) l.setAttribute('aria-current', 'true');
      else l.removeAttribute('aria-current');
    });
  }
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: '-30% 0px -60% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll('.reveal');
  if (reduced.matches || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-revealed'); });
  } else {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-revealed'); ro.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    revealEls.forEach(function (el) { ro.observe(el); });
  }

  /* Stat count-up (99.9% / 35% / 500+) */
  var stats = document.querySelectorAll('.signal strong[data-value]');
  function animateStat(el) {
    var target = parseFloat(el.dataset.value);
    var suffix = el.textContent.replace(/[\d.]/g, '');
    var decimals = (el.dataset.value.split('.')[1] || '').length;
    if (reduced.matches) return;
    var start = null, dur = 1300;
    function frame(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if ('IntersectionObserver' in window && stats.length) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateStat(en.target); so.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    stats.forEach(function (el) { so.observe(el); });
  }
})();
