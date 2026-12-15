/* 제페토92 — interactions */
(function () {
  'use strict';

  /* ---------- header state on scroll ---------- */
  var head = document.getElementById('siteHead');
  var onScroll = function () {
    if (window.scrollY > 24) head.classList.add('is-scrolled');
    else head.classList.remove('is-scrolled');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- footer year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  /* ---------- reveal on scroll ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var delay = el.dataset.delay ? Number(el.dataset.delay) : 0;
        setTimeout(function () { el.classList.add('is-in'); }, delay);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.06 });

    revealEls.forEach(function (el, i) {
      // stagger items that sit side by side
      if (el.classList.contains('card') || el.classList.contains('shot')) {
        el.dataset.delay = String((i % 3) * 90);
      }
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- lightbox ---------- */
  var lb = document.getElementById('lb');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var triggers = Array.prototype.slice.call(document.querySelectorAll('.shot__btn'));
  var current = 0;
  var lastFocus = null;

  if (!lb || !triggers.length) return;

  function render(i) {
    current = (i + triggers.length) % triggers.length;
    var t = triggers[current];
    var full = t.getAttribute('data-full');
    var cap = t.getAttribute('data-cap') || '';
    lbImg.src = full;
    lbImg.alt = cap;
    lbCap.textContent = cap;
  }

  function open(i) {
    lastFocus = document.activeElement;
    render(i);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    lbClose.focus();
  }

  function close() {
    lb.hidden = true;
    document.body.style.overflow = '';
    lbImg.src = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  triggers.forEach(function (t, i) {
    t.addEventListener('click', function () { open(i); });
  });

  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', function () { render(current - 1); });
  lbNext.addEventListener('click', function () { render(current + 1); });

  lb.addEventListener('click', function (e) {
    if (e.target === lb) close();
  });

  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') { close(); }
    else if (e.key === 'ArrowLeft') { render(current - 1); }
    else if (e.key === 'ArrowRight') { render(current + 1); }
    else if (e.key === 'Tab') {
      // keep focus inside the dialog
      var focusables = [lbClose, lbPrev, lbNext];
      var idx = focusables.indexOf(document.activeElement);
      e.preventDefault();
      var next = e.shiftKey ? idx - 1 : idx + 1;
      if (next < 0) next = focusables.length - 1;
      if (next >= focusables.length) next = 0;
      focusables[next].focus();
    }
  });
})();
