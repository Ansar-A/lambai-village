/* ============================================================
   Custom overlay scrollbar — thumb only, no track background
   ============================================================ */
(function () {
  const thumb = document.getElementById('customScrollThumb');
  if (!thumb) return;

  let hideTimer = null;

  function update() {
    const doc  = document.documentElement;
    const winH = window.innerHeight;
    const docH = doc.scrollHeight;
    const scrollY = window.scrollY;

    if (docH <= winH) return;

    const thumbH  = Math.max(40, (winH / docH) * winH);
    const maxTop  = winH - thumbH;
    const top     = (scrollY / (docH - winH)) * maxTop;

    thumb.style.height = thumbH + 'px';
    thumb.style.top    = top + 'px';

    // Show
    thumb.classList.add('visible');
    thumb.classList.remove('fading');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      thumb.classList.add('fading');
      thumb.classList.remove('visible');
    }, 1200);
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
})();


// ── Topnav scroll effect ──
(function() {
  const nav = document.getElementById('topnav');
  if (!nav) return;
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active link highlight
  const links = nav.querySelectorAll('.topnav-link');
  const sections = ['home','layanan','berita','lapak','statistik','potensi','galeri','peta','kontak'];
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 100) cur = id;
    });
    links.forEach(l => {
      l.classList.toggle('topnav-link--active',
        l.getAttribute('href') === '#' + cur);
    });
  }, { passive: true });

  // Hamburger
  const ham = document.getElementById('topnavHamburger');
  const mob = document.getElementById('topnavMobile');
  if (ham && mob) {
    ham.addEventListener('click', () => mob.classList.toggle('open'));
    mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mob.classList.remove('open')));
  }
})();

/* ============================================================
   core/hero.js — Hero entrance animation + typewriter cycling
   ============================================================ */
'use strict';

window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelector('.hero')?.classList.add('hero-loaded');
    setTimeout(startTypewriter, 700);
  }, 100);
});

function startTypewriter() {
  const el = document.getElementById('heroTypewriter');
  if (!el) return;

  const words = ['Desa Lambai', 'Kolaka Utara', 'Sulawesi Tenggara'];
  let wi = 0, ci = 0, deleting = false;

  function tick() {
    const word = words[wi];
    if (!deleting) {
      el.textContent = word.slice(0, ci + 1);
      ci++;
      if (ci === word.length) {
        deleting = true;
        setTimeout(tick, 2200);
        return;
      }
      setTimeout(tick, 80 + Math.random() * 40);
    } else {
      el.textContent = word.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
        setTimeout(tick, 380);
        return;
      }
      setTimeout(tick, 45 + Math.random() * 20);
    }
  }
  tick();
}
/* ============================================================
   core/scroll-progress.js — Top progress bar update on scroll
   ============================================================ */
'use strict';

(function () {
  const bar = document.getElementById('scrollBar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
  }, { passive: true });
})();
/* ============================================================
   core/animations.js — Zoom-in scroll entrance (IntersectionObserver)
   Tambahkan class .fi-in ke elemen yang ingin animasi masuk.
   Class .vis ditambahkan otomatis saat elemen masuk viewport.
   ============================================================ */
'use strict';

(function () {
  const items = document.querySelectorAll('.fi-in');
  if (!items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      // Temukan container grid untuk stagger delay
      const grid = entry.target.closest(
        '.layanan-grid,.news-grid,.stats-grid,.pot-grid,' +
        '.gal-grid,.sec-head,.kontak-layout,.footer-grid,.news-hero'
      ) || entry.target.parentElement;

      const siblings = [...grid.querySelectorAll('.fi-in:not(.vis)')];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('vis'), Math.min(idx * 80, 400));
      io.unobserve(entry.target);
    });
  }, { threshold: 0.07, rootMargin: '0px 0px -20px 0px' });

  items.forEach(el => io.observe(el));
})();
/* ============================================================
   core/smooth-scroll.js — Smooth scroll (via sidebar click only)
   Tidak ada auto-snap. Scroll bebas sepenuhnya.
   Sidebar active state diupdate otomatis berdasarkan posisi scroll.
   ============================================================ */
'use strict';

(function () {
  const sections = [...document.querySelectorAll('section[id]')];
  if (!sections.length) return;

  /* Update sidebar active state saat scroll */
  function updateActive() {
    let cur = '';
    const mid = window.scrollY + window.innerHeight * 0.4;
    sections.forEach(s => {
      if (s.offsetTop <= mid) cur = s.id;
    });
    document.querySelectorAll('.sb-btn[data-href]').forEach(btn => {
      btn.classList.toggle('sb-active', btn.dataset.href === '#' + cur);
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });

  /* Global SmoothNav — dipanggil dari sidebar dan back-to-top */
  window.SmoothNav = {
    goTo(el) {
      window.scrollTo({ top: el.offsetTop, behavior: 'smooth' });
    }
  };
})();
/* ============================================================
   components/topnav-utils.js — Topnav utility buttons
   Theme toggle (moon/sun) + Language toggle (ID/EN)
   ============================================================ */
'use strict';

(function () {
  const btnTheme = document.getElementById('ftTheme');
  const btnLang  = document.getElementById('ftLang');

  /* ── Theme toggle: moon ↔ sun ── */
  let isDark = true;
  btnTheme?.addEventListener('click', () => {
    isDark = !isDark;
    const moon = btnTheme.querySelector('.ft-icon-moon');
    const sun  = btnTheme.querySelector('.ft-icon-sun');
    if (isDark) {
      moon.style.display = '';
      sun.style.display  = 'none';
      btnTheme.dataset.tooltip = 'Mode Gelap';
    } else {
      moon.style.display = 'none';
      sun.style.display  = '';
      btnTheme.dataset.tooltip = 'Mode Terang';
    }
  });

  /* ── Language toggle: ID ↔ EN ── */
  let isID = true;
  btnLang?.addEventListener('click', () => {
    isID = !isID;
    const lbl = btnLang.querySelector('.topnav-util-label');
    if (lbl) lbl.textContent = isID ? 'ID' : 'EN';
    btnLang.dataset.tooltip = isID ? 'Bahasa Indonesia' : 'English';
  });
})();
/* ============================================================
   components/scroll-hint.js — Floating "Gulir ke bawah" hint
   Muncul 1.5s setelah load, hilang saat scroll 30% hero terlewati.
   ============================================================ */
'use strict';

(function () {
  const hint   = document.getElementById('scrollHint');
  if (!hint) return;
  const heroEl = document.getElementById('home');

  setTimeout(() => hint.classList.add('sh-visible'), 1500);

  window.addEventListener('scroll', () => {
    const heroBottom = heroEl
      ? heroEl.offsetTop + heroEl.offsetHeight
      : window.innerHeight;

    if (window.scrollY > heroBottom * 0.3) {
      hint.classList.remove('sh-visible');
      hint.classList.add('sh-hidden');
    } else {
      hint.classList.add('sh-visible');
      hint.classList.remove('sh-hidden');
    }
  }, { passive: true });
})();
/* ============================================================
   components/sidebar.js — Sidebar pill: tooltip, dropdown, mobile toggle
   Cross-page navigation: jika #id tidak ada di halaman ini,
   redirect ke index.html#id
   ============================================================ */
'use strict';

(function () {
  var sidebar   = document.getElementById('sidebar');
  var overlay   = document.getElementById('sbOverlay');
  var tooltip   = document.getElementById('sbTooltip');
  var mobToggle = document.getElementById('mobToggle');
  var buttons   = document.querySelectorAll('.sb-btn');
  if (!sidebar) return;

  var openDrop = null, tipTimer = null;

  /* ── Deteksi apakah sedang di index.html ── */
  var path    = window.location.pathname;
  var isIndex = path.endsWith('index.html') ||
                path.endsWith('/') ||
                path.endsWith('/public/') ||
                path === '';

  /* ── Helper: navigasi ke anchor, cross-page jika perlu ── */
  function navigateTo(hash) {
    if (!hash || !hash.startsWith('#')) return;

    if (isIndex) {
      /* Sedang di index — cari elemen dan scroll */
      var el = document.querySelector(hash);
      if (el) {
        window.SmoothNav
          ? window.SmoothNav.goTo(el)
          : el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      /* Halaman lain — loader ditangani oleh loader.js di halaman tujuan */
      if (typeof window.showLoaderAndNavigate === 'function') {
        window.showLoaderAndNavigate('index.html' + hash);
      } else {
        window.location.href = 'index.html' + hash;
      }
    }
  }

  /* ── Tooltip ── */
  function showTip(btn) {
    if (window.innerWidth <= 900) return;
    var label = btn.dataset.tip; if (!label) return;
    clearTimeout(tipTimer);
    var sbR = sidebar.getBoundingClientRect(), r = btn.getBoundingClientRect();
    tooltip.textContent = label;
    tooltip.style.left = (sbR.right + 12) + 'px';
    tooltip.style.top  = '0px';
    tooltip.classList.add('show');
    requestAnimationFrame(function () {
      tooltip.style.top = (r.top + r.height / 2 - tooltip.offsetHeight / 2) + 'px';
    });
  }
  function hideTip() {
    tipTimer = setTimeout(function () { tooltip.classList.remove('show'); }, 80);
  }

  /* ── Dropdown ── */
  function openDropdown(btn, dropId) {
    if (openDrop === dropId) { closeAll(); return; }
    closeAll(false);
    var drop = document.getElementById(dropId); if (!drop) return;
    openDrop = dropId; btn.classList.add('sb-drop-open');
    if (window.innerWidth > 900) {
      var sbR  = sidebar.getBoundingClientRect();
      var btnR = btn.getBoundingClientRect();
      var dh   = drop.scrollHeight || 280;
      drop.style.left = (sbR.right + 12) + 'px';
      drop.style.top  = Math.max(12, Math.min(
        btnR.top + btnR.height / 2 - dh / 2,
        window.innerHeight - dh - 12
      )) + 'px';
    }
    drop.classList.add('open');
    overlay.classList.add('active');
  }

  function closeAll(clearBtn) {
    if (clearBtn === undefined) clearBtn = true;
    if (openDrop) {
      var d = document.getElementById(openDrop);
      if (d) d.classList.remove('open');
    }
    openDrop = null;
    if (clearBtn) {
      document.querySelectorAll('.sb-drop-open').forEach(function (b) {
        b.classList.remove('sb-drop-open');
      });
    }
    overlay.classList.remove('active');
  }

  /* ── Button events ── */
  buttons.forEach(function (btn) {
    btn.addEventListener('mouseenter', function () { showTip(btn); });
    btn.addEventListener('mouseleave', function () {
      hideTip();
      /* Magnetic — reset */
      btn.style.transform = '';
    });
    /* Magnetic hover */
    btn.addEventListener('mousemove', function (e) {
      if (window.innerWidth <= 900) return;
      var r = btn.getBoundingClientRect();
      var x = (e.clientX - r.left - r.width  / 2) * 0.30;
      var y = (e.clientY - r.top  - r.height / 2) * 0.30;
      btn.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(1.10)';
    });
    /* Ripple click */
    btn.addEventListener('click', function (e) {
      var r    = btn.getBoundingClientRect();
      var size = Math.max(r.width, r.height) * 2.4;
      var rip  = document.createElement('span');
      rip.style.cssText = [
        'position:absolute','border-radius:50%','pointer-events:none',
        'width:' + size + 'px','height:' + size + 'px',
        'left:' + (e.clientX - r.left - size / 2) + 'px',
        'top:'  + (e.clientY - r.top  - size / 2) + 'px',
        'background:rgba(0,196,238,0.22)',
        'transform:scale(0)',
        'animation:sb-ripple .55s cubic-bezier(.22,1,.36,1) forwards',
        'z-index:10'
      ].join(';');
      btn.appendChild(rip);
      setTimeout(function () { rip.remove(); }, 600);
      /* Original click logic */
      var href   = btn.dataset.href;
      var dropId = btn.dataset.drop;
      if (dropId) { openDropdown(btn, dropId); return; }
      if (href) {
        closeAll();
        if (window.innerWidth <= 900) sidebar.classList.remove('mob-open');
        navigateTo(href);
      }
    });
  });

  /* ── Dropdown item clicks ── */
  document.querySelectorAll('.sbd-item').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href');
      if (!href) return;
      e.preventDefault();
      closeAll();
      if (window.innerWidth <= 900) sidebar.classList.remove('mob-open');
      if (href.startsWith('#')) {
        navigateTo(href);
      } else {
        /* Halaman lain — tampilkan loader */
        if (typeof window.showLoaderAndNavigate === 'function') {
          window.showLoaderAndNavigate(href);
        } else {
          window.location.href = href;
        }
      }
    });
  });

  /* ── Overlay click ── */
  overlay.addEventListener('click', closeAll);

  /* ── Mobile toggle ── */
  if (mobToggle) {
    mobToggle.addEventListener('click', function () {
      sidebar.classList.toggle('mob-open'); closeAll();
      var isOpen = sidebar.classList.contains('mob-open');
      mobToggle.innerHTML = isOpen
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    });
  }

  /* ── Keyboard: Escape ── */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeAll(); sidebar.classList.remove('mob-open'); }
  });

  /* ── Auto-scroll saat index.html dimuat dengan hash (dari redirect) ── */
  if (isIndex && window.location.hash) {
    var hashEl = document.querySelector(window.location.hash);
    if (hashEl) {
      setTimeout(function () {
        window.SmoothNav
          ? window.SmoothNav.goTo(hashEl)
          : hashEl.scrollIntoView({ behavior: 'smooth' });
      }, 350);
    }
  }

})();



