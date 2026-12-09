// NEXDAN site behaviours. External file because the CSP forbids inline scripts.
//  1. [data-live] visuals play once in view; [data-count] numbers count up once.
//  2. Header disclosures ([data-drop], [data-menu]): Escape, outside click, one open at a time.
//  3. Tabs ([data-tabs]): ARIA tabs with arrow keys (mirrored in RTL) and a sliding indicator.
//  4. Calculators ([data-roi]): compute from the visitor's inputs only; the reason-code table
//     ([data-codes]) filters by search and group.
(function () {
  'use strict';

  /* ---------------- 0. Old single-page anchors ---------------- */
  // The first site was one page with sections at /#products, /#about, /#contact... A hash never
  // reaches the server, so bookmarks to those are sent to the page that replaced the section here.
  // Only on the two home pages, and only for ids the new home page does not have.
  (function () {
    var p = location.pathname;
    if (p !== '/' && p !== '/en/') return;
    var to = { products: 'claims/', claims: 'claims/', agents: 'ai-agents/', solutions: 'solutions/',
      moat: 'saudi-ai/', ambition: 'saudi-ai/', about: 'about/', team: 'about/', contact: 'contact/' }[location.hash.slice(1)];
    if (to && !document.getElementById(location.hash.slice(1))) location.replace(p + to);
  })();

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
  // The start frames are gated in CSS by @media (scripting: enabled) and
  // (prefers-reduced-motion: no-preference); this only has to add .is-live when in view.
  if (canLive) {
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
      // The 0-9 strip is drawn with CSS generated content, so it is never page text (copy,
      // crawlers, summarisers see only the real value).
      d.innerHTML = '<span class="ghost">' + ch + '</span><span class="strip"></span>';
      vis.appendChild(d);
    });
    el.textContent = '';
    el.appendChild(sr);
    el.appendChild(vis);
    return true;
  }
  function countUp(el) {
    var ds = el.querySelectorAll('.digit');
    ds.forEach(function (d) { d.style.setProperty('--d', d.getAttribute('data-d')); });
    // When the roll ends, leave plain text behind: the value, once, as normal selectable text.
    setTimeout(function () {
      var sr = el.querySelector('.visually-hidden');
      if (sr) el.textContent = sr.textContent;
    }, 1100 + ds.length * 70 + 200);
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
  // Number fields: Arabic-Indic and Persian digits become Latin, anything else (minus, "e",
  // separators, letters) is dropped as it is typed, and values above the maximum are clamped at
  // once, so the field always shows the number used. Empty, low or clamped values show the hint.
  function digitsOnlyKeep(s) {
    return String(s).replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x0660; })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 0x06F0; });
  }
  function digitsOnly(s) {
    return String(s).replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x0660; })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 0x06F0; })
      .replace(/[^0-9]/g, '').replace(/^0+(?=\d)/, '');
  }
  document.querySelectorAll('[data-roi]').forEach(function (box) {
    var inputs = Array.prototype.slice.call(box.querySelectorAll('input[name]'));
    function hintFor(el) { var h = el.getAttribute('aria-describedby'); return h ? document.getElementById(h) : null; }
    function update() {
      var vars = {};
      inputs.forEach(function (el) {
        var min, max, v;
        if (el.type === 'range') {
          min = +el.min; max = +el.max; v = parseFloat(el.value);
          if (isNaN(v)) v = min;
        } else {
          var clean = digitsOnly(el.value);
          if (clean !== el.value) el.value = clean;
          min = +el.getAttribute('data-min') || 0; max = +el.getAttribute('data-max') || Infinity;
          v = clean === '' ? NaN : parseInt(clean, 10);
          // Above the maximum: the field is set to the maximum at once, so it shows the value
          // used, and the hint says why. Empty or below the minimum: the hint shows and the
          // field is marked invalid; the results use what is typed (0 when empty).
          var clamped = v > max;
          if (clamped) { v = max; el.value = String(max); }
          var low = isNaN(v) || v < min;
          var hint = hintFor(el);
          if (hint) hint.hidden = !(low || clamped);
          el.toggleAttribute('aria-invalid', low);
          if (isNaN(v)) v = 0;
        }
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
    // Forgiving match: Arabic-Indic digits, ة/ه, أ/إ/آ/ا, ى/ي, diacritics and tatweel, and spaces
    // and hyphens are all ignored on both sides ("BE 1 4" finds BE-1-4, «الموافقه» finds «الموافقة»).
    function norm(t) {
      return digitsOnlyKeep(String(t || '').toLowerCase())
        .replace(/[\u064B-\u0652\u0640]/g, '').replace(/[\u0623\u0625\u0622]/g, '\u0627')
        .replace(/\u0629/g, '\u0647').replace(/\u0649/g, '\u064A').replace(/[\s\-\u2010-\u2014_.]/g, '');
    }
    box.querySelectorAll('[data-row]').forEach(function (r) { r.setAttribute('data-norm', norm(r.getAttribute('data-search'))); });
    function apply() {
      var term = norm(q && q.value);
      var total = 0;
      blocks.forEach(function (b) {
        var inGroup = !group || b.getAttribute('data-group-block') === group;
        var shown = 0;
        b.querySelectorAll('[data-row]').forEach(function (r) {
          var hit = inGroup && (!term || r.getAttribute('data-norm').indexOf(term) !== -1);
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

  /* ---------------- 5. Calculator → free review link ---------------- */
  // The CTA under the claims calculator carries the visitor's own figure (?n=) so the form can
  // mention it. Only their inputs are used; nothing here estimates a NEXDAN result.
  document.querySelectorAll('[data-roi]').forEach(function (box) {
    var link = box.querySelector('[data-roi-link]');
    if (!link) return;
    var base = link.getAttribute('href');
    var out = box.querySelector('[data-roi-next] output');
    function sync() {
      var n = out ? parseInt(String(out.textContent).replace(/[^0-9]/g, ''), 10) : NaN;
      var hash = base.indexOf('#') > -1 ? base.slice(base.indexOf('#')) : '';
      var path = hash ? base.slice(0, base.indexOf('#')) : base;
      link.setAttribute('href', n > 0 ? path + (path.indexOf('?') > -1 ? '&' : '?') + 'n=' + n + hash : base);
    }
    box.addEventListener('input', function () { requestAnimationFrame(sync); });
    sync();
  });

  /* ---------------- 6. Request form ---------------- */
  // Pre-select the interest from ?interest= or the referring page, carry the calculator figure,
  // keep the submit label in step with the choice, and validate in the page's language.
  var params = new URLSearchParams(location.search);
  var refInterest = {
    '/claims/': 'claims-review', '/guides/nphies-claim-rejections/': 'claims-review',
    '/ai-agents/receptionist/': 'receptionist', '/ai-agents/documentation/': 'documentation',
    '/ai-agents/patient-follow-up/': 'follow-up', '/solutions/': 'solutions'
  };
  function interestFromReferrer() {
    try {
      var r = new URL(document.referrer);
      if (r.origin !== location.origin) return '';
      return refInterest[r.pathname.replace(/^\/en\//, '/')] || '';
    } catch (e) { return ''; }
  }
  function toLatinDigits(s) {
    return String(s).replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 0x0660; })
      .replace(/[۰-۹]/g, function (d) { return d.charCodeAt(0) - 0x06F0; });
  }
  function normPhone(v) {
    v = toLatinDigits(v).trim();
    var plus = v.charAt(0) === '+';
    v = v.replace(/[^0-9]/g, '');
    return (plus ? '+' : '') + v;
  }
  var phoneOk = /^(05\d{8}|5\d{8}|\+9665\d{8}|009665\d{8}|9665\d{8})$/;
  var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  document.querySelectorAll('[data-form]').forEach(function (form) {
    form.setAttribute('novalidate', '');
    form.classList.add('js-validate');
    var submitBy = {};
    try { submitBy = JSON.parse(form.getAttribute('data-submit-by') || '{}'); } catch (e) {}
    var btn = form.querySelector('[data-submit]');
    var btnLabel = btn && btn.querySelector('span');
    var summary = form.querySelector('[data-form-summary]');
    var radios = Array.prototype.slice.call(form.querySelectorAll('input[name="interest"]'));
    var choice = form.querySelector('.choice');
    var source = form.querySelector('[data-source]');

    // Where the visitor came from (path only), for the team's routing; never the query string.
    if (source) {
      try { var r = new URL(document.referrer); if (r.origin === location.origin) source.value = r.pathname; } catch (e) {}
      if (params.get('n')) source.value = (source.value || '') + ' (calculator)';
    }

    function setLabel() {
      var on = radios.filter(function (x) { return x.checked; })[0];
      if (btnLabel && on && submitBy[on.value]) btnLabel.textContent = submitBy[on.value];
    }
    var want = params.get('interest') || interestFromReferrer();
    radios.forEach(function (x) {
      if (x.value === want) x.checked = true;
      x.addEventListener('change', function () { setLabel(); check(choice, true); });
    });
    setLabel();

    var n = parseInt(params.get('n') || '', 10);
    var msg = form.querySelector('textarea[name="message"]');
    var tpl = form.getAttribute('data-calc-msg');
    if (msg && tpl && want === 'claims-review' && n > 0 && n < 10000000 && !msg.value) msg.value = tpl.replace('{n}', new Intl.NumberFormat('en-US').format(n));

    // Validation: on blur and on submit; while a field shows an error, re-check as they type
    // so the message clears the moment it is fixed (never shown on the first keystroke).
    function fieldOf(el) { return el.closest('.field'); }
    function problem(el) {
      if (el.type === 'radio') return radios.some(function (x) { return x.checked; }) ? '' : 'required';
      var v = el.value.trim();
      if (!v) return el.required ? 'required' : '';
      if (el.type === 'email' && !emailOk.test(v)) return 'format';
      if (el.type === 'tel' && !phoneOk.test(normPhone(v))) return 'format';
      if (el.maxLength > 0 && v.length > el.maxLength) return 'format';
      return '';
    }
    function check(field, show) {
      if (!field) return true;
      var el = field.querySelector('input:not([type="hidden"]), select, textarea');
      if (!el) return true;
      var p = problem(el);
      var err = field.querySelector('.error');
      if (p && show) {
        if (err) err.textContent = err.getAttribute(p === 'required' ? 'data-err-required' : 'data-err-format') || err.textContent;
        field.classList.add('is-invalid');
        (el.type === 'radio' ? radios : [el]).forEach(function (x) { x.setAttribute('aria-invalid', 'true'); });
      } else if (!p) {
        field.classList.remove('is-invalid');
        (el.type === 'radio' ? radios : [el]).forEach(function (x) { x.removeAttribute('aria-invalid'); });
      }
      return !p;
    }
    var fields = Array.prototype.slice.call(form.querySelectorAll('.field'));
    fields.forEach(function (field) {
      var el = field.querySelector('input:not([type="radio"]):not([type="hidden"]), select, textarea');
      if (!el) return;
      el.addEventListener('blur', function () {
        if (el.type === 'tel' && el.value.trim()) el.value = normPhone(el.value);
        if (el.value.trim() || field.classList.contains('is-invalid')) check(field, true);
      });
      el.addEventListener('input', function () { if (field.classList.contains('is-invalid')) check(field, true); });
    });

    form.addEventListener('submit', function (e) {
      var tel = form.querySelector('input[type="tel"]');
      if (tel && tel.value.trim()) tel.value = normPhone(tel.value);
      var first = null;
      fields.forEach(function (f) { if (!check(f, true) && !first) first = f; });
      if (first) {
        e.preventDefault();
        if (summary) { summary.hidden = false; }
        var target = first.querySelector('input:not([type="hidden"]), select, textarea');
        if (target) target.focus();
        return;
      }
      if (summary) summary.hidden = true;
      // The style guide's specimen form is not wired to the handler: never send it anywhere.
      if (form.hasAttribute('data-specimen')) { e.preventDefault(); return; }
      if (btn) {
        btn.setAttribute('aria-busy', 'true');
        if (btnLabel && form.getAttribute('data-sending')) btnLabel.textContent = form.getAttribute('data-sending');
      }
      // The thank-you page tailors "what to prepare" to the choice (a per-tab convenience only;
      // the handler picks the thank-you page from the hidden language field).
      var on = radios.filter(function (x) { return x.checked; })[0];
      try { if (on) sessionStorage.setItem('nexdan-interest', on.value); } catch (err) {}
    });
    // Back/forward cache: restore the button if the visitor returns to the page.
    var btnText = btnLabel ? btnLabel.textContent : '';
    window.addEventListener('pageshow', function () {
      if (btn) btn.removeAttribute('aria-busy');
      if (btnLabel) btnLabel.textContent = btnText;
      setLabel();
    });
  });

  /* ---------------- 7. Thank-you page: what to prepare ---------------- */
  var prep = document.querySelector('[data-prepare]');
  if (prep) {
    var i = params.get('interest') || '';
    try { i = i || sessionStorage.getItem('nexdan-interest') || ''; } catch (err) {}
    var group = { 'claims-review': 'claims', receptionist: 'agents', documentation: 'agents', 'follow-up': 'agents', solutions: 'solutions' }[i];
    if (group) {
      prep.querySelectorAll('[data-prepare-for]').forEach(function (b) { b.hidden = b.getAttribute('data-prepare-for') !== group; });
    }
  }


  /* ---------------- 7b. Language switch keeps the form's ?interest= on the contact pages ---------------- */
  if (/\/contact\/$/.test(location.pathname) && location.search) {
    document.querySelectorAll('.lang-link, .site-footer .lang').forEach(function (a) {
      var h = a.getAttribute('href') || '';
      if (h.indexOf('?') === -1) a.setAttribute('href', h + location.search);
    });
  }

  /* ---------------- 8. v2 motion ---------------- */
  // All of it is decoration on top of finished HTML: without JS or with reduced motion the
  // page shows the final states. Transforms and opacity only; nothing runs off screen.
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // 8a. Hero map: chips appear and resolve one at a time while the map is on screen, then keep
  // cycling (one chip every few seconds), and the chip's city node lights up. The map's CSS
  // light (breathing nodes, arc pulses, outline shimmer) pauses with .is-paused, set while the
  // map is off screen or the tab is hidden.
  document.querySelectorAll('[data-hero-map]').forEach(function (map) {
    if (!canLive) return;
    var chips = Array.prototype.slice.call(map.querySelectorAll('.chip'));
    if (!chips.length) return;
    var timer = 0, step = 0, visible = false, started = false;
    function city(c, on) {
      var g = map.querySelector('[data-city="' + c.getAttribute('data-chip') + '"]');
      if (g) g.classList.toggle('hot', on);
    }
    function activate(c) {
      chips.forEach(function (o) { o.classList.toggle('active', o === c); city(o, o === c); });
    }
    function tick() {
      if (!visible || document.hidden) return;
      var first = step < chips.length;
      var c = chips[step % chips.length];
      if (first) c.classList.add('in'); else c.classList.remove('done');
      activate(c);
      timer = setTimeout(function () {
        c.classList.add('done');
        step++;
        timer = setTimeout(tick, first ? 650 : 2400);
      }, 1500);
    }
    function play() { if (!timer) timer = setTimeout(tick, started ? 300 : 1300); started = true; }
    function stop() { clearTimeout(timer); timer = 0; }
    function pause() { map.classList.toggle('is-paused', !visible || document.hidden); }
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      pause();
      if (visible) play(); else stop();
    }, { threshold: 0.15 }).observe(map);
    document.addEventListener('visibilitychange', function () { pause(); if (document.hidden) stop(); else if (visible) play(); });
  });

  // 8b. Soft parallax: [data-parallax] gets --py (px) from its position in the viewport.
  // Only while on screen, one rAF per scroll frame, transforms only (no layout).
  (function () {
    if (reduce) return;
    var els = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
    if (!els.length) return;
    var on = new Set(), raf = 0;
    function frame() {
      raf = 0;
      var vh = innerHeight;
      on.forEach(function (el) {
        var r = el.getBoundingClientRect();
        var k = parseFloat(el.getAttribute('data-parallax')) || 0.1;
        var p = (r.top + r.height / 2 - vh / 2) * -k;
        el.style.setProperty('--py', Math.max(-60, Math.min(60, p)).toFixed(1) + 'px');
      });
    }
    var po = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) on.add(e.target); else on.delete(e.target); });
      if (!raf) raf = requestAnimationFrame(frame);
    });
    els.forEach(function (el) { po.observe(el); });
    addEventListener('scroll', function () { if (!raf && on.size) raf = requestAnimationFrame(frame); }, { passive: true });
  })();

  // 8c. Spotlight and tilt on clickable cards ([data-spot]), fine pointers only: a soft light
  // follows the pointer (--mx/--my) and the card tilts by at most 3 degrees.
  if (fine && !reduce) {
    document.querySelectorAll('[data-spot]').forEach(function (card) {
      var raf = 0, ev = null;
      function paint() {
        raf = 0;
        var r = card.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        if (card.hasAttribute('data-tilt')) {
          card.style.setProperty('--rx', ((0.5 - y) * 4).toFixed(2) + 'deg');
          card.style.setProperty('--ry', ((x - 0.5) * 6).toFixed(2) + 'deg');
        }
      }
      card.addEventListener('pointermove', function (e) { ev = e; if (!raf) raf = requestAnimationFrame(paint); });
      card.addEventListener('pointerleave', function () {
        card.style.removeProperty('--rx'); card.style.removeProperty('--ry');
      });
    });
  }

  // 8d. Horizontal scrollers ([data-scroller]): previous/next buttons move by one card, are
  // disabled at the ends, and follow the reading direction (RTL scrolls the other way).
  document.querySelectorAll('[data-scroller]').forEach(function (box) {
    var track = box.querySelector('[data-track]');
    var prev = box.querySelector('[data-prev]'), next = box.querySelector('[data-next]');
    if (!track) return;
    var rtl = getComputedStyle(track).direction === 'rtl';
    function stepSize() { var c = track.firstElementChild; return c ? c.getBoundingClientRect().width + 16 : 320; }
    function state() {
      var max = track.scrollWidth - track.clientWidth, x = Math.abs(track.scrollLeft);
      if (prev) prev.disabled = x <= 2;
      if (next) next.disabled = x >= max - 2;
      box.classList.toggle('at-start', x <= 2);
      box.classList.toggle('at-end', x >= max - 2);
    }
    function go(dir) { track.scrollBy({ left: dir * stepSize() * (rtl ? -1 : 1), behavior: reduce ? 'auto' : 'smooth' }); }
    if (prev) prev.addEventListener('click', function () { go(-1); });
    if (next) next.addEventListener('click', function () { go(1); });
    track.addEventListener('scroll', function () { requestAnimationFrame(state); }, { passive: true });
    addEventListener('resize', state);
    box.classList.add('has-js');
    state();
  });

  // 8e. Testimonial carousel ([data-carousel]): ARIA tabs; every quote stays in the DOM in one
  // grid cell (height never jumps), the active one fades in. Arrow keys follow the direction.
  document.querySelectorAll('[data-carousel]').forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(box.querySelectorAll('[role="tabpanel"]'));
    if (!tabs.length) return;
    var rtl = getComputedStyle(box).direction === 'rtl';
    function show(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = false;
        panels[j].classList.toggle('is-on', on);
        panels[j].setAttribute('aria-hidden', on ? 'false' : 'true');
        panels[j].inert = !on;
      });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('keydown', function (e) {
        var d = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, Home: -99, End: 99 }[e.key];
        if (d === undefined) return;
        e.preventDefault();
        var n = d === -99 ? 0 : d === 99 ? tabs.length - 1 : (i + d + tabs.length) % tabs.length;
        show(n, true);
      });
    });
    box.classList.add('has-js');
    show(0);
  });

  // 8f. WhatsApp float: hide while a form or the closing CTA is on screen, so it never covers them.
  (function () {
    var fab = document.querySelector('[data-wa-float]');
    if (!fab || !('IntersectionObserver' in window)) return;
    var seen = new Set();
    var o = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); });
      fab.classList.toggle('is-tucked', seen.size > 0);
    });
    document.querySelectorAll('form, .cta-anchor, .site-footer').forEach(function (el) { o.observe(el); });
  })();

})();
