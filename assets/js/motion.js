/* Motion v2: Lenis smooth scroll, cursor, text-roll, tilt, ticker, smart header.
   Every piece is optional — if Lenis fails to load, the page still scrolls natively. */
(function () {
  'use strict';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var lenis = null;

  /* --- Smooth scroll --- */
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);
    // anchors + back-to-top go through Lenis so they glide with the same easing
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      var up = e.target.closest('.to-top');
      if (up) { e.stopImmediatePropagation(); lenis.scrollTo(0, { duration: 1.6 }); return; }
      if (!a) return;
      var id = a.getAttribute('href');
      var el = id.length > 1 && document.querySelector(id);
      if (id === '#top' || el) {
        e.preventDefault();
        lenis.scrollTo(id === '#top' ? 0 : el, { offset: -70, duration: 1.5 });
      }
    }, true);
  }

  /* --- Hero headline: split into words cleanly without overlap --- */
  var h1 = document.querySelector('.hero-title');
  if (h1 && !reduce && !h1.dataset.motionSplit) {
    h1.dataset.motionSplit = '1';
    var n = 0;
    (function split(node) {
      [].slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.nodeValue.split(/(\s+)/).forEach(function (part) {
            if (!part.trim()) {
              if (part) frag.appendChild(document.createTextNode(' '));
              return;
            }
            var w = document.createElement('span');
            var i = document.createElement('i');
            w.className = 'w';
            i.textContent = part;
            i.style.setProperty('--wi', n++);
            w.appendChild(i);
            frag.appendChild(w);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1 && !c.classList.contains('w')) {
          split(c);
        }
      });
    })(h1);
  }

  /* --- Text-roll on buttons and nav links --- */
  document.querySelectorAll('.btn > span, .nav-link').forEach(function (el) {
    var txt = el.textContent.trim();
    if (!txt || el.querySelector('*')) return;
    el.innerHTML = '<span class="roll" data-t="' + txt.replace(/"/g, '&quot;') + '"><span>' + txt + '</span></span>';
  });

  /* --- Header: hide on scroll down, show on up --- */
  var header = document.querySelector('.site-header'), lastY = 0;
  addEventListener('scroll', function () {
    var y = scrollY;
    if (header) header.classList.toggle('is-hidden', y > lastY && y > 500);
    lastY = y;
  }, { passive: true });

  /* --- Ticker between hero and education --- */
  var edu = document.getElementById('education');
  if (edu) {
    var words = ['C', 'C++', 'Artificial Intelligence', 'Data Structures', 'Machine Learning', 'Problem Solving', 'Robotics', 'Research'];
    var html = words.map(function (w) { return '<span>' + w + '</span>'; }).join('');
    var t = document.createElement('div');
    t.className = 'ticker'; t.setAttribute('aria-hidden', 'true');
    t.innerHTML = '<div class="ticker-track">' + html + html + '</div>';
    edu.parentNode.insertBefore(t, edu);
  }

  if (reduce || !fine) return;

  /* --- Cursor: dot + trailing ring, grows on links, says "View" on certificates --- */
  var dot = document.createElement('div'), ring = document.createElement('div');
  dot.className = 'cur-dot'; ring.className = 'cur-ring';
  document.body.append(dot, ring);
  var mx = 0, my = 0, rx = 0, ry = 0;
  addEventListener('mousemove', function (e) {
    mx = e.clientX; my = e.clientY;
    document.documentElement.classList.add('cur-on');
    dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
  });
  document.documentElement.addEventListener('mouseleave', function () { document.documentElement.classList.remove('cur-on'); });
  (function loop() {
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
    requestAnimationFrame(loop);
  })();
  document.addEventListener('mouseover', function (e) {
    var v = e.target.closest('.cs-card, .cert-card, .cert-thumb-box');
    var l = e.target.closest('a, button, input, textarea, .project-card');
    ring.classList.toggle('is-view', !!v);
    ring.classList.toggle('is-link', !v && !!l);
    ring.textContent = v ? 'View' : '';
  });
  addEventListener('mousedown', function () { ring.classList.add('is-down'); });
  addEventListener('mouseup', function () { ring.classList.remove('is-down'); });

  /* --- 3D tilt on cards (delegated, so dynamically rendered cards work too) --- */
  var TILT = '.project-card, .skill-category-card, .cert-card, .experience-card, .timeline-item, .contact-info-card';
  var cur = null;
  document.addEventListener('mousemove', function (e) {
    var c = e.target.closest(TILT);
    if (cur && cur !== c) release(cur);
    if (!c) return;
    cur = c; c.classList.add('tilt', 'is-tilting');
    var r = c.getBoundingClientRect();
    var px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
    c.style.setProperty('--ry', (px * 7).toFixed(2) + 'deg');
    c.style.setProperty('--rx', (-py * 7).toFixed(2) + 'deg');
    c.style.setProperty('--ty', '-4px');
  });
  function release(c) {
    c.classList.remove('is-tilting');
    c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); c.style.setProperty('--ty', '0px');
    cur = null;
  }
  document.addEventListener('mouseleave', function () { if (cur) release(cur); });
})();