/* ============================================================
   components/gallery.js — Gallery lightbox
   Click to open, keyboard arrows/Escape to navigate/close.
   ============================================================ */
'use strict';

(function () {
  const items = document.querySelectorAll('.gi');
  const lb    = document.getElementById('lb');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  const lbX   = document.getElementById('lbX');
  const lbP   = document.getElementById('lbP');
  const lbN   = document.getElementById('lbN');
  if (!lb || !items.length) return;

  /* Collect background + caption data from each gallery item */
  const data = [...items].map(item => ({
    bg:      getComputedStyle(item.querySelector('.gi-img')).background,
    caption: item.dataset.caption || '',
  }));
  let cur = 0;

  function show(i) {
    cur = ((i % data.length) + data.length) % data.length;
    lbImg.style.cssText = `background:${data[cur].bg};width:58vw;height:55vh;border-radius:14px;border:1px solid rgba(180,160,120,0.15)`;
    lbCap.textContent = data[cur].caption;
  }

  function open(i) {
    cur = i; show(i);
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }

  items.forEach((item, i) => item.addEventListener('click', () => open(i)));
  lbX.addEventListener('click', close);
  lbP.addEventListener('click', () => show(cur - 1));
  lbN.addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
})();
/* ============================================================
   components/contact-form.js — Kontak form validation + submit feedback
   ============================================================ */
'use strict';

(function () {
  const form = document.getElementById('cForm');
  const ok   = document.getElementById('fOk');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('fn');
    const mail = document.getElementById('fe');
    const msg  = document.getElementById('fm');
    let valid  = true;

    /* Reset borders */
    [name, mail, msg].forEach(f => { f.style.borderColor = ''; });

    /* Required validation */
    [name, mail, msg].forEach(f => {
      if (!f.value.trim()) { f.style.borderColor = '#C85040'; valid = false; }
    });

    /* Email format validation */
    if (mail.value && !/\S+@\S+\.\S+/.test(mail.value)) {
      mail.style.borderColor = '#C85040'; valid = false;
    }

    if (!valid) return;

    /* Simulate sending */
    const btn  = form.querySelector('.btn-submit');
    const orig = btn.innerHTML;
    btn.innerHTML = '⏳ Mengirim...';
    btn.disabled  = true;

    setTimeout(() => {
      btn.innerHTML = orig;
      btn.disabled  = false;
      form.reset();
      ok.classList.add('show');
      setTimeout(() => ok.classList.remove('show'), 6000);
    }, 1600);
  });

  /* Clear error border on input */
  form.querySelectorAll('input, select, textarea').forEach(f => {
    f.addEventListener('input', () => { f.style.borderColor = ''; });
  });
})();
/* ============================================================
   components/back-to-top.js — Back to top button
   Muncul setelah scroll 400px, smooth scroll ke #home.
   ============================================================ */
'use strict';

(function () {
  const btn = document.getElementById('topBtn');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    const home = document.getElementById('home');
    if (home) window.SmoothNav?.goTo(home);
  });
})();

/* ============================================================
   info-modal.js  —  Self-contained, inject HTML sendiri
   ============================================================ */
