/* ============================================================
   KALA — MOTION LAYER (Lenis + GSAP + ScrollTrigger)
   Lapisan animasi terpisah: tidak mengubah logika aplikasi.
   - Lenis      : smooth scroll untuk mouse wheel / trackpad
                  (scroll sentuh di HP tetap native supaya terasa natural)
   - GSAP       : animasi masuk header, kartu, label section, modal, tab
   - ScrollTrigger : reveal saat scroll + progress bar di atas layar
   Otomatis nonaktif jika pengguna memilih "kurangi gerakan".
   ============================================================ */
(function () {
  'use strict';
  if (!window.gsap) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return; // hormati preferensi aksesibilitas: tanpa animasi & smooth scroll

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- 1. LENIS (smooth scroll) ---------- */
  var lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({
      lerp: 0.1,          // makin kecil makin "licin"
      smoothWheel: true,
      wheelMultiplier: 1,
      anchors: false
      // syncTouch default false -> scroll sentuh tetap native
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    window.lenis = lenis; // bisa dipakai dari console: lenis.scrollTo('#id')
  }

  /* Area yang punya scroll sendiri harus dibebaskan dari Lenis */
  document.querySelectorAll('.modal-overlay, .custom-list, .todo-list, textarea')
    .forEach(function (el) { el.setAttribute('data-lenis-prevent', ''); });

  /* ---------- 2. PROGRESS BAR SCROLL ---------- */
  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  gsap.set(bar, { scaleX: 0, transformOrigin: '0 50%' });
  gsap.to(bar, {
    scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: document.documentElement, start: 0, end: 'max', scrub: 0.3 }
  });

  /* ---------- 3. ANIMASI MASUK HEADER ---------- */
  var intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro
    .from('.header-bar', { y: -28, opacity: 0, duration: 0.8, clearProps: 'transform,opacity' })
    .from('.header-top > *', { y: 14, opacity: 0, duration: 0.6, stagger: 0.1, clearProps: 'transform,opacity' }, 0.15)
    .from('.header-ayat > *', { y: 12, opacity: 0, duration: 0.55, stagger: 0.08, clearProps: 'transform,opacity' }, 0.35)
    .from('.sholat-item', { y: 12, scale: 0.92, opacity: 0, duration: 0.5, stagger: 0.06, clearProps: 'transform,opacity' }, 0.5);

  /* ---------- 4. REVEAL SAAT SCROLL ---------- */
  // Hanya kartu terluar (kartu di dalam kartu tidak dianimasikan ganda)
  var glassSel = '.glass-light, .glass-dark, .glass-dark-2';
  var cards = Array.prototype.filter.call(
    document.querySelectorAll('.flow-sections ' + glassSel),
    function (el) { return !el.parentElement.closest(glassSel); }
  );
  var labels = document.querySelectorAll('.flow-sections .section-label');

  gsap.set(cards, { y: 40, opacity: 0 });
  ScrollTrigger.batch(cards, {
    start: 'top 92%',
    once: true,
    interval: 0.1,
    batchMax: 4,
    onEnter: function (batch) {
      gsap.to(batch, {
        y: 0, opacity: 1, duration: 0.85, ease: 'power3.out',
        stagger: 0.09, overwrite: true, clearProps: 'transform,opacity'
      });
    }
  });

  labels.forEach(function (label) {
    var line = label.querySelector('.sl-line');
    var tl = gsap.timeline({
      scrollTrigger: { trigger: label, start: 'top 95%', once: true }
    });
    tl.from(label, { x: -14, opacity: 0, duration: 0.6, ease: 'power3.out', clearProps: 'transform,opacity' });
    if (line) tl.from(line, { scaleX: 0, transformOrigin: '0 50%', duration: 0.9, ease: 'power2.out', clearProps: 'transform' }, 0.1);
  });

  /* ---------- 5. MODAL: animasi saat dibuka + kunci scroll halaman ---------- */
  var overlays = Array.prototype.slice.call(document.querySelectorAll('.modal-overlay'));
  function anyModalOpen() {
    return overlays.some(function (o) { return !o.classList.contains('hidden'); });
  }
  overlays.forEach(function (overlay) {
    var wasHidden = overlay.classList.contains('hidden');
    new MutationObserver(function () {
      var isHidden = overlay.classList.contains('hidden');
      if (wasHidden && !isHidden) {
        var box = overlay.querySelector('.modal-box') || overlay.firstElementChild;
        gsap.killTweensOf([overlay, box]);
        gsap.fromTo(overlay, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power1.out', clearProps: 'opacity' });
        if (box) gsap.fromTo(box,
          { y: 32, scale: 0.94, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.6)', clearProps: 'transform,opacity' });
      }
      wasHidden = isHidden;
      if (lenis) { anyModalOpen() ? lenis.stop() : lenis.start(); }
    }).observe(overlay, { attributes: true, attributeFilter: ['class'] });
  });

  /* ---------- 6. GANTI TAB KALENDER <-> TIMER ---------- */
  ['cal-tab', 'add-tab'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    var wasHidden = el.classList.contains('hidden');
    new MutationObserver(function () {
      var isHidden = el.classList.contains('hidden');
      if (wasHidden && !isHidden) {
        gsap.fromTo(el, { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out', clearProps: 'transform,opacity' });
      }
      wasHidden = isHidden;
    }).observe(el, { attributes: true, attributeFilter: ['class'] });
  });

  /* ---------- 7. REFRESH saat tinggi halaman berubah ---------- */
  // Konten dinamis (to-do, timer, kalender) bisa mengubah tinggi halaman.
  var wrapper = document.querySelector('.page-wrapper');
  if (wrapper && 'ResizeObserver' in window) {
    var t, lastH = wrapper.offsetHeight;
    new ResizeObserver(function () {
      clearTimeout(t);
      t = setTimeout(function () {
        var h = wrapper.offsetHeight;
        if (Math.abs(h - lastH) > 2) { lastH = h; ScrollTrigger.refresh(); }
      }, 200);
    }).observe(wrapper);
  }

  // Font Google dimuat async -> ukuran berubah -> hitung ulang posisi trigger
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  }
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
