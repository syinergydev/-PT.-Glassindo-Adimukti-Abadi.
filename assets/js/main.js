/* Glassindo — interaksi ringan: menu mobile, filter, lightbox, animasi reveal */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  // Menu mobile
  var toggle = document.querySelector('.menu-toggle');
  var links = document.getElementById('primary-nav');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Filter produk / galeri (tombol aria-pressed)
  document.querySelectorAll('[data-filter-group]').forEach(function (group) {
    var targetSel = group.getAttribute('data-filter-group');
    var items = document.querySelectorAll(targetSel);
    group.querySelectorAll('button[data-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var cat = btn.getAttribute('data-cat');
        group.querySelectorAll('button[data-cat]').forEach(function (b) {
          b.setAttribute('aria-pressed', String(b === btn));
        });
        items.forEach(function (el) {
          var match = cat === 'all' || el.getAttribute('data-cat') === cat;
          el.hidden = !match;
        });
      });
    });
  });

  // Lightbox galeri
  var lb = document.querySelector('.lightbox');
  if (lb) {
    var lbImg = lb.querySelector('img');
    var triggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox] button'));
    var idx = 0;
    function show(i) {
      var visible = triggers.filter(function (t) { return !t.closest('figure').hidden; });
      if (!visible.length) return;
      idx = (i + visible.length) % visible.length;
      var b = visible[idx];
      lbImg.src = b.getAttribute('data-full');
      lbImg.alt = b.getAttribute('data-alt') || '';
    }
    triggers.forEach(function (t) {
      t.addEventListener('click', function () {
        var visible = triggers.filter(function (x) { return !x.closest('figure').hidden; });
        idx = visible.indexOf(t);
        show(idx);
        lb.classList.add('open');
        lb.querySelector('.lb-close').focus();
      });
    });
    function close() { lb.classList.remove('open'); }
    lb.querySelector('.lb-close').addEventListener('click', close);
    lb.querySelector('.lb-prev').addEventListener('click', function () { show(idx - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { show(idx + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    });
  }

  // Animasi: GSAP + ScrollTrigger bila berhasil dimuat dari CDN;
  // bila tidak, fallback IntersectionObserver. Konten tetap tampil tanpa JS.
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('[data-reveal]');
  if (reduce) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    els.forEach(function (el) {
      var isHero = !!el.closest('.hero');
      window.gsap.fromTo(el,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: isHero ? 0.1 : 0,
          scrollTrigger: isHero ? undefined : { trigger: el, start: 'top 88%', once: true } });
    });
    return;
  }
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  els.forEach(function (el, i) {
    el.style.transitionDelay = (Math.min(i % 4, 3) * 80) + 'ms';
    io.observe(el);
  });
})();