(function () {

  /* ── Data konten ── */
  var MODAL_DATA = {

    jiwa: {
      label: 'Kependudukan', title: 'Total Penduduk',
      iconColor: '#5A9E6A', iconBg: 'rgba(90,158,106,0.13)', iconBorder: 'rgba(90,158,106,0.22)',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      render: function (body) {
        body.innerHTML = [
          '<div class="im-big-num">3.247 <span>jiwa</span></div>',
          '<div class="im-stat-row">',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#7EC48E">1.658</span><span class="im-sl">Laki-laki (51,1%)</span></div>',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#50C8B8">1.589</span><span class="im-sl">Perempuan (48,9%)</span></div>',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#E0A848">896</span><span class="im-sl">Kepala Keluarga</span></div>',
          '</div>',
          '<div><div class="im-section-title">Persebaran per Dusun</div>',
          '<div class="im-bars">',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Dusun Sejahtera</span><div class="im-bar-track"><div class="im-bar-fill im-fill-green" data-pct="30"></div></div><span class="im-bar-val">974 jiwa</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Dusun Makmur</span><div class="im-bar-track"><div class="im-bar-fill im-fill-teal" data-pct="28"></div></div><span class="im-bar-val">909 jiwa</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Dusun Damai</span><div class="im-bar-track"><div class="im-bar-fill im-fill-gold" data-pct="23"></div></div><span class="im-bar-val">747 jiwa</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Dusun Harapan</span><div class="im-bar-track"><div class="im-bar-fill im-fill-coral" data-pct="19"></div></div><span class="im-bar-val">617 jiwa</span></div>',
          '</div></div>',
          '<div><div class="im-section-title">Kelompok Usia</div>',
          '<div class="im-bars">',
          '  <div class="im-bar-row"><span class="im-bar-lbl">0 – 14 tahun</span><div class="im-bar-track"><div class="im-bar-fill im-fill-blue" data-pct="29"></div></div><span class="im-bar-val">941 jiwa</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">15 – 59 tahun</span><div class="im-bar-track"><div class="im-bar-fill im-fill-green" data-pct="62"></div></div><span class="im-bar-val">2.013 jiwa</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">60+ tahun</span><div class="im-bar-track"><div class="im-bar-fill im-fill-purple" data-pct="9"></div></div><span class="im-bar-val">293 jiwa</span></div>',
          '</div></div>',
          '<div class="im-info-box">Data per semester II 2024. <strong>Pertumbuhan penduduk</strong> tercatat +1,8% dibanding periode sebelumnya, terutama di Dusun Makmur seiring pembangunan perumahan baru.</div>'
        ].join('');
      }
    },

    kk: {
      label: 'Kependudukan', title: 'Kepala Keluarga',
      iconColor: '#E0A848', iconBg: 'rgba(224,168,72,0.13)', iconBorder: 'rgba(224,168,72,0.22)',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
      render: function (body) {
        body.innerHTML = [
          '<div class="im-big-num">896 <span>KK</span></div>',
          '<div class="im-stat-row">',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#E0A848">874</span><span class="im-sl">KK Aktif</span></div>',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#50C8B8">22</span><span class="im-sl">KK Baru (2024)</span></div>',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#7EC48E">3,6</span><span class="im-sl">Rata-rata anggota</span></div>',
          '</div>',
          '<div><div class="im-section-title">Distribusi KK per Dusun</div>',
          '<div class="im-bars">',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Dusun Sejahtera</span><div class="im-bar-track"><div class="im-bar-fill im-fill-green" data-pct="31"></div></div><span class="im-bar-val">278 KK</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Dusun Makmur</span><div class="im-bar-track"><div class="im-bar-fill im-fill-teal" data-pct="27"></div></div><span class="im-bar-val">242 KK</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Dusun Damai</span><div class="im-bar-track"><div class="im-bar-fill im-fill-gold" data-pct="24"></div></div><span class="im-bar-val">215 KK</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Dusun Harapan</span><div class="im-bar-track"><div class="im-bar-fill im-fill-coral" data-pct="18"></div></div><span class="im-bar-val">161 KK</span></div>',
          '</div></div>',
          '<div><div class="im-section-title">Kategori Kesejahteraan</div>',
          '<div class="im-bars">',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Sejahtera III+</span><div class="im-bar-track"><div class="im-bar-fill im-fill-green" data-pct="42"></div></div><span class="im-bar-val">376 KK</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Sejahtera II</span><div class="im-bar-track"><div class="im-bar-fill im-fill-teal" data-pct="33"></div></div><span class="im-bar-val">296 KK</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Sejahtera I</span><div class="im-bar-track"><div class="im-bar-fill im-fill-gold" data-pct="17"></div></div><span class="im-bar-val">152 KK</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Pra-Sejahtera</span><div class="im-bar-track"><div class="im-bar-fill im-fill-coral" data-pct="8"></div></div><span class="im-bar-val">72 KK</span></div>',
          '</div></div>',
          '<div class="im-info-box">Dari 896 KK, sebanyak <strong>42% termasuk kategori sejahtera III+</strong> — meningkat 6% dari tahun sebelumnya berkat program BUMDes dan UMKM desa.</div>'
        ].join('');
      }
    },

    dusun: {
      label: 'Wilayah Administrasi', title: '4 Dusun Desa Lambai',
      iconColor: '#1A9AAA', iconBg: 'rgba(26,120,136,0.13)', iconBorder: 'rgba(26,120,136,0.22)',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
      render: function (body) {
        var dusunList = [
          { name:'Dusun Sejahtera', kadus:'Bpk. Ahmad Sulaiman',  jiwa:'974', kk:'278', dot:'#5A9E6A' },
          { name:'Dusun Makmur',    kadus:'Bpk. Rahmat Hidayat',  jiwa:'909', kk:'242', dot:'#1A9AAA' },
          { name:'Dusun Damai',     kadus:'Bpk. Syarifuddin',     jiwa:'747', kk:'215', dot:'#E0A848' },
          { name:'Dusun Harapan',   kadus:'Bpk. La Ode Bakri',    jiwa:'617', kk:'161', dot:'#D48060' },
        ];
        var listHtml = dusunList.map(function (d) {
          return '<div class="im-list-item">' +
            '<div class="im-list-left">' +
            '<div class="im-list-dot" style="background:' + d.dot + ';box-shadow:0 0 6px ' + d.dot + '88"></div>' +
            '<div><div class="im-list-name">' + d.name + '</div><div class="im-list-sub">Kadus: ' + d.kadus + '</div></div>' +
            '</div>' +
            '<div style="text-align:right">' +
            '<div class="im-list-badge">' + d.jiwa + ' jiwa</div>' +
            '<div style="font-size:10px;color:var(--text-dim);margin-top:3px">' + d.kk + ' KK</div>' +
            '</div></div>';
        }).join('');

        body.innerHTML = [
          '<div class="im-stat-row">',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#1A9AAA">4</span><span class="im-sl">Total Dusun</span></div>',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#5A9E6A">1.247</span><span class="im-sl">Ha Luas Wilayah</span></div>',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#E0A848">3.247</span><span class="im-sl">Total Penduduk</span></div>',
          '</div>',
          '<div><div class="im-section-title">Daftar Dusun</div>',
          '<div class="im-list">' + listHtml + '</div></div>',
          '<div><div class="im-section-title">Proporsi Wilayah</div>',
          '<div class="im-bars">',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Dusun Sejahtera</span><div class="im-bar-track"><div class="im-bar-fill im-fill-green" data-pct="34"></div></div><span class="im-bar-val">424 ha</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Dusun Makmur</span><div class="im-bar-track"><div class="im-bar-fill im-fill-teal" data-pct="28"></div></div><span class="im-bar-val">349 ha</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Dusun Damai</span><div class="im-bar-track"><div class="im-bar-fill im-fill-gold" data-pct="22"></div></div><span class="im-bar-val">274 ha</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Dusun Harapan</span><div class="im-bar-track"><div class="im-bar-fill im-fill-coral" data-pct="16"></div></div><span class="im-bar-val">200 ha</span></div>',
          '</div></div>',
          '<div class="im-info-box">Seluruh 4 dusun dalam satu hamparan dengan <strong>total luas 1.247 ha</strong>. Sebagian besar merupakan lahan pertanian dan perkebunan kakao organik andalan ekonomi desa.</div>'
        ].join('');
      }
    },

    umkm: {
      label: 'Ekonomi Desa', title: 'UMKM Aktif',
      iconColor: '#D48060', iconBg: 'rgba(212,128,96,0.13)', iconBorder: 'rgba(212,128,96,0.22)',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',
      render: function (body) {
        body.innerHTML = [
          '<div class="im-big-num">148 <span>UMKM</span></div>',
          '<div class="im-stat-row">',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#D48060">38</span><span class="im-sl">Produk Digital</span></div>',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#E0A848">110</span><span class="im-sl">UMKM Konvensional</span></div>',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#5A9E6A">Rp 120 jt</span><span class="im-sl">Omzet BUMDes</span></div>',
          '</div>',
          '<div><div class="im-section-title">Sektor Usaha</div>',
          '<div class="im-bars">',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Pertanian & Kebun</span><div class="im-bar-track"><div class="im-bar-fill im-fill-green" data-pct="42"></div></div><span class="im-bar-val">62 usaha</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Perdagangan</span><div class="im-bar-track"><div class="im-bar-fill im-fill-gold" data-pct="28"></div></div><span class="im-bar-val">41 usaha</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Kuliner & Jasa</span><div class="im-bar-track"><div class="im-bar-fill im-fill-coral" data-pct="20"></div></div><span class="im-bar-val">30 usaha</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Kerajinan</span><div class="im-bar-track"><div class="im-bar-fill im-fill-teal" data-pct="10"></div></div><span class="im-bar-val">15 usaha</span></div>',
          '</div></div>',
          '<div class="im-info-box">BUMDes Lambai Jaya membukukan omzet <strong>Rp 120 juta</strong> pada semester I 2024. Target pengembangan 200 UMKM pada 2025 melalui program digitalisasi pasar desa.</div>'
        ].join('');
      }
    },

    pendidikan: {
      label: 'Pendidikan', title: 'Siswa Aktif',
      iconColor: '#7898E0', iconBg: 'rgba(120,152,224,0.13)', iconBorder: 'rgba(120,152,224,0.22)',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
      render: function (body) {
        body.innerHTML = [
          '<div class="im-big-num">412 <span>siswa</span></div>',
          '<div class="im-stat-row">',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#7898E0">186</span><span class="im-sl">Tingkat SD</span></div>',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#50C8B8">142</span><span class="im-sl">Tingkat SMP</span></div>',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#E0A848">84</span><span class="im-sl">Tingkat SMA</span></div>',
          '</div>',
          '<div><div class="im-section-title">Fasilitas Pendidikan</div>',
          '<div class="im-bars">',
          '  <div class="im-bar-row"><span class="im-bar-lbl">SDN Lambai</span><div class="im-bar-track"><div class="im-bar-fill im-fill-blue" data-pct="45"></div></div><span class="im-bar-val">186 siswa</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">SMPN Lambai</span><div class="im-bar-track"><div class="im-bar-fill im-fill-teal" data-pct="34"></div></div><span class="im-bar-val">142 siswa</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">SMAN Lambai</span><div class="im-bar-track"><div class="im-bar-fill im-fill-gold" data-pct="21"></div></div><span class="im-bar-val">84 siswa</span></div>',
          '</div></div>',
          '<div class="im-info-box">Pemerintah desa memberikan <strong>beasiswa prestasi</strong> bagi 14 siswa berprestasi dari keluarga kurang mampu pada tahun 2024.</div>'
        ].join('');
      }
    },

    wilayah: {
      label: 'Geografi', title: 'Luas Wilayah',
      iconColor: '#A89878', iconBg: 'rgba(168,152,120,0.13)', iconBorder: 'rgba(168,152,120,0.22)',
      icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
      render: function (body) {
        body.innerHTML = [
          '<div class="im-big-num">1.247 <span>ha</span></div>',
          '<div class="im-stat-row">',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#5A9E6A">640</span><span class="im-sl">Ha Pertanian</span></div>',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#1A9AAA">85</span><span class="im-sl">Ha Tambak</span></div>',
          '  <div class="im-stat-box"><span class="im-sn" style="color:#A89878">522</span><span class="im-sl">Ha Lainnya</span></div>',
          '</div>',
          '<div><div class="im-section-title">Penggunaan Lahan</div>',
          '<div class="im-bars">',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Pertanian & Kebun</span><div class="im-bar-track"><div class="im-bar-fill im-fill-green" data-pct="51"></div></div><span class="im-bar-val">640 ha</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Pemukiman</span><div class="im-bar-track"><div class="im-bar-fill im-fill-gold" data-pct="18"></div></div><span class="im-bar-val">224 ha</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Tambak & Perikanan</span><div class="im-bar-track"><div class="im-bar-fill im-fill-teal" data-pct="7"></div></div><span class="im-bar-val">85 ha</span></div>',
          '  <div class="im-bar-row"><span class="im-bar-lbl">Hutan & Lainnya</span><div class="im-bar-track"><div class="im-bar-fill im-fill-purple" data-pct="24"></div></div><span class="im-bar-val">298 ha</span></div>',
          '</div></div>',
          '<div class="im-info-box">Desa Lambai terletak di Kecamatan Lambai, Kab. Kolaka Utara. Sebagian besar wilayah merupakan <strong>lahan pertanian kakao organik</strong> andalan ekonomi desa.</div>'
        ].join('');
      }
    },

  };

  /* ── Ambil elemen ── */
  var overlay = document.getElementById('infoModalOverlay');
  var modal   = document.getElementById('infoModal');
  var imIcon  = document.getElementById('imIcon');
  var imLabel = document.getElementById('imLabel');
  var imTitle = document.getElementById('imTitle');
  var imBody  = document.getElementById('imBody');
  var imClose = document.getElementById('imClose');

  /* ── 4. Fungsi ── */
  function animateBars() {
    setTimeout(function () {
      modal.querySelectorAll('.im-bar-fill[data-pct]').forEach(function (el) {
        el.style.width = el.getAttribute('data-pct') + '%';
      });
    }, 60);
  }

  function openModal(key) {
    var data = MODAL_DATA[key];
    if (!data) return;
    imIcon.style.cssText = 'background:' + data.iconBg + ';border:1px solid ' + data.iconBorder + ';color:' + data.iconColor;
    imIcon.innerHTML = data.icon;
    imLabel.textContent = data.label;
    imTitle.textContent = data.title;
    imBody.innerHTML = '';
    data.render(imBody);
    modal.scrollTop = 0;
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    animateBars();
  }

  function closeModal() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  /* ── 5. Event listeners ── */
  /* Delegasi ke document supaya tangkap card di dalam dropdown sidebar */
  document.addEventListener('click', function (e) {
    var card = e.target.closest('[data-info-modal]');
    if (card) { openModal(card.getAttribute('data-info-modal')); return; }
    if (e.target === overlay) closeModal();
  });

  imClose.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

})();

