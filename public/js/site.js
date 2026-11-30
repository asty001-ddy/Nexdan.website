// Site behaviours: product screens play once in view, statistics count up, email copy feedback.
// Kept as an external file so the Content Security Policy can forbid inline scripts.
(function () {
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var root = document.documentElement;

    // Product screens and counters play once when they come into view.
    if ('IntersectionObserver' in window && !reduce) {
      root.classList.add('live-ready');
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add('is-live');
          if (e.target.dataset.count !== undefined) countUp(e.target);
          io.unobserve(e.target);
        });
      }, { threshold: 0.35 });
      document.querySelectorAll('[data-live]').forEach(function (el) { io.observe(el); });
      document.querySelectorAll('.ambition .num').forEach(function (el) { el.dataset.count = ''; io.observe(el); });
    }

    // Count up with an ease-out curve. Width is fixed first so nothing shifts while digits change.
    function countUp(el) {
      var text = el.textContent.trim();
      var target = parseInt(text.replace(/[^0-9]/g, ''), 10);
      if (!target) return;
      var plusBefore = text.charAt(0) === '+', plusAfter = text.slice(-1) === '+';
      var fmt = new Intl.NumberFormat('en-US');
      el.style.display = 'inline-block';
      el.style.minWidth = el.getBoundingClientRect().width + 'px';
      var start = performance.now(), dur = 1300;
      function frame(now) {
        var p = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - p, 3);
        var v = fmt.format(Math.round(target * eased));
        el.textContent = (plusBefore ? '+' : '') + v + (plusAfter ? '+' : '');
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    // Copy the email address, with visible and announced confirmation.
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
