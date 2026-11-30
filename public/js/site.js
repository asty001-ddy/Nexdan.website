// NEXDAN site behaviours. External file because the CSP forbids inline scripts.
//  1. [data-live] visuals play once in view; [data-count] numbers count up once.
//  2. Header disclosures ([data-drop], [data-menu]): Escape, outside click, one open at a time.
//  3. Tabs ([data-tabs]): ARIA tabs with arrow keys (mirrored in RTL) and a sliding indicator.
//  4. Claims calculator ([data-roi]): computes from the visitor's inputs only.
//  5. Copy-to-clipboard buttons ([data-copy]) used by the old home page.
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canLive = 'IntersectionObserver' in window && !reduce;
  var fmtCache = {};
  function fmt(n, d) {
    var k = d || 0;
    if (!fmtCache[k]) fmtCache[k] = new Intl.NumberFormat('en-US', { minimumFractionDigits: k, maximumFractionDigits: k });
    return fmtCache[k].format(n);
  }

  /* ---------------- 1. Play once in view ---------------- */
  if (canLive) {
    root.classList.add('live-ready');
    var counters = [];
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var target = parseFloat(el.getAttribute('data-count'));
      if (isNaN(target)) return;
      // Lock the width of the final value so nothing shifts while digits change (CLS 0).
      el.style.minWidth = el.getBoundingClientRect().width + 'px';
      el.textContent = fmt(0, +el.getAttribute('data-decimals') || 0);
      counters.push(el);
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        io.unobserve(el);
        if (el.hasAttribute('data-count')) countUp(el);
        else el.classList.add('is-live');
      });
    }, { threshold: 0.3, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('[data-live]').forEach(function (el) { io.observe(el); });
    counters.forEach(function (el) { io.observe(el); });
    // Old home page: its figures count up too.
    document.querySelectorAll('.ambition .num:not([data-count])').forEach(function (el) {
      el.setAttribute('data-legacy', '');
      io.observe(el);
    });
  }

  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = +el.getAttribute('data-decimals') || 0;
    var start = performance.now(), dur = 1200;
    function frame(now) {
      var p = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased, dec);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- 2. Header disclosures ---------------- */
  var drops = Array.prototype.slice.call(document.querySelectorAll('[data-drop], [data-menu]'));
  drops.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) drops.forEach(function (o) { if (o !== d) o.open = false; });
      if (d.hasAttribute('data-menu')) root.classList.toggle('menu-open', d.open);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    drops.forEach(function (d) {
      if (d.open) { d.open = false; var s = d.querySelector('summary'); if (s) s.focus(); }
    });
  });
  document.addEventListener('click', function (e) {
    drops.forEach(function (d) { if (d.open && !d.contains(e.target)) d.open = false; });
  });
  // Close the dropdown after keyboard focus leaves it.
  document.querySelectorAll('[data-drop]').forEach(function (d) {
    d.addEventListener('focusout', function (e) { if (d.open && e.relatedTarget && !d.contains(e.relatedTarget)) d.open = false; });
  });
  var wide = matchMedia('(min-width: 1080px)');
  var onWide = function () { if (wide.matches) document.querySelectorAll('[data-menu]').forEach(function (m) { m.open = false; }); };
  if (wide.addEventListener) wide.addEventListener('change', onWide);

  /* ---------------- 3. Tabs ---------------- */
  document.querySelectorAll('[data-tabs]').forEach(function (box) {
    var list = box.querySelector('[role="tablist"]');
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    var glider = list.querySelector('.glider');
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    box.classList.add('tabs-ready');
    function place(tab) {
      if (!glider) return;
      glider.style.setProperty('--x', tab.offsetLeft + 'px');
      glider.style.setProperty('--w', tab.offsetWidth + 'px');
    }
    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        if (panels[j]) panels[j].hidden = !on;
      });
      place(tabs[i]);
      if (focus) tabs[i].focus();
    }
    var start = 0;
    panels.forEach(function (p, j) { if (p && location.hash === '#' + p.id) start = j; });
    select(start, false);
    requestAnimationFrame(function () { if (glider && !reduce) glider.classList.add('ready'); });
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { select(i, false); }); });
    list.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var rtl = getComputedStyle(list).direction === 'rtl';
      var next = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
      if (next) { e.preventDefault(); select((i + next + tabs.length) % tabs.length, true); }
      else if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      else if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
    });
    window.addEventListener('resize', function () {
      var cur = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0];
      if (cur) place(cur);
    });
  });

  /* ---------------- 4. Claims calculator ---------------- */
  document.querySelectorAll('[data-roi]').forEach(function (box) {
    var get = function (n) {
      var el = box.querySelector('[name="' + n + '"]');
      var v = el ? parseFloat(String(el.value).replace(/[^0-9.]/g, '')) : 0;
      return isNaN(v) || v < 0 ? 0 : v;
    };
    var out = function (k, v) { var o = box.querySelector('[data-out="' + k + '"]'); if (o) o.textContent = fmt(Math.round(v)); };
    var show = function (k, v) { var o = box.querySelector('[data-show="' + k + '"]'); if (o) o.textContent = v + '%'; };
    function update() {
      var claims = get('claims'), value = get('value');
      var rate = Math.min(100, get('rate')), prev = Math.min(100, get('preventable'));
      var total = claims * value;
      var rejected = total * rate / 100;
      var saved = rejected * prev / 100;
      out('rejected', rejected); out('protected', saved); out('year', saved * 12);
      show('rate', rate); show('preventable', prev);
      box.style.setProperty('--rej', total ? (rejected / total).toFixed(4) : 0);
      box.style.setProperty('--prot', total ? (saved / total).toFixed(4) : 0);
    }
    box.addEventListener('input', update);
    update();
  });

  /* ---------------- 5. Copy (old home) ---------------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(btn.dataset.copy).then(function () {
        btn.classList.add('done');
        var status = btn.parentNode.querySelector('.copied');
        if (status) status.textContent = btn.dataset.done;
        clearTimeout(btn._t);
        btn._t = setTimeout(function () { btn.classList.remove('done'); if (status) status.textContent = ''; }, 1800);
      });
    });
  });
})();