/* ══════════════════════════════════════════════════════════
   PAGE TRANSITION SYSTEM — Desa Lambai
   Menambahkan fade+slide pada navigasi antar halaman
══════════════════════════════════════════════════════════ */
(function() {
  'use strict';

  // Add page-wrapper to body's first main content container
  const mainEl = document.querySelector('main, .main-content');

  // Page enter animation — add class to trigger
  document.documentElement.classList.add('js-loaded');

  /* Navigasi ke halaman lain dihandle oleh loader.js via window.showLoaderAndNavigate
     dan sbd-item click handler di atas. Listener global tidak diperlukan. */

  // Scroll reveal with IntersectionObserver
  const revealEls = document.querySelectorAll('.reveal, .fi-in');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible', 'vis');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function(el) {
      revealObs.observe(el);
    });
  }
})();

/* ============================================================
   NEWS SLIDER — auto-scroll + prev/next
   - Infinite loop: kloning card pertama/terakhir
   - Auto-advance tiap 4 detik, pause saat hover
   - Smooth CSS transition 0.55s
   ============================================================ */
(function () {
  'use strict';

  var track    = document.getElementById('nsliderTrack');
  var prevBtn  = document.getElementById('nslPrev');
  var nextBtn  = document.getElementById('nslNext');
  var dotsWrap = document.getElementById('nsliderDots');
  if (!track || !prevBtn || !nextBtn) return;

  /* ── Setup ── */
  var cards      = Array.from(track.querySelectorAll('.ncard'));
  var total      = cards.length;
  if (total === 0) return;

  var gap        = 18;          // px, sama dengan CSS gap
  var visCount   = 3;           // jumlah card terlihat
  var current    = 0;           // index aktif (0-based, setelah kloning)
  var autoTimer  = null;
  var isAnimating = false;

  /* Hitung lebar 1 card secara dinamis */
  function cardWidth() {
    return cards[0].offsetWidth + gap;
  }

  /* ── Kloning untuk infinite loop ── */
  // Kloning N card terakhir di depan, N card pertama di belakang
  var cloneCount = visCount;
  // Kloning akhir → taruh di awal
  for (var i = total - 1; i >= total - cloneCount; i--) {
    var cloneHead = cards[i].cloneNode(true);
    cloneHead.setAttribute('aria-hidden', 'true');
    cloneHead.classList.add('ncard-clone');
    track.insertBefore(cloneHead, track.firstChild);
  }
  // Kloning awal → taruh di akhir
  for (var j = 0; j < cloneCount; j++) {
    var cloneTail = cards[j].cloneNode(true);
    cloneTail.setAttribute('aria-hidden', 'true');
    cloneTail.classList.add('ncard-clone');
    track.appendChild(cloneTail);
  }

  /* Set posisi awal (loncat ke card asli pertama tanpa animasi) */
  function setPos(idx, animate) {
    track.style.transition = animate
      ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
      : 'none';
    track.style.transform = 'translateX(-' + ((cloneCount + idx) * cardWidth()) + 'px)';
  }

  setPos(0, false);

  /* ── Setelah transisi: lompat diam-diam jika di zona klon ── */
  track.addEventListener('transitionend', function () {
    isAnimating = false;
    if (current < 0) {
      current = total - 1;
      setPos(current, false);
    } else if (current >= total) {
      current = 0;
      setPos(current, false);
    }
    updateDots();
  });

  /* ── Gerak ke index ── */
  function goTo(idx) {
    if (isAnimating) return;
    isAnimating = true;
    current = idx;
    setPos(current, true);
    updateDots();
  }

  function goNext() { goTo(current + 1); }
  function goPrev() { goTo(current - 1); }

  /* ── Auto-advance ── */
  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(goNext, 4000);
  }
  function stopAuto() { clearInterval(autoTimer); }

  startAuto();

  /* Pause on hover */
  track.parentElement.addEventListener('mouseenter', stopAuto);
  track.parentElement.addEventListener('mouseleave', startAuto);

  /* ── Tombol prev / next ── */
  prevBtn.addEventListener('click', function () {
    stopAuto();
    goPrev();
    startAuto();
  });
  nextBtn.addEventListener('click', function () {
    stopAuto();
    goNext();
    startAuto();
  });

  /* ── Touch / swipe support ── */
  var touchStartX = 0;
  track.addEventListener('touchstart', function (e) {
    touchStartX = e.touches[0].clientX;
    stopAuto();
  }, { passive: true });
  track.addEventListener('touchend', function (e) {
    var diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? goNext() : goPrev();
    }
    startAuto();
  }, { passive: true });

  /* ── Dots ── */
  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = '';
    cards.forEach(function (card, idx) {
      var cat = card.getAttribute('data-cat') || '';
      var dot = document.createElement('button');
      dot.className = 'nsl-dot' + (idx === 0 ? ' active' : '');
      dot.setAttribute('data-cat', cat);
      dot.setAttribute('aria-label', 'Berita ' + (idx + 1));
      dot.innerHTML = '<span class="nsl-dot-pip"></span><span class="nsl-dot-label">' + cat + '</span>';
      dot.addEventListener('click', function () {
        stopAuto();
        goTo(idx);
        startAuto();
      });
      dotsWrap.appendChild(dot);
    });
  }

  function updateDots() {
    if (!dotsWrap) return;
    var idx = ((current % total) + total) % total;
    var dots = dotsWrap.querySelectorAll('.nsl-dot');
    dots.forEach(function (d, i) { d.classList.toggle('active', i === idx); });
    /* Scroll dot aktif ke tengah — hanya geser dotsWrap, bukan viewport */
    if (dots[idx] && dotsWrap) {
      var dotLeft = dots[idx].offsetLeft;
      var dotW    = dots[idx].offsetWidth;
      var wrapW   = dotsWrap.offsetWidth;
      dotsWrap.scrollLeft = dotLeft - (wrapW / 2) + (dotW / 2);
    }
  }

  buildDots();

  /* ── Recalc posisi saat resize ── */
  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      /* Update visCount */
      var w = window.innerWidth;
      visCount = w <= 600 ? 1 : w <= 900 ? 2 : 3;
      setPos(current, false);
    }, 150);
  });

}());