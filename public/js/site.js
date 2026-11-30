// NEXDAN site behaviours. External file because the CSP forbids inline scripts.
//  1. [data-live] visuals play once in view; [data-count] numbers count up once.
//  2. Header disclosures ([data-drop], [data-menu]): Escape, outside click, one open at a time.
//  3. Tabs ([data-tabs]): ARIA tabs with arrow keys (mirrored in RTL) and a sliding indicator.
//  4. Calculators ([data-roi]): compute from the visitor's inputs only; the reason-code table
//     ([data-codes]) filters by search and group.
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canLive = 'IntersectionObserver' in window && !reduce;
  var fmtCache = {};
  function fmt(n, d, noGroup) {
    var k = (d || 0) + (noGroup ? 'n' : '');
    if (!fmtCache[k]) fmtCache[k] = new Intl.NumberFormat('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0, useGrouping: !noGroup });
    return fmtCache[k].format(n);
  }

  /* ---------------- 1. Play once in view ---------------- */
  if (canLive) {
    root.classList.add('live-ready');
    var counters = [];
    document.querySelectorAll('[data-count]').forEach(function (el) {
      if (prepRoll(el)) counters.push(el);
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
  }

  // Per-digit roll (Charles Liu: never count through every value; only digits move).
  // Each digit is a hidden copy of the final glyph (keeps width and baseline, so no layout
  // shift) with a 0-9 strip over it. Screen readers get the full value once, as text.
  function prepRoll(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (isNaN(target)) return false;
    var final = fmt(target, +el.getAttribute('data-decimals') || 0, el.getAttribute('data-group') === 'false');
    var sr = document.createElement('span');
    sr.className = 'visually-hidden';
    sr.textContent = final;
    var vis = document.createElement('span');
    vis.className = 'roll';
    vis.setAttribute('aria-hidden', 'true');
    var n = 0;
    final.split('').forEach(function (ch) {
      if (!/[0-9]/.test(ch)) { vis.appendChild(document.createTextNode(ch)); return; }
      var d = document.createElement('span');
      d.className = 'digit';
      d.style.setProperty('--n', n++);
      d.setAttribute('data-d', ch);
      d.innerHTML = '<span class="ghost">' + ch + '</span><span class="strip"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></span>';
      vis.appendChild(d);
    });
    el.textContent = '';
    el.appendChild(sr);
    el.appendChild(vis);
    return true;
  }
  function countUp(el) {
    el.querySelectorAll('.digit').forEach(function (d) { d.style.setProperty('--d', d.getAttribute('data-d')); });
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

  /* ---------------- 4. Calculators ---------------- */
  // Outputs carry their formula (plain arithmetic over input names) in data-formula. A tiny
  // parser evaluates it: numbers, names, + - * / and parentheses. No eval (CSP).
  function evaluate(expr, vars) {
    var toks = expr.match(/[A-Za-z_][A-Za-z0-9_]*|\d+(?:\.\d+)?|[-+*\/()]/g) || [];
    var i = 0;
    function peek() { return toks[i]; }
    function next() { return toks[i++]; }
    function primary() {
      var t = next();
      if (t === '(') { var v = sum(); next(); return v; }
      if (t === '-') return -primary();
      if (t && /^\d/.test(t)) return parseFloat(t);
      if (t && Object.prototype.hasOwnProperty.call(vars, t)) return vars[t];
      return NaN;
    }
    function product() {
      var v = primary();
      while (peek() === '*' || peek() === '/') { var op = next(); var r = primary(); v = op === '*' ? v * r : v / r; }
      return v;
    }
    function sum() {
      var v = product();
      while (peek() === '+' || peek() === '-') { var op = next(); var r = product(); v = op === '+' ? v + r : v - r; }
      return v;
    }
    return sum();
  }
  document.querySelectorAll('[data-roi]').forEach(function (box) {
    var inputs = Array.prototype.slice.call(box.querySelectorAll('input[name]'));
    function update() {
      var vars = {};
      inputs.forEach(function (el) {
        var v = parseFloat(String(el.value).replace(/[^0-9.]/g, ''));
        var min = el.min !== '' ? +el.min : 0, max = el.max !== '' ? +el.max : Infinity;
        if (isNaN(v)) v = 0;
        v = Math.max(0, Math.min(max, v));
        vars[el.name] = v;
        if (el.type === 'range') {
          el.style.setProperty('--p', ((v - min) / (max - min) * 100) + '%');
          var show = box.querySelector('[data-show="' + el.name + '"]');
          if (show) show.textContent = v + '%';
        }
      });
      box.querySelectorAll('[data-formula]').forEach(function (o) {
        var r = evaluate(o.getAttribute('data-formula'), vars);
        o.textContent = isFinite(r) ? fmt(Math.round(r)) : '0';
      });
    }
    box.addEventListener('input', update);
    update();
  });

  /* ---------------- 4b. Reason code table ---------------- */
  // Search by code or words, filter by group; every row stays in the HTML for crawlers.
  document.querySelectorAll('[data-codes]').forEach(function (box) {
    var q = box.querySelector('[data-codes-q]');
    var chips = Array.prototype.slice.call(box.querySelectorAll('[data-group]'));
    var blocks = Array.prototype.slice.call(box.querySelectorAll('[data-group-block]'));
    var count = box.querySelector('[data-codes-count]');
    var empty = box.querySelector('[data-codes-empty]');
    var group = '';
    function apply() {
      var term = (q && q.value || '').trim().toLowerCase();
      var total = 0;
      blocks.forEach(function (b) {
        var inGroup = !group || b.getAttribute('data-group-block') === group;
        var shown = 0;
        b.querySelectorAll('[data-row]').forEach(function (r) {
          var hit = inGroup && (!term || r.getAttribute('data-search').indexOf(term) !== -1);
          r.hidden = !hit;
          if (hit) shown++;
        });
        b.hidden = shown === 0;
        total += shown;
      });
      if (count) count.textContent = total;
      if (empty) empty.hidden = total !== 0;
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        group = c.getAttribute('data-group');
        chips.forEach(function (o) { o.setAttribute('aria-pressed', o === c ? 'true' : 'false'); });
        apply();
      });
    });
    if (q) q.addEventListener('input', apply);
  });

})();
