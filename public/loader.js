/* ============================================================
   loader.js — Page Loader v6
   Desa Lambai
   
   Strategi anti-flash:
   - body{opacity:0} di-set via inline <style> di <head> — SEBELUM render
   - loader.js inject loader div SINKRON (bukan di DOMContentLoaded)
   - body di-fade-in bersamaan loader tampil
   - Saat navigasi: sessionStorage flag agar halaman tujuan tahu
   ============================================================ */
(function () {
  'use strict';

  var SESSION_KEY    = 'dl_nav_loader';
  var DURATION_FIRST = 3000;
  var DURATION_NAV   = 2600;
  var isNavigation   = false;
  try { isNavigation = sessionStorage.getItem(SESSION_KEY) === '1'; } catch(e) {}

  /* ── 1. Inject CSS loader ── */
  if (!document.getElementById('loader-style')) {
    var st = document.createElement('style');
    st.id  = 'loader-style';
    st.textContent = `/* ============================================================
   loader.css — Page Loader
   Desa Lambai — soft welcome screen
   ============================================================ */

#page-loader {
  position: fixed;
  inset: 0;
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(145deg, #020D1A 0%, #041828 40%, #062140 75%, #051937 100%);
  transition: opacity 0.55s cubic-bezier(0.4, 0, 0.2, 1),
              visibility 0.55s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

#page-loader.loader-hidden {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

/* Orb background */
.loader-orb {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.loader-orb-1 {
  width: 600px; height: 600px;
  top: -200px; right: -150px;
  background: radial-gradient(circle, rgba(0,196,238,0.10) 0%, transparent 70%);
  filter: blur(80px);
  animation: loader-orb-drift 6s ease-in-out infinite alternate;
}
.loader-orb-2 {
  width: 500px; height: 500px;
  bottom: -180px; left: -100px;
  background: radial-gradient(circle, rgba(13,64,128,0.15) 0%, transparent 70%);
  filter: blur(90px);
  animation: loader-orb-drift 8s ease-in-out infinite alternate-reverse;
}
@keyframes loader-orb-drift {
  0%   { transform: translate(0, 0); }
  100% { transform: translate(30px, -20px); }
}

/* Card utama */
.loader-card {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 400px;
  padding: 0 24px;
  animation: loader-card-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes loader-card-in {
  from { opacity: 0; transform: translateY(28px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Logo lambang */
.loader-emblem {
  width: 80px;
  height: 80px;
  object-fit: contain;
  margin-bottom: 20px;
  filter: drop-shadow(0 4px 16px rgba(0,196,238,0.30));
  animation: loader-emblem-float 3s ease-in-out infinite alternate;
}
@keyframes loader-emblem-float {
  0%   { transform: translateY(0px); }
  100% { transform: translateY(-6px); }
}

/* Salam */
.loader-salam {
  font-family: 'Outfit', sans-serif;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: rgba(0, 196, 238, 0.7);
  margin-bottom: 10px;
  animation: loader-fade-up 0.7s 0.15s cubic-bezier(0.22,1,0.36,1) both;
}

/* Pesan */
.loader-msg {
  font-family: 'Outfit', sans-serif;
  font-size: clamp(22px, 4vw, 30px);
  font-weight: 800;
  color: #ffffff;
  line-height: 1.25;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
  animation: loader-fade-up 0.7s 0.25s cubic-bezier(0.22,1,0.36,1) both;
}
.loader-msg span {
  background: linear-gradient(125deg, #00C4EE 0%, #00E8D8 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Sub teks */
.loader-sub {
  font-family: 'Nunito', sans-serif;
  font-size: 13px;
  color: rgba(255,255,255,0.38);
  font-weight: 400;
  line-height: 1.7;
  margin-bottom: 32px;
  animation: loader-fade-up 0.7s 0.35s cubic-bezier(0.22,1,0.36,1) both;
}

/* Nama kades */
.loader-kades {
  display: flex;
  align-items: center;
  gap: 10px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 100px;
  padding: 8px 16px 8px 10px;
  margin-bottom: 36px;
  animation: loader-fade-up 0.7s 0.45s cubic-bezier(0.22,1,0.36,1) both;
}
.loader-kades-dot {
  width: 28px; height: 28px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(0,196,238,0.3), rgba(0,100,140,0.4));
  border: 1px solid rgba(0,196,238,0.25);
  display: flex; align-items: center; justify-content: center;
  font-size: 12px;
  flex-shrink: 0;
}
.loader-kades-info {
  display: flex;
  flex-direction: column;
  text-align: left;
}
.loader-kades-role {
  font-family: 'Nunito', sans-serif;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: rgba(0,196,238,0.6);
  line-height: 1;
  margin-bottom: 2px;
}
.loader-kades-name {
  font-family: 'Outfit', sans-serif;
  font-size: 13px;
  font-weight: 700;
  color: rgba(255,255,255,0.85);
  line-height: 1;
}

/* Progress bar */
.loader-progress-wrap {
  width: 200px;
  animation: loader-fade-up 0.7s 0.55s cubic-bezier(0.22,1,0.36,1) both;
}
.loader-progress-track {
  width: 100%;
  height: 2px;
  background: rgba(255,255,255,0.07);
  border-radius: 99px;
  overflow: hidden;
}
.loader-progress-bar {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, #00A8CC, #00E8D8);
  border-radius: 99px;
  animation: loader-progress 1.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
  box-shadow: 0 0 8px rgba(0, 196, 238, 0.5);
}
@keyframes loader-progress {
  0%   { width: 0%; }
  40%  { width: 55%; }
  70%  { width: 78%; }
  100% { width: 100%; }
}
.loader-progress-label {
  font-family: 'Nunito', sans-serif;
  font-size: 10px;
  color: rgba(255,255,255,0.25);
  margin-top: 10px;
  letter-spacing: 0.5px;
}

@keyframes loader-fade-up {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes loader-progress-fast {
  0%   { width: 30%; }
  100% { width: 100%; }
}
`;
    (document.head || document.documentElement).appendChild(st);
  }

  /* ── 2. CSS untuk body fade-in ── */
  if (!document.getElementById('body-reveal-style')) {
    var bst = document.createElement('style');
    bst.id  = 'body-reveal-style';
    bst.textContent = 'body.body-ready{opacity:1!important;transition:opacity 0.4s ease!important}';
    (document.head || document.documentElement).appendChild(bst);
  }

  var loaderHTML = [
    '<div id="page-loader">',
    '  <div class="loader-orb loader-orb-1"></div>',
    '  <div class="loader-orb loader-orb-2"></div>',
    '  <div class="loader-card">',
    '    <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Lambang_Kabupaten_Kolaka_Utara.png"',
    '         alt="Lambang Desa" class="loader-emblem">',
    '    <div class="loader-salam">Selamat Datang</div>',
    '    <div class="loader-msg">Website Resmi<br><span>Desa Lambai</span></div>',
    '    <div class="loader-sub">Kab. Kolaka Utara, Sulawesi Tenggara</div>',
    '    <div class="loader-kades">',
    '      <div class="loader-kades-dot">🏛️</div>',
    '      <div class="loader-kades-info">',
    '        <span class="loader-kades-role">Kepala Desa</span>',
    '        <span class="loader-kades-name">Ahmad Sulaiman</span>',
    '      </div>',
    '    </div>',
    '    <div class="loader-progress-wrap">',
    '      <div class="loader-progress-track">',
    '        <div class="loader-progress-bar"></div>',
    '      </div>',
    '      <div class="loader-progress-label">Memuat halaman...</div>',
    '    </div>',
    '  </div>',
    '</div>',
  ].join('\n');

  /* ── 3. Inject loader SINKRON ke documentElement ── */
  /* Pakai documentElement bukan body karena body mungkin belum ada */
  var _loaderEl = document.createElement('div');
  _loaderEl.innerHTML = loaderHTML;
  var _loader = _loaderEl.firstChild;

  /* Inject segera — tidak tunggu DOMContentLoaded */
  function injectNow() {
    if (document.getElementById('page-loader')) return;
    var target = document.body || document.documentElement;
    target.insertBefore(_loader, target.firstChild);
  }

  /* Coba inject sekarang, fallback ke DOMContentLoaded */
  if (document.body) {
    injectNow();
  } else {
    document.addEventListener('DOMContentLoaded', injectNow);
  }

  /* ── 4. Hide loader + reveal body ── */
  var startTime = Date.now();

  function revealPage() {
    var loader = document.getElementById('page-loader');
    var elapsed  = Date.now() - startTime;
    var duration = isNavigation ? DURATION_NAV : DURATION_FIRST;
    var delay    = Math.max(0, duration - elapsed);

    /* Reveal body dulu agar tidak hitam total */
    document.body.classList.add('body-ready');

    setTimeout(function () {
      if (loader) loader.classList.add('loader-hidden');
      setTimeout(function () {
        if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
        /* Hapus inline style body-hidden */
        var bh = document.getElementById('body-hidden');
        if (bh) bh.parentNode.removeChild(bh);
        try { sessionStorage.removeItem(SESSION_KEY); } catch(e) {}
      }, 600);
    }, delay);
  }

  /* Tunggu window.load agar semua resource siap */
  if (document.readyState === 'complete') {
    revealPage();
  } else {
    window.addEventListener('load', revealPage);
  }

  /* ── 5. Navigasi antar halaman ── */
  var _navigating = false;

  window.showLoaderAndNavigate = function (href) {
    if (_navigating) return;
    _navigating = true;
    try { sessionStorage.setItem(SESSION_KEY, '1'); } catch(e) {}
    window.location.href = href;
  };

  /* Tangkap klik <a href="*.html"> */
  document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('click', function (e) {
      if (_navigating) { e.preventDefault(); return; }
      var link = e.target.closest('a[href]');
      if (!link) return;
      var href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') ||
          href.startsWith('mailto') || href.startsWith('tel') ||
          link.target === '_blank') return;
      if (!/\.html$/.test(href)) return;
      e.preventDefault();
      window.showLoaderAndNavigate(href);
    });
  });

}());