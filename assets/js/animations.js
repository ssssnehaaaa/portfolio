/**
 * Live motion layer — certificate scroll story, scroll progress, gentle reveals.
 * Safe by design: if anything here fails, the original certificate grid and
 * all content stay visible.
 */
(function () {
  'use strict';

  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var finePointer = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  /* ------------------------------------------------------------------
     CERTIFICATE SCROLL STORY
     ------------------------------------------------------------------ */
  var storyCleanup = null;

  window.buildCertStory = function (certs) {
    if (storyCleanup) { storyCleanup(); storyCleanup = null; }

    var section = document.getElementById('certifications');
    var grid = document.getElementById('certificationsGrid');
    if (!section || !grid) return;

    var stale = document.getElementById('certStory');
    if (stale) stale.remove();
    section.classList.remove('cert-story-on');

    // Reduced motion or a single certificate: keep the regular grid.
    if (reduce || !certs || certs.length < 2) return;

    var n = certs.length;
    var fallbackImg = 'assets/images/cert-ai-hackathon-2026.jpg';

    var eyeIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
    var expandIcon = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
    var chevron = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6 6-6"/></svg>';

    var itemsHtml = certs.map(function (c, i) {
      return '<article class="cs-item" data-i="' + i + '" aria-hidden="true">' +
        '<span class="cs-pill">' + esc(c.tag || 'Credential') + '</span>' +
        '<span class="cs-date">' + esc(c.date) + '</span>' +
        '<h3 class="cs-title">' + esc(c.title) + '</h3>' +
        '<p class="cs-issuer">' + esc(c.issuer) + '</p>' +
        '<p class="cs-desc">' + esc(c.desc || '') + '</p>' +
        '<button type="button" class="btn btn-secondary cs-open" data-i="' + i + '"><span>View credential</span>' + eyeIcon + '</button>' +
        '</article>';
    }).join('');

    var dotsHtml = certs.map(function (c, i) {
      return '<button type="button" class="cs-dot" data-i="' + i + '" aria-label="Go to certificate ' + (i + 1) + ': ' + esc(c.title) + '"></button>';
    }).join('');

    var cardsHtml = certs.map(function (c, i) {
      return '<button type="button" class="cs-card" data-i="' + i + '" tabindex="-1" aria-label="Open certificate: ' + esc(c.title) + '">' +
        '<span class="cs-card-inner">' +
        '<img src="' + esc(c.img || fallbackImg) + '" alt="' + esc(c.title) + '" decoding="async">' +
        '<span class="cs-fallback">' + esc(c.title) + '</span>' +
        '<span class="cs-zoom" aria-hidden="true">' + expandIcon + 'View full size</span>' +
        '</span></button>';
    }).join('');

    var wrap = document.createElement('div');
    wrap.className = 'cert-story';
    wrap.id = 'certStory';
    wrap.style.setProperty('--cs-n', n);
    wrap.innerHTML =
      '<div class="cs-stage">' +
        '<div class="cs-text">' +
          '<div class="cs-copy">' + itemsHtml + '</div>' +
          '<div class="cs-nav"><div class="cs-dots">' + dotsHtml + '</div><span class="cs-count" aria-live="polite"></span></div>' +
          '<p class="cs-hint">' + chevron + '<span>Keep scrolling for the next certificate</span></p>' +
        '</div>' +
        '<div class="cs-visual"><div class="cs-glow"></div>' + cardsHtml + '</div>' +
      '</div>';

    grid.insertAdjacentElement('afterend', wrap);
    section.classList.add('cert-story-on');

    var stage = wrap.querySelector('.cs-stage');
    var visual = wrap.querySelector('.cs-visual');
    var count = wrap.querySelector('.cs-count');
    var items = [].slice.call(wrap.querySelectorAll('.cs-item'));
    var dots = [].slice.call(wrap.querySelectorAll('.cs-dot'));
    var cards = [].slice.call(wrap.querySelectorAll('.cs-card'));

    [].slice.call(wrap.querySelectorAll('.cs-card img')).forEach(function (im) {
      im.addEventListener('error', function () { im.parentElement.classList.add('no-img'); });
    });

    var stickyTop = 0, pos = 0, target = 0, raf = 0, active = -1;

    function readStickyTop() { stickyTop = parseFloat(getComputedStyle(stage).top) || 0; }

    // Continuous position 0 … n-1, smoothed with silky hermite interpolation
    function readTarget() {
      var range = wrap.offsetHeight - stage.offsetHeight;
      var top = wrap.getBoundingClientRect().top;
      var p = range > 0 ? clamp((stickyTop - top) / range, 0, 1) : 0;
      var t = p * (n - 1);
      var i = Math.min(Math.floor(t), n - 2);
      var f = t - i;
      // Smoothstep interpolation (3*f^2 - 2*f^3) ensures zero jank or sharp plateau
      var e = f * f * (3 - 2 * f);
      return i + e;
    }

    function setActive(a) {
      active = a;
      items.forEach(function (el, j) {
        el.classList.toggle('is-active', j === a);
        el.classList.toggle('is-past', j < a);
        el.setAttribute('aria-hidden', j === a ? 'false' : 'true');
      });
      cards.forEach(function (el, j) {
        el.classList.toggle('is-front', j === a);
        el.setAttribute('tabindex', j === a ? '0' : '-1');
      });
      dots.forEach(function (el, j) {
        if (j === a) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current');
      });
      count.textContent = (a + 1) + ' of ' + n;
    }

    function render() {
      cards.forEach(function (el, i) {
        var d = i - pos, ad = Math.abs(d), x, y, rot, s, o, z;
        if (d > 0) {            // still to come: slides in from the right
          x = d * 112; y = d * 4; rot = d * 6; s = 1;
          o = clamp((1.18 - d) / 0.5, 0, 1);
          z = 300 - Math.round(d * 10);
        } else {                // already seen: tucks back behind the newest
          x = -ad * 5; y = -ad * 7; rot = -ad * 2.5;
          s = 1 - Math.min(ad, 3) * 0.07;
          o = clamp(1 - ad * 0.55, 0, 1);
          z = 200 - Math.round(ad * 10);
        }
        el.style.transform = 'translate(-50%,-50%) translate3d(' + x.toFixed(2) + '%,' + y.toFixed(2) + '%,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
        el.style.opacity = o.toFixed(3);
        el.style.zIndex = z;
        el.style.visibility = o <= 0.001 ? 'hidden' : 'visible';
      });
      var a = Math.round(pos);
      if (a !== active) setActive(a);
      wrap.classList.toggle('cs-started', pos > 0.25);
    }

    var lastTime = 0;
    function tick(now) {
      raf = 0;
      if (!lastTime) lastTime = now || performance.now();
      var dt = Math.min(((now || performance.now()) - lastTime) / 1000, 0.05);
      lastTime = now || performance.now();
      var diff = target - pos;
      if (Math.abs(diff) < 0.0005) {
        pos = target;
        lastTime = 0;
      } else {
        // Frame-rate independent exponential damping for 60/120/144Hz butter-smooth glide
        pos += diff * (1 - Math.exp(-9.5 * dt));
      }
      render();
      if (pos !== target) raf = requestAnimationFrame(tick);
    }

    function onScroll() {
      target = readTarget();
      if (!raf) {
        lastTime = 0;
        raf = requestAnimationFrame(tick);
      }
    }

    function onResize() { readStickyTop(); onScroll(); }

    function goTo(i) {
      var range = wrap.offsetHeight - stage.offsetHeight;
      var wrapTop = wrap.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: wrapTop - stickyTop + (i / (n - 1)) * range, behavior: 'smooth' });
    }

    // The original (hidden) grid owns the full-size certificate modal; reuse it.
    function openCert(i) {
      var card = grid.children[i];
      var btn = card && card.querySelector('.btn-cert-view');
      if (btn) btn.click();
    }

    wrap.addEventListener('click', function (e) {
      var dot = e.target.closest('.cs-dot');
      var open = e.target.closest('.cs-open');
      var card = e.target.closest('.cs-card');
      if (dot) goTo(+dot.getAttribute('data-i'));
      else if (open) openCert(+open.getAttribute('data-i'));
      else if (card) {
        var i = +card.getAttribute('data-i');
        if (i === active) openCert(i); else goTo(i);
      }
    });

    function tilt(e) {
      var r = visual.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      visual.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg');
      visual.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg');
    }
    function untilt() {
      visual.style.setProperty('--ry', '0deg');
      visual.style.setProperty('--rx', '0deg');
    }
    if (finePointer) {
      visual.addEventListener('mousemove', tilt);
      visual.addEventListener('mouseleave', untilt);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    window.addEventListener('load', onResize);

    readStickyTop();
    pos = target = readTarget();
    render();

    storyCleanup = function () {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('load', onResize);
      if (raf) cancelAnimationFrame(raf);
      wrap.remove();
      section.classList.remove('cert-story-on');
    };
  };


  /* ------------------------------------------------------------------
     EXTRA MOTION HELPERS
     ------------------------------------------------------------------ */

  // Hero numbers (3.35, 5.00, 2027) count up once on load
  function initCountUp() {
    if (reduce) return;
    [].slice.call(document.querySelectorAll('.stat-number')).forEach(function (el) {
      var node = el.firstChild;
      if (!node || node.nodeType !== 3) return;
      var raw = node.nodeValue.trim();
      var end = parseFloat(raw);
      if (isNaN(end)) return;
      var dec = (raw.split('.')[1] || '').length;
      var start = end >= 1000 ? end - 7 : 0;   // years roll a few steps, GPAs count from 0
      var t0 = null, dur = 1300;
      node.nodeValue = start.toFixed(dec);
      function step(ts) {
        if (t0 === null) t0 = ts;
        var k = clamp((ts - t0) / dur, 0, 1);
        var e = 1 - Math.pow(1 - k, 3);
        node.nodeValue = (start + (end - start) * e).toFixed(dec);
        if (k < 1) requestAnimationFrame(step); else node.nodeValue = raw;
      }
      setTimeout(function () { requestAnimationFrame(step); }, 500);
    });
  }

  // Hero buttons lean slightly towards the cursor
  function initMagnet() {
    if (reduce || !finePointer) return;
    [].slice.call(document.querySelectorAll('.hero-actions .btn, .site-header .btn-primary')).forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = e.clientX - (r.left + r.width / 2);
        var y = e.clientY - (r.top + r.height / 2);
        el.style.translate = (x * 0.18).toFixed(1) + 'px ' + (y * 0.28).toFixed(1) + 'px';
      });
      el.addEventListener('mouseleave', function () { el.style.translate = ''; });
    });
  }

  // Skill pills, course tags and similar chips pop in one by one
  function initPop() {
    if (reduce || !('IntersectionObserver' in window)) return;
    var groups = [].slice.call(document.querySelectorAll('.skill-pills, .soft-skills-tags, .exp-tags'));
    [].slice.call(document.querySelectorAll('.tag')).forEach(function (t) {
      if (groups.indexOf(t.parentElement) < 0) groups.push(t.parentElement);
    });
    groups.forEach(function (g) {
      [].slice.call(g.children).forEach(function (c, i) { c.style.setProperty('--i', i); });
      g.classList.add('pop-wait');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var g = en.target;
        io.unobserve(g);
        g.classList.add('pop-go');
        setTimeout(function () { g.classList.remove('pop-wait', 'pop-go'); }, 1400 + g.children.length * 55);
      });
    }, { threshold: 0.3 });
    groups.forEach(function (g) { io.observe(g); });
  }

  // Back-to-top button
  function initToTop() {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'to-top';
    b.setAttribute('aria-label', 'Back to top');
    b.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    document.body.appendChild(b);
    var shown = false;
    window.addEventListener('scroll', function () {
      var s = window.pageYOffset > 700;
      if (s !== shown) { shown = s; b.classList.toggle('is-shown', s); }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------
     PAGE LIFE: progress bar, header shadow, reveals, skill bars
     ------------------------------------------------------------------ */
  function initLiveMotion() {
    var root = document.documentElement;
    var header = document.querySelector('.site-header');

    initToTop();
    initCountUp();
    initMagnet();
    initPop();

    if (!reduce) {
      var bar = document.createElement('div');
      bar.className = 'scroll-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);
    }

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var max = root.scrollHeight - root.clientHeight;
        var y = window.pageYOffset;
        if (bar) bar.style.transform = 'scaleX(' + clamp(max > 0 ? y / max : 0, 0, 1).toFixed(4) + ')';
        if (header) header.classList.toggle('is-scrolled', y > 8);
        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Skill bars: fill when they scroll into view
    var fills = [].slice.call(document.querySelectorAll('.progress-fill'));
    var fillTargets = fills.map(function (f) { return f.getAttribute('data-width') || f.style.width || '85%'; });
    var canObserve = 'IntersectionObserver' in window;

    if (reduce || !canObserve) {
      fills.forEach(function (f, i) { f.style.width = fillTargets[i]; });
      return;
    }

    fills.forEach(function (f) {
      f.style.transition = 'none';
      f.style.width = '0%';
      void f.offsetWidth;
      f.style.transition = '';
    });
    var barIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        barIO.unobserve(en.target);
        var idx = fills.indexOf(en.target.querySelector('.progress-fill'));
        if (idx > -1) fills[idx].style.width = fillTargets[idx];
      });
    }, { threshold: 0.4 });
    fills.forEach(function (f) { barIO.observe(f.parentElement); });

    // Section reveals (cards that enter together are staggered)
    var SEL = '.section-header, .timeline-item, .skill-category-card, .experience-card, .exp-highlight, .project-card, .projects-empty-card, .contact-info-card, .contact-form-card';
    var targets = [].slice.call(document.querySelectorAll(SEL));
    targets.forEach(function (el) {
      el.classList.add('lv');
      if (el.matches('.timeline-item, .contact-info-card')) el.classList.add('lv-left');
      else if (el.matches('.contact-form-card')) el.classList.add('lv-right');
      else if (el.matches('.experience-card')) el.classList.add('lv-zoom');
    });
    root.classList.add('lv-on');

    var io = new IntersectionObserver(function (entries) {
      var j = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        el.style.setProperty('--lv-d', (j * 0.09).toFixed(2) + 's');
        el.classList.add('lv-in');
        setTimeout(function () {
          el.classList.remove('lv', 'lv-in', 'lv-left', 'lv-right', 'lv-zoom');
          el.style.removeProperty('--lv-d');
        }, 1000 + j * 90);
        j++;
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (el) { io.observe(el); });
  }

  function ensureStory() {
    if (document.getElementById('certStory') || typeof getPortfolioData !== 'function') return;
    var d = getPortfolioData();
    if (d && d.certificates) window.buildCertStory(d.certificates);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLiveMotion);
  } else {
    initLiveMotion();
    ensureStory();
  }
})();
