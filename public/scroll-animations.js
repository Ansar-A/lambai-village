/* ============================================================
   scroll-animations.js — GSAP ScrollTrigger
   Desa Lambai v6.0 — Scale + Fade per section
   ============================================================ */
(function () {
  'use strict';

  function init() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
      setTimeout(init, 80); return;
    }
    gsap.registerPlugin(ScrollTrigger);
    gsap.ticker.lagSmoothing(0);

    var CARD_SEL =
      '.lcard, .ncard, .scard, .pcard, ' +
      '.lk-card, .lk-card-hero, .lk-card-sm, .lk-card-row, ' +
      '.td-info-card, .td-official-card, .td-val-card, .td-vm-card, ' +
      '.sp-kadus-card, .pd-agri-card, .pd-umkm-card, .pd-wisata-card, ' +
      '.pm-fas-card, .pa-form-card, .pa-info-card, .pa-recent-card';

    /* ── 1. SECTION — Scale + Fade ──
       Section container masuk sebagai satu unit:
       scale 0.94 → 1, opacity 0 → 1, y 30 → 0
       Aman: transform hanya pada wrapper, tidak menyentuh
       position:fixed element (sidebar, loader sudah di luar .sec)
    ── */
    gsap.utils.toArray('.sec, .sec-alt, .stats-sec').forEach(function (sec) {
      /* Set initial state — tidak pakai fromTo langsung agar
         elemen tidak "hilang" sebelum trigger */
      gsap.set(sec, { opacity: 0, scale: 0.94, y: 30, transformOrigin: 'center 60%' });

      ScrollTrigger.create({
        trigger: sec,
        start: 'top 82%',
        once: true,
        onEnter: function () {
          gsap.to(sec, {
            opacity: 1,
            scale: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
          });

          /* Setelah section masuk, stagger elemen di dalamnya */
          var head  = sec.querySelector('.sec-head');
          var cards = Array.from(sec.querySelectorAll(CARD_SEL)).filter(function(el, idx, arr) {
            return arr.indexOf(el) === idx;
          });
          var extras = Array.from(sec.querySelectorAll(
            '.sec-cta, .lk-bumdes-strip, .lapak-see-all, .lapak-cta'
          )).filter(function(el) { return !el.closest(CARD_SEL); });

          if (head) {
            gsap.fromTo(head,
              { opacity: 0, y: 18, scale: 0.97 },
              { opacity: 1, y: 0, scale: 1, duration: 0.60, ease: 'power3.out', delay: 0.10 }
            );
          }
          if (cards.length) {
            gsap.fromTo(cards,
              { opacity: 0, y: 22, scale: 0.96 },
              { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'power3.out',
                stagger: { each: 0.05, from: 'start' }, delay: 0.20 }
            );
          }
          if (extras.length) {
            gsap.fromTo(extras,
              { opacity: 0, y: 14 },
              { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out',
                stagger: 0.04, delay: 0.35 }
            );
          }
        }
      });
    });

    /* ── 2. HERO ENTRANCE ── */
    var heroLeft = document.querySelectorAll(
      '.hero-kicker, .hero-title, .hero-typewriter-wrap, .hero-sub, .hero-ctas'
    );
    if (heroLeft.length) {
      gsap.fromTo(heroLeft,
        { opacity: 0, y: 24, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.80, ease: 'power3.out', stagger: 0.12, delay: 0.25 }
      );
    }
    var heroRight = document.querySelectorAll(
      '.svc-notif, .svc-card--main, .svc-card--kependudukan, .svc-card--aduan, .svc-card--lapak'
    );
    if (heroRight.length) {
      gsap.fromTo(heroRight,
        { opacity: 0, y: 32, scale: 0.93 },
        { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'power3.out',
          stagger: 0.08, delay: 0.55 }
      );
    }
    var pills = document.querySelectorAll('.hero-pills .pill, .hero-pills .pill-sep');
    if (pills.length) {
      gsap.fromTo(pills,
        { opacity: 0, scale: 0.90 },
        { opacity: 1, scale: 1, duration: 0.40, ease: 'back.out(1.4)', stagger: 0.04, delay: 0.85 }
      );
    }

    /* ── 3. SCRUB — sec-head parallax ── */
    gsap.utils.toArray('.sec-head').forEach(function (head) {
      gsap.to(head, {
        y: -24, ease: 'none',
        scrollTrigger: {
          trigger: head.closest('.sec, .sec-alt, .stats-sec'),
          start: 'top bottom', end: 'bottom top', scrub: 1.2,
        }
      });
    });

    /* ── 4. SCRUB — cards float ── */
    gsap.utils.toArray('.sec, .sec-alt, .stats-sec').forEach(function (sec) {
      var cards = sec.querySelectorAll('.lcard, .ncard, .scard, .pcard, .lk-card, .td-val-card');
      if (!cards.length) return;
      gsap.to(cards, {
        y: -14, ease: 'none',
        scrollTrigger: {
          trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 1.8,
        }
      });
    });

    /* ── 5. SCRUB — sec-label slide kiri ── */
    gsap.utils.toArray('.sec-label').forEach(function (label) {
      gsap.fromTo(label,
        { x: -16, opacity: 0 },
        { x: 0, opacity: 1, ease: 'none',
          scrollTrigger: {
            trigger: label.closest('.sec, .sec-alt, .stats-sec'),
            start: 'top 88%', end: 'top 60%', scrub: 0.8,
          }
        }
      );
    });

    /* ── 6. STATS COUNTER ── */
    gsap.utils.toArray('.scard-val').forEach(function (el) {
      var target = parseInt(el.dataset.target || '0', 10);
      if (!target) return;
      el.textContent = '0';
      var obj = { val: 0 };
      gsap.to(obj, {
        val: target, duration: 1.6, ease: 'power2.out',
        onUpdate: function () {
          el.textContent = Math.round(obj.val).toLocaleString('id-ID');
        },
        scrollTrigger: { trigger: el, start: 'top 88%', once: true, toggleActions: 'play none none none' }
      });
    });

    console.log('[Desa Lambai] GSAP ScrollTrigger v6.0 — Scale+Fade ready ✓');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());