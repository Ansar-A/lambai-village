/* ============================================================
   pages/tentang_desa.js — JS khusus halaman Tentang Desa
   Hanya berisi logika HALAMAN INI. Komponen global (sidebar,
   toolbar, scroll, dll) sudah ada di script.js
   ============================================================ */
(function () {
  'use strict';

  /* ── Tab Switcher ── */
  function initTabs() {
    var tabs   = document.querySelectorAll('.td-tab');
    var panels = document.querySelectorAll('.td-panel');
    if (!tabs.length) return;

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = this.dataset.tab;

        tabs.forEach(function (t) { t.classList.remove('active'); });
        panels.forEach(function (p) { p.classList.remove('active'); });

        this.classList.add('active');
        var panel = document.getElementById('panel-' + target);
        if (panel) {
          panel.classList.add('active');
          /* animasi masuk */
          panel.style.opacity = '0';
          panel.style.transform = 'translateY(10px)';
          requestAnimationFrame(function () {
            panel.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
            panel.style.opacity = '1';
            panel.style.transform = 'translateY(0)';
          });
        }
      });
    });
  }

  /* ── Animasi angka counter (reuse pattern dari stat-counters.js) ── */
  function animateCounter(el) {
    var target = parseInt(el.dataset.target, 10);
    if (isNaN(target)) return;
    var duration = 1600;
    var start    = performance.now();
    function step(now) {
      var progress = Math.min((now - start) / duration, 1);
      var ease     = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(ease * target).toLocaleString('id-ID');
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString('id-ID');
    }
    requestAnimationFrame(step);
  }

  function initCounters() {
    var counters = document.querySelectorAll('.td-counter');
    if (!counters.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { observer.observe(c); });
  }

  /* ── Animasi fade-in saat scroll ── */
  function initFadeIn() {
    var items = document.querySelectorAll('.td-fi');
    if (!items.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('td-fi--visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ── Timeline item animasi staggered ── */
  function initTimeline() {
    var items = document.querySelectorAll('.td-tl-item');
    if (!items.length) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('td-tl--visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach(function (el) { observer.observe(el); });
  }

  /* ── Init semua ── */
  document.addEventListener('DOMContentLoaded', function () {
    initTabs();
    initCounters();
    initFadeIn();
    initTimeline();
  });

})();

