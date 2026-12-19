// Izhar Foster — minimal, premium-feel JS
(function () {
  'use strict';

  // ------------------------------------------------- WhatsApp lead routing
  // Two sales lines share the WhatsApp load. Paid traffic pushed enquiry
  // volume past what one phone can answer, so every wa.me link on the site is
  // rewritten at runtime to the line this visitor is assigned to.
  //
  // The assignment is sticky per visitor (localStorage), not per click: a
  // buyer who messaged line 1 last week must reach the same person on their
  // next visit, or the thread splits across two reps mid-negotiation. With
  // equal weights the split lands at ~50/50 across visitors — expect ordinary
  // coin-flip variance on any single day, evening out over a week.
  //
  // To re-balance (say 70/30 while one rep is on leave) change `weight` only.
  // No HTML touches: the static markup ships line 1 and this rewrites it.
  // Force a line when testing with ?wa=a or ?wa=b — the choice then sticks.
  (function waRouting() {
    var LINES = [
      { id: 'a', number: '923215383544', display: '+92 321 5383544', weight: 1 },
      { id: 'b', number: '923004842467', display: '+92 300 4842467', weight: 1 }
    ];
    var SHIPPED = LINES[0];              // what the 77 static pages hard-code
    var KEY = 'izhar_wa_line';

    function byId(id) {
      for (var i = 0; i < LINES.length; i++) if (LINES[i].id === id) return LINES[i];
      return null;
    }

    function draw() {
      var total = 0, i;
      for (i = 0; i < LINES.length; i++) total += LINES[i].weight;
      var r = Math.random() * total;
      for (i = 0; i < LINES.length; i++) {
        r -= LINES[i].weight;
        if (r < 0) return LINES[i];
      }
      return SHIPPED;
    }

    function assign() {
      var forced = byId((/[?&]wa=([a-z])/i.exec(location.search) || [])[1]);
      if (forced) {
        try { localStorage.setItem(KEY, forced.id); } catch (e) {}
        return forced;
      }
      var stored = null;
      try { stored = byId(localStorage.getItem(KEY)); } catch (e) {}
      if (stored) return stored;
      var line = draw();
      try { localStorage.setItem(KEY, line.id); } catch (e) {}
      return line;
    }

    var LINE = assign();

    // Anchors carrying data-wa-fixed are opted out — the contact page lists
    // both lines side by side on purpose and must not be rewritten.
    function rewrite(a) {
      if (!a || a.hasAttribute('data-wa-fixed')) return;
      var href = a.getAttribute('href') || '';
      var next = href.replace(/(wa\.me\/)\+?\d{6,15}/i, '$1' + LINE.number);
      if (next !== href) a.setAttribute('href', next);
      if (LINE.number !== SHIPPED.number) swapText(a);
    }

    // Only rewrites text nodes that literally print the shipped number, so
    // labels like "WhatsApp our team" are left alone. Runs inside the anchor
    // only — that covers the footer line and the contact-page channel row,
    // both of which use the number as their own label.
    function swapText(el) {
      var walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
      var n;
      while ((n = walk.nextNode())) {
        if (n.nodeValue.indexOf(SHIPPED.display) !== -1) {
          n.nodeValue = n.nodeValue.split(SHIPPED.display).join(LINE.display);
        }
      }
    }

    function apply(root) {
      var scope = root || document;
      if (scope.nodeType === 1 && scope.matches('a[href*="wa.me/"]')) rewrite(scope);
      var links = scope.querySelectorAll ? scope.querySelectorAll('a[href*="wa.me/"]') : [];
      for (var i = 0; i < links.length; i++) rewrite(links[i]);
    }

    window.IzharWA = {
      line: LINE.id,
      number: function () { return LINE.number; },
      display: function () { return LINE.display; },
      link: function (text) {
        return 'https://wa.me/' + LINE.number + (text ? '?text=' + encodeURIComponent(text) : '');
      },
      apply: apply
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { apply(); });
    } else {
      apply();
    }

    // Catch-all for links injected after the sweep. Capture phase, and this
    // file runs before js/track.js, so the href is already correct by the time
    // the tracker reads it — the analytics href matches the number dialled.
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest && e.target.closest('a[href*="wa.me/"]');
      if (a) rewrite(a);
    }, true);
  })();

  // ------------------------------------------------- Office hours (PKT)
  // Phones are answered Mon–Fri 09:00–18:00 and Sat 09:00–13:00 Pakistan time,
  // the openingHoursSpecification in index.html and contact.html. Outside those
  // hours a call rings out and the lead is lost, so every call surface asks for
  // WhatsApp instead (mobile bar, the after-hours sheet below). WhatsApp is
  // answered instantly at any hour; only the phones keep office hours.
  // PKT is UTC+5 all year, no DST. Test with ?hours=open or ?hours=closed; the
  // choice sticks for the tab (sessionStorage), like ?wa=a / ?wa=b.
  (function officeHours() {
    var OPEN = { 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 13] };
    var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var force = null;
    try {
      var q = (location.search.match(/[?&]hours=(open|closed)\b/) || [])[1];
      if (q) sessionStorage.setItem('izhar_hours', q);
      force = q || sessionStorage.getItem('izhar_hours');
    } catch (e) { /* storage blocked: use the clock */ }
    function pkt() { return new Date(Date.now() + 5 * 3600 * 1000); }   // read with getUTC*
    function isOpen() {
      if (force) return force === 'open';
      var t = pkt(), h = OPEN[t.getUTCDay()];
      if (!h) return false;
      var m = t.getUTCHours() * 60 + t.getUTCMinutes();
      return m >= h[0] * 60 && m < h[1] * 60;
    }
    // When the PHONES next open (WhatsApp never closes): "9 am today" | "9 am tomorrow" | "Monday 9 am"
    function reopens() {
      var t = pkt(), m = t.getUTCHours() * 60 + t.getUTCMinutes();
      for (var i = 0; i < 8; i++) {
        var dow = (t.getUTCDay() + i) % 7, h = OPEN[dow];
        if (!h || (i === 0 && m >= h[0] * 60)) continue;
        return i === 0 ? '9 am today' : i === 1 ? '9 am tomorrow' : DAYS[dow] + ' 9 am';
      }
      return '9 am';
    }
    window.IzharHours = {
      isOpen: isOpen,
      reopens: reopens,
      label: 'Mon–Fri 9 am–6 pm · Sat 9 am–1 pm (Pakistan time)'
    };
  })();

  // The official WhatsApp glyph (speech bubble + handset), as published in
  // WhatsApp's brand assets. Show it white on WhatsApp green (#25D366) or green
  // on white, never recoloured and never as the letters "WA". Colour is set in
  // CSS (.wa-logo); every WhatsApp button on the site uses this one constant.
  var WA_LOGO = '<svg class="wa-logo" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
  if (window.IzharWA) window.IzharWA.logo = WA_LOGO;

  // Tracking is loaded directly via <script src="js/track.js" defer> on every
  // page (see vercel.json + page templates). Do not inject here — the prior
  // fallback double-loaded the script (~12 KB wasted per visit).

  // A direct channel, with no duplicate chat flow or animated prompts.
  (function contactShortcut() {
    const subject = (document.querySelector('h1')?.textContent || document.title).replace(/\s+/g, ' ').trim().slice(0, 120);
    const a = document.createElement('a');
    a.className = 'engineer-contact';
    a.href = window.IzharWA.link('Hi Izhar Foster — I would like to discuss: ' + subject);
    a.target = '_blank'; a.rel = 'noopener';
    a.dataset.trackSection = 'engineer-shortcut';
    const openNow = !window.IzharHours || window.IzharHours.isOpen();
    if (!openNow) a.classList.add('is-closed');
    a.innerHTML = WA_LOGO + '<span>' + (openNow ? 'WhatsApp an engineer'
      : 'WhatsApp us \u00b7 instant reply') + '</span>';
    document.body.appendChild(a);
    const main = document.querySelector('main, .hp-hero, .page-hero, .ifx-hero, .calc-shell, .shell-content');
    if (main) {
      if (!main.id) main.id = 'main-content';
      main.tabIndex = -1;
      const skip = document.createElement('a');
      skip.className = 'skip-link'; skip.href = '#' + main.id; skip.textContent = 'Skip to content';
      document.body.prepend(skip);
    }
  })();

  // --- Footer social row (injected on every page that has .site-footer)
  (function wireFooterSocial() {
    const footer = document.querySelector('.site-footer');
    if (!footer || footer.querySelector('.footer-social')) return;
    const bottom = footer.querySelector('.footer-bottom');
    if (!bottom) return;
    const wrap = document.createElement('div');
    wrap.className = 'footer-social';
    wrap.innerHTML =
      '<span class="footer-social-label">Follow us</span>' +
      '<div class="footer-social-icons">' +
      '<a href="https://www.facebook.com/izharfosterofficial" target="_blank" rel="noopener" aria-label="Facebook on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.45 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94z"/></svg></a>' +
      '<a href="https://www.instagram.com/izharfosterofficial" target="_blank" rel="noopener" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.34 4.14.63a5.86 5.86 0 0 0-2.13 1.38A5.86 5.86 0 0 0 .63 4.14C.34 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.27 2.15.56 2.91.3.78.7 1.45 1.38 2.13a5.86 5.86 0 0 0 2.13 1.38c.76.29 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.27 2.91-.56a5.86 5.86 0 0 0 2.13-1.38 5.86 5.86 0 0 0 1.38-2.13c.29-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.27-2.15-.56-2.91a5.86 5.86 0 0 0-1.38-2.13A5.86 5.86 0 0 0 19.86.63c-.76-.29-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zM19.85 5.6a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z"/></svg></a>' +
      '<a href="https://www.youtube.com/@izharfoster" target="_blank" rel="noopener" aria-label="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5a3 3 0 0 0 2.1-2.1c.4-1.9.5-3.8.5-5.8a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg></a>' +
      '<a href="https://www.linkedin.com/company/izhar-foster" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg></a>' +
      '</div>';
    footer.insertBefore(wrap, bottom);
  })();

  // --- Mobile menu
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-center');
  if (toggle && menu) {
    // Inject phone + WhatsApp action block at the bottom of the drawer
    if (!menu.querySelector('.nav-mobile-actions')) {
      const actions = document.createElement('div');
      actions.className = 'nav-mobile-actions';
      actions.innerHTML =
        // Two call lines. .nav-phone is hidden below 1100px, so on mobile —
        // which is 97% of paid traffic — this drawer is the only place a
        // caller sees a number at all. Both belong here.
        '<a href="tel:+924235383543" class="call">Call · +92 42 3538 3543</a>' +
        '<a href="tel:+923004842467" class="call">Sales · +92 300 4842467</a>' +
        '<a href="' + window.IzharWA.link('Hi Izhar Foster — sent via izharfoster.com') + '" target="_blank" rel="noopener" class="wa">WhatsApp our team</a>';
      menu.appendChild(actions);
    }
    // Teleport the drawer to <body> on mobile so it escapes the header's stacking context.
    // On desktop the nav must stay inline inside <header>.
    const anchor = document.createComment('nav-center-anchor');
    menu.parentNode.insertBefore(anchor, menu);
    // 860px, not 720px: the full menu and the quote button don't fit an upright iPad.
    // Keep in step with the tablet block in css/refinement.css.
    const mqMobile = window.matchMedia('(max-width: 860px)');
    const syncTeleport = (m) => {
      const matches = m.matches !== undefined ? m.matches : mqMobile.matches;
      if (matches && menu.parentElement !== document.body) {
        document.body.appendChild(menu);
      } else if (!matches && menu.parentElement === document.body) {
        anchor.parentNode.insertBefore(menu, anchor.nextSibling);
      }
    };
    syncTeleport(mqMobile);
    mqMobile.addEventListener('change', syncTeleport);

    let savedScrollY = 0;
    const setOpen = (open) => {
      menu.classList.toggle('open', open);
      toggle.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      const b = document.body;
      if (open) {
        savedScrollY = window.scrollY;
        b.style.position = 'fixed';
        b.style.top = `-${savedScrollY}px`;
        b.style.left = '0';
        b.style.right = '0';
        b.style.width = '100%';
        b.style.overflow = 'hidden';
      } else {
        b.style.position = '';
        b.style.top = '';
        b.style.left = '';
        b.style.right = '';
        b.style.width = '';
        b.style.overflow = '';
        // Instant: the site's smooth scrolling would otherwise replay the page from the top.
        if (savedScrollY) window.scrollTo({ top: savedScrollY, behavior: 'instant' });
      }
    };
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', menu.id || 'nav');
    toggle.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
    // Close on link tap (drawer should not linger after navigating)
    menu.addEventListener('click', (e) => {
      if (e.target.closest('a')) setOpen(false);
    });
    // Close on escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu.classList.contains('open')) { setOpen(false); toggle.focus(); }
      if (e.key === 'Tab' && menu.classList.contains('open')) {
        const focusable = [toggle, ...menu.querySelectorAll('a[href], button')];
        const index = focusable.indexOf(document.activeElement);
        if (e.shiftKey && index <= 0) { e.preventDefault(); focusable[focusable.length - 1].focus(); }
        else if (!e.shiftKey && (index === focusable.length - 1 || index < 0)) { e.preventDefault(); toggle.focus(); }
      }
    });
    // Auto-close if viewport grows past mobile breakpoint
    const mq = window.matchMedia('(min-width: 861px)');
    mq.addEventListener('change', (e) => { if (e.matches) setOpen(false); });
  }

  // --- The Temperature Scrubber: signature interaction
  // Click any stop on the spectrum scale → product display swaps.
  // Keyboard arrows step through. Auto-cycles every 6s on first idle minute.
  const stops = document.querySelectorAll('.scrub-scale .stop');
  const display = document.querySelector('.scrub-display');
  if (stops.length && display) {
    const setActive = (idx) => {
      stops.forEach((s, i) => s.classList.toggle('active', i === idx));
      const data = stops[idx].dataset;
      // Update display
      const img = display.querySelector('.scrub-image img');
      const newSrc = data.img;
      if (img.src !== new URL(newSrc, window.location.href).href) {
        img.classList.remove('shown');
        const next = new Image();
        next.onload = () => {
          img.src = newSrc;
          requestAnimationFrame(() => img.classList.add('shown'));
        };
        next.src = newSrc;
      }
      const badge = display.querySelector('.scrub-image .badge');
      badge.innerHTML = `<span class="dot"></span>${data.label}`;
      badge.style.setProperty('--badge-color', data.color);

      display.querySelector('.scrub-info h3').textContent = data.title;
      display.querySelector('.scrub-info p').textContent = data.desc;
      const specs = display.querySelector('.scrub-info .specs');
      specs.innerHTML = `
        <div><div class="k">Range</div><div class="v">${data.range}</div></div>
        <div><div class="k">Best for</div><div class="v">${data.best}</div></div>
        <div><div class="k">Capacity</div><div class="v">${data.cap}</div></div>
      `;
      const link = display.querySelector('.scrub-info .more');
      if (link) link.href = data.href;
      // Update rail pin position
      const pin = document.querySelector('.rail .pin');
      if (pin) {
        const pct = idx / (stops.length - 1);
        pin.style.top = `calc(24px + (100% - 48px) * ${pct})`;
        pin.dataset.active = '1';
      }
    };

    stops.forEach((s, i) => {
      s.addEventListener('click', () => { setActive(i); userInteracted = true; });
    });

    document.addEventListener('keydown', (e) => {
      if (!stops.length) return;
      const cur = [...stops].findIndex(s => s.classList.contains('active'));
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        setActive(Math.min(stops.length - 1, cur + 1));
        userInteracted = true;
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        setActive(Math.max(0, cur - 1));
        userInteracted = true;
      }
    });

    // Auto-cycle until user touches it
    let userInteracted = false;
    let idx = 0;
    setActive(0);
    const cycle = setInterval(() => {
      if (userInteracted) { clearInterval(cycle); return; }
      idx = (idx + 1) % stops.length;
      setActive(idx);
    }, 4500);
  }

  // --- Impact counter animation (fires once on enter)
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const animate = (el) => {
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const duration = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        const value = target * eased;
        el.textContent = decimals > 0
          ? value.toFixed(decimals)
          : Math.floor(value).toLocaleString();
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => io.observe(c));
  }

  // --- Pin tracker: when scrolling general sections, move the rail pin to a sensible place
  const sections = document.querySelectorAll('[data-temp]');
  const pin = document.querySelector('.rail .pin');
  if (sections.length && pin && 'IntersectionObserver' in window) {
    const tempToPct = (t) => {
      // map -40..+25 to 0..1 on the rail
      const min = -40, max = 25;
      return Math.min(1, Math.max(0, (max - t) / (max - min)));
    };
    const setPin = (t) => {
      const pct = tempToPct(t);
      pin.style.top = `calc(24px + (100% - 48px) * ${pct})`;
      pin.dataset.active = '1';
    };
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const t = parseFloat(e.target.dataset.temp);
          if (!Number.isNaN(t)) setPin(t);
        }
      });
    }, { threshold: 0.4 });
    sections.forEach(s => obs.observe(s));
  }

  // ─────────────────────────────────────────────────────────────────
  // Cinematic facility-video click-to-play (homepage §⑤)
  // ─────────────────────────────────────────────────────────────────
  document.querySelectorAll('.hp-video-frame[data-yt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.yt;
      if (!id || btn.dataset.playing === '1') return;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
      iframe.title = btn.getAttribute('aria-label') || 'Facility tour';
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
      iframe.setAttribute('allowfullscreen', '');
      iframe.loading = 'lazy';
      btn.appendChild(iframe);
      btn.dataset.playing = '1';
    }, { once: true });
  });

  // --- Translucent header over hero (mobile-only).
  // Auto-detects pages that have a hero (.hp-hero or .page-hero immediately after
  // the .site-header). No per-page opt-in required — any page that has either of
  // those hero blocks will get the transparent → scrolled chrome.
  // Pages without a hero (e.g. privacy.html) keep the existing solid header.
  /* On tool pages (.calc-titlebar present), make the site header dark navy so it
     merges with the instrument-panel titlebar — one unified dark header band. */
  (function wireDarkHeader() {
    if (!document.querySelector('.calc-titlebar')) return;
    document.body.classList.add('has-dark-header');
  })();

  (function wireTranslucentHeader() {
    const hero = document.querySelector('.site-header + .hp-hero, .site-header + .page-hero, .shell-content > .hp-hero, .shell-content > .page-hero');
    if (!hero) return;
    document.body.classList.add('has-translucent-header');
    const header = document.querySelector('.site-header');
    if (!header) return;
    const TRIGGER = 60;
    let scrolled = null;
    const update = () => {
      const next = window.scrollY > TRIGGER;
      if (next !== scrolled) {
        scrolled = next;
        header.classList.toggle('is-scrolled', next);
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
  })();

  // --- Horizontal Temperature Strip (mobile-only chrome).
  // A 4px gradient strip under the header with 5 ticks: −40 / −25 / 0 / +5 / +25.
  // The tick whose value matches the in-view section's `data-temp` attribute
  // lights up. Replaces the desktop fixed-rail's wayfinding role on mobile.
  // Auto-injects on every page that has the translucent header (i.e. has a hero).
  (function wireTempStrip() {
    if (!document.body.classList.contains('has-translucent-header')) return;
    if (document.querySelector('.temp-strip')) return;
    const header = document.querySelector('.site-header');
    if (!header) return;

    const TICKS = [
      { v: '-40', label: '−40°' },
      { v: '-25', label: '−25°' },
      { v: '0',   label: '0°'  },
      { v: '5',   label: '+5°' },
      { v: '25',  label: '+25°' },
    ];
    const strip = document.createElement('div');
    strip.className = 'temp-strip';
    strip.setAttribute('aria-hidden', 'true');
    strip.innerHTML =
      '<span class="temp-strip-grad"></span>' +
      '<div class="temp-strip-marks">' +
        TICKS.map(t => `<span class="temp-strip-mark" data-v="${t.v}">${t.label}</span>`).join('') +
      '</div>';
    header.insertAdjacentElement('afterend', strip);

    const sections = [...document.querySelectorAll('[data-temp]')];
    if (!sections.length) return;
    const marks = [...strip.querySelectorAll('.temp-strip-mark')];
    const setActive = (v) => {
      marks.forEach(m => m.classList.toggle('is-live', m.dataset.v === v));
    };
    // Pick the section whose top is closest to (but above or at) the strip line.
    const STRIP_OFFSET = 60; // header (56) + strip (4)
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        let active = '';
        for (const s of sections) {
          const r = s.getBoundingClientRect();
          if (r.top - STRIP_OFFSET <= 0 && r.bottom > STRIP_OFFSET) {
            active = s.getAttribute('data-temp') || '';
            // Don't break — later sections override (last match wins for nesting).
          }
        }
        setActive(active);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  })();

  /* ── PR 4: Calculator sticky result sheet (mobile only) ──
     Moves the `.calc-result` card to a fixed bottom sheet so the headline
     number is always visible while the user fills in the form.
     No-ops on desktop (≥721px). Re-checks on resize. */
  (function wireCalcResultSheet() {
    const MOBILE_MAX = 720;
    const resultEl = document.querySelector('.calc-result');
    if (!resultEl) return;

    let sheet = null;
    let numEl = null;
    let subEl = null;
    let handleEl = null;

    function buildSheet() {
      if (sheet) return;

      sheet = document.createElement('div');
      sheet.className = 'calc-result-sheet';

      handleEl = document.createElement('div');
      handleEl.className = 'calc-result-sheet-handle';
      handleEl.setAttribute('role', 'button');
      handleEl.setAttribute('aria-expanded', 'false');
      handleEl.setAttribute('aria-label', 'Show full result');
      handleEl.tabIndex = 0;

      const left = document.createElement('div');
      const label = document.createElement('div');
      label.className = 'calc-result-sheet-label';
      label.textContent = resultEl.querySelector('.calc-eyebrow')?.textContent || 'Result';
      numEl = document.createElement('div');
      numEl.className = 'calc-result-sheet-num';
      numEl.textContent = '—';
      subEl = document.createElement('div');
      subEl.className = 'calc-result-sub';
      subEl.style.fontSize = '.72rem';
      subEl.style.color = 'var(--muted)';
      left.appendChild(label);
      left.appendChild(numEl);
      left.appendChild(subEl);

      const chevron = document.createElement('div');
      chevron.className = 'calc-result-sheet-chevron';
      chevron.innerHTML = '&#8679;'; /* ⇧ */
      chevron.setAttribute('aria-hidden', 'true');

      /* One-tap WhatsApp in the collapsed sheet. The sheet hides the mobile
         action bar (.mact), so before this the only WhatsApp on a calculator
         page sat below the chart and breakdown inside the expanded sheet:
         ~85 mobile price calculations -> 7 WhatsApp taps in 28 days. The href
         mirrors the tool's own #cta-wa, which carries the estimate summary. */
      const waEl = document.createElement('a');
      waEl.className = 'calc-result-sheet-wa';
      waEl.target = '_blank';
      waEl.rel = 'noopener';
      waEl.setAttribute('aria-label', 'Send this estimate on WhatsApp');
      waEl.innerHTML = WA_LOGO + '<span>WhatsApp</span>';
      function syncWa() {
        const src = resultEl.querySelector('#cta-wa, #wib-wa');
        const h = src && src.getAttribute('href');
        const fallback = (window.IzharWA ? window.IzharWA.link('Hi Izhar Foster — I\'d like a quote for: ' + (document.querySelector('h1')?.textContent || document.title).trim().slice(0, 72)) : 'https://wa.me/923215383544');
        waEl.href = (h && /wa\.me/.test(h)) ? h : fallback;
      }
      syncWa();
      waEl.addEventListener('pointerdown', syncWa);
      waEl.addEventListener('click', (e) => { e.stopPropagation(); });
      sheet._syncWa = syncWa;

      handleEl.appendChild(left);
      handleEl.appendChild(waEl);
      handleEl.appendChild(chevron);

      const inner = document.createElement('div');
      inner.className = 'calc-result-sheet-inner';
      inner.appendChild(resultEl);

      sheet.appendChild(handleEl);
      sheet.appendChild(inner);
      document.body.appendChild(sheet);

      function toggle() {
        const expanded = sheet.classList.toggle('is-expanded');
        handleEl.setAttribute('aria-expanded', String(expanded));
      }
      handleEl.addEventListener('click', toggle);
      handleEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    }

    function destroySheet() {
      if (!sheet) return;
      /* Move result card back into aside before removing sheet */
      const aside = document.querySelector('.calc-aside');
      if (aside && resultEl.parentNode !== aside) aside.prepend(resultEl);
      sheet.remove();
      sheet = null; numEl = null; subEl = null; handleEl = null;
    }

    function syncNum() {
      if (!numEl) return;
      const bigNum = resultEl.querySelector('#big-num, .calc-result-big');
      const sub = resultEl.querySelector('#sub-num, .calc-result-sub');
      if (bigNum) numEl.textContent = bigNum.textContent || '—';
      if (sub) subEl.textContent = sub.textContent || '';
      if (sheet && sheet._syncWa) sheet._syncWa();
    }

    function applyLayout() {
      if (window.innerWidth <= MOBILE_MAX) {
        buildSheet();
        syncNum();
        /* Watch for result updates (any DOM mutation inside result) */
        if (!sheet._observer) {
          const obs = new MutationObserver(syncNum);
          obs.observe(resultEl, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['href'] });
          sheet._observer = obs;
        }
      } else {
        destroySheet();
      }
    }

    applyLayout();
    let resizeRaf;
    window.addEventListener('resize', () => {
      if (resizeRaf) return;
      resizeRaf = requestAnimationFrame(() => { resizeRaf = null; applyLayout(); });
    }, { passive: true });
  })();

  /* ── PR 4: Methodology section collapse (mobile only) ──
     Wraps the body paragraphs of `.section-soft[aria-label="Methodology"]`
     in a `.method-body-wrap` div that CSS truncates to 3 lines.
     A toggle button expands the full text. */
  (function wireMethodologyToggle() {
    if (window.innerWidth > 720) return;
    const section = document.querySelector('.section-soft[aria-label="Methodology"]');
    if (!section) return;
    const container = section.querySelector('div');
    if (!container) return;

    /* Wrap paragraphs (everything after the h2) */
    const h2 = container.querySelector('h2');
    const paras = [...container.children].filter(el => el !== h2);
    if (!paras.length) return;

    const wrap = document.createElement('div');
    wrap.className = 'method-body-wrap';
    paras.forEach(p => wrap.appendChild(p));

    const btn = document.createElement('button');
    btn.className = 'method-expand-btn';
    btn.textContent = 'Read full method ↓';

    container.appendChild(wrap);
    container.appendChild(btn);

    section.setAttribute('data-method-collapsed', '');

    btn.addEventListener('click', () => {
      section.removeAttribute('data-method-collapsed');
    });
  })();

  // --- Mobile action bar (≤720 px) -----------------------------------------
  // Mobile is 59% of sessions and 65% of organic clicks at position 5.4, and it
  // bounces LESS than desktop (30% vs 43%) — but 607 mobile sessions produced 3
  // form submissions (GA4, 18 Aug–1 Sep 2026). Every route to contact was a
  // multi-step form: chat 5/101, form 3/54, wizard 1/21, calculator 3/186.
  //
  // Meanwhile whatsapp_click beats form_submit 19:1 on mobile. So the phone
  // gets a permanent one-tap WhatsApp instead of a floating green circle that
  // opens a five-step interrogation. Desktop keeps the chat widget untouched —
  // desktop sessions run 572 s and behave like research, not enquiry.
  (function buildMobileActionBar() {
    if (document.querySelector('.mact')) return;
    // The wizard and ROI calculator used to be excluded as "the conversion
    // flow" — which left ROI with no WhatsApp at all on a phone and the wizard
    // with none once its skip box scrolled away. One tap out, everywhere.

    const inSub = /\/(services|blog|tools|projects)\//.test(location.pathname);
    const quoteHref = '/contact#quote';

    // Carry the page subject into the message so sales opens with context and
    // the buyer never has to restate what they were reading. Falls back to the
    // line-1 number if waRouting hasn't initialised (it runs earlier in this file).
    const h1 = document.querySelector('h1');
    const subject = ((h1 && (h1.innerText || h1.textContent)) || document.title || '')
      .replace(/\s+/g, ' ').trim().slice(0, 72);
    const msg = 'Hi Izhar Foster — I\'m enquiring about: ' + subject +
                '\n\n— Sent from izharfoster.com';
    const waHref = window.IzharWA
      ? window.IzharWA.link(msg)
      : 'https://wa.me/923215383544?text=' + encodeURIComponent(msg);

    const ICO_WA = WA_LOGO;
    const ICO_TEL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.85 21 3 13.15 3 3.5a1 1 0 011-1H7.5a1 1 0 011 1c0 1.24.2 2.45.57 3.57a1 1 0 01-.24 1.02l-2.21 2.2z"/></svg>';
    const ICO_DOC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 7V3.5L18.5 9H13zM8 13h8v2H8v-2zm0 4h8v2H8v-2z"/></svg>';

    // Office hours: WhatsApp · Call · Quote. After hours the Call button goes
    // (nobody picks up the phone) and WhatsApp takes its width. WhatsApp itself
    // is answered instantly at any hour, so it never mentions a wait.
    const open = !window.IzharHours || window.IzharHours.isOpen();
    const waSub = open
      ? '<i class="mact-dot" aria-hidden="true"></i>Engineers online'
      : '<i class="mact-dot" aria-hidden="true"></i>Instant reply, day or night';

    const bar = document.createElement('nav');
    bar.className = 'mact' + (open ? '' : ' mact--closed');
    bar.setAttribute('aria-label', 'Contact Izhar Foster');
    bar.setAttribute('data-track-section', 'mobile-bar');
    bar.innerHTML =
      '<a class="mact-btn mact-wa" href="' + waHref + '" target="_blank" rel="noopener">' +
        ICO_WA + '<span class="mact-wa-txt"><b>' + (open ? 'Chat on WhatsApp' : 'WhatsApp us now') +
        '</b><small>' + waSub + '</small></span></a>' +
      (open ? '<a class="mact-btn" href="tel:+923004842467">' + ICO_TEL + '<span>Call now</span></a>' : '') +
      '<a class="mact-btn" href="' + quoteHref + '">' +
        ICO_DOC + '<span>Get quote</span></a>';

    document.body.appendChild(bar);
  })();

  // --- After-hours calls -> WhatsApp ----------------------------------------
  // 170+ pages print tel: links (header, footer, contact, banners). Outside
  // office hours a tap on any of them opens this sheet instead of dialling:
  // WhatsApp first, "Call anyway" kept as a small link.
  //
  // Registered on window in the capture phase, so it runs before js/track.js
  // (document, capture) and the intercepted tap is NOT logged as phone_click.
  // That keeps unanswered night-time taps out of the Ads CONTACT conversion.
  // What the visitor does next is tracked normally: the sheet's WhatsApp is a
  // plain wa.me link (whatsapp_click) and "Call anyway" a plain tel: link
  // (phone_click), both with location "after-hours-sheet".
  (function afterHoursCalls() {
    if (!window.IzharHours) return;
    let sheet = null, lastFocus = null;
    const subject = () => ((document.querySelector('h1')?.textContent || document.title) || '')
      .replace(/\s+/g, ' ').trim().slice(0, 72);

    function build() {
      sheet = document.createElement('div');
      sheet.className = 'ahs';
      sheet.setAttribute('data-track-section', 'after-hours-sheet');
      sheet.innerHTML =
        '<div class="ahs-backdrop" data-ahs-close></div>' +
        '<div class="ahs-card" role="dialog" aria-modal="true" aria-labelledby="ahs-title">' +
          '<button class="ahs-x" type="button" aria-label="Close" data-ahs-close>&times;</button>' +
          '<p class="ahs-eyebrow">Office closed right now</p>' +
          '<h2 class="ahs-title" id="ahs-title">Our phones are off. WhatsApp isn\u2019t.</h2>' +
          '<p class="ahs-body">Calls aren\u2019t answered outside office hours. WhatsApp is: send your requirement now and get an <strong>instant reply</strong>, day or night.</p>' +
          '<a class="ahs-wa" target="_blank" rel="noopener" href="#">' + WA_LOGO + '<span>Send a WhatsApp instead</span></a>' +
          '<p class="ahs-hours"></p>' +
          '<a class="ahs-call" data-call-anyway href="#">Call anyway</a>' +
        '</div>';
      document.body.appendChild(sheet);
      sheet.addEventListener('click', (e) => {
        if (e.target.closest('[data-ahs-close]')) close();
        else if (e.target.closest('.ahs-wa, .ahs-call')) setTimeout(close, 400);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sheet.classList.contains('is-open')) close();
      });
    }
    function open(tel, from) {
      if (!sheet) build();
      sheet.querySelector('.ahs-hours').textContent =
        'Phones reopen ' + window.IzharHours.reopens() + ' \u00b7 ' + window.IzharHours.label;
      const msg = 'Hi Izhar Foster — I tried to call after hours. I\u2019m enquiring about: ' + subject() +
                  '\n\n— Sent from izharfoster.com';
      sheet.querySelector('.ahs-wa').href = window.IzharWA
        ? window.IzharWA.link(msg) : 'https://wa.me/923215383544?text=' + encodeURIComponent(msg);
      sheet.querySelector('.ahs-call').href = tel;
      lastFocus = document.activeElement;
      sheet.classList.add('is-open');
      document.documentElement.classList.add('ahs-lock');
      sheet.querySelector('.ahs-wa').focus({ preventScroll: true });
      try { window.IzharTrack && window.IzharTrack.track('call_after_hours', { href: tel, location: from }); } catch (_) {}
    }
    function close() {
      sheet.classList.remove('is-open');
      document.documentElement.classList.remove('ahs-lock');
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    window.addEventListener('click', (e) => {
      const a = e.target && e.target.closest && e.target.closest('a[href^="tel:"]');
      if (!a || a.hasAttribute('data-call-anyway') || window.IzharHours.isOpen()) return;
      e.preventDefault();
      e.stopPropagation();
      const sec = a.closest('[data-track-section]');
      open(a.getAttribute('href'), sec ? sec.dataset.trackSection
        : a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : 'body');
    }, true);
  })();

  // Static "WhatsApp our team" buttons (60+ pages) shipped as text only.
  // Give every WhatsApp button the real logo. (The old .fab-wa link, which
  // printed the letters "WA" under the footer, was removed from the HTML.)
  (function waButtonLogos() {
    document.querySelectorAll('a.btn[href*="wa.me/"]').forEach((a) => {
      if (!a.querySelector('svg')) a.insertAdjacentHTML('afterbegin', WA_LOGO);
    });
  })();

  /* ── In-content WhatsApp (2026-09-24) ───────────────────────────────────
     Product, case-study, city and guide pages run 6,000–16,000px with zero
     or one CTA inside the article body; the only asks were the header, the
     sticky bar and a closing banner whose WhatsApp was a generic outline
     button. So: (1) a card mid-article, before the h2 nearest the halfway
     point; (2) an end card on guides with no closing banner; (3) the closing
     banner's WhatsApp made green and page-aware. All copy by page type;
     every link is a plain wa.me anchor, so track.js counts it. */
  const PAGE = (() => {
    const p = location.pathname;
    const kind = /\/blog\//.test(p) ? 'guide' : /\/projects\//.test(p) ? 'project'
      : /\/services\//.test(p) ? 'service' : /\/cold-storage-[a-z-]+/.test(p) ? 'city' : 'other';
    const h1 = document.querySelector('h1');
    const subject = ((h1 && (h1.innerText || h1.textContent)) || document.title || '').replace(/\s+/g, ' ').trim().slice(0, 72);
    const cityM = p.match(/cold-storage-([a-z]+)/);
    const city = cityM && !/near|saudi|dairy|fruit|meat|pakistan/.test(cityM[1]) ? cityM[1][0].toUpperCase() + cityM[1].slice(1) : '';
    const inSub = /\/(services|blog|tools|projects|industries)\//.test(p);
    return { kind, subject, city, quote: '/contact#quote' };
  })();
  function waLink(msg) {
    return window.IzharWA ? window.IzharWA.link(msg) : 'https://wa.me/923215383544?text=' + encodeURIComponent(msg);
  }
  const ICO = WA_LOGO;

  (function inContentCtas() {
    if (/\/(contact|privacy|terms)(\.html)?\/?$/.test(location.pathname) || /\/tools\//.test(location.pathname)) return;
    const body = document.querySelector('.prose, .ifx-prose, .post-content, article') || document.createElement('div');
    if (body.closest && body.closest('.calc-form')) return;
    const COPY = {
      guide:   ['Planning a project like this?', 'Send your product, capacity and city — an engineer replies with a sized price, within one working day.', 'I read your guide: ' + PAGE.subject + '\nI\'d like a price for my project.'],
      project: ['Want a result like this?', 'Tell us what you store and where — we\'ll share how we\'d build it, with an indicative budget.', 'I saw your project: ' + PAGE.subject + '\nI\'d like something similar.'],
      service: ['Get a price for your project', 'Share size, temperature and city — reply within one working day.', 'I\'d like a price for: ' + PAGE.subject],
      city:    [PAGE.city ? 'Building in ' + PAGE.city + '?' : 'Building near you?', 'Tell us the site, product and size — our engineers reply within one working day.', 'I\'m planning a cold store' + (PAGE.city ? ' in ' + PAGE.city : '') + '. ' + PAGE.subject],
      other:   ['Talk to an engineer', 'Send your requirement on WhatsApp — reply within one working day.', 'Enquiry from: ' + PAGE.subject]
    }[PAGE.kind];
    const msg = 'Hi Izhar Foster — ' + COPY[2] + '\n\n— Sent from izharfoster.com';
    function card(where) {
      const el = document.createElement('aside');
      el.className = 'inline-cta';
      el.setAttribute('data-track-section', 'inline-cta-' + where);
      el.innerHTML = '<div class="inline-cta-copy"><strong>' + COPY[0] + '</strong><span>' + COPY[1] + '</span></div>' +
        '<div class="inline-cta-actions"><a class="inline-cta-wa" target="_blank" rel="noopener" href="' + waLink(msg) + '">' + ICO + '<span>WhatsApp an engineer</span></a>' +
        '<a class="inline-cta-quote" href="' + PAGE.quote + '">Get a quote</a></div>';
      return el;
    }
    // Mid-article: before the h2 nearest 45% of the body, skipping the first.
    if (body.offsetHeight > 1800) {
      const h2s = [...body.querySelectorAll(':scope > h2, :scope > section > h2')].slice(1);
      const target = body.offsetTop + body.offsetHeight * 0.45;
      let best = null, bestD = Infinity;
      for (const h of h2s) { const d = Math.abs(h.offsetTop - target); if (d < bestD) { best = h; bestD = d; } }
      if (best) best.parentNode.insertBefore(card('mid'), best);
    }
    // Pages built from stacked <section>s (city pages) have a short .prose, so
    // no h2 qualified: place the card between the sections nearest halfway.
    if (!document.querySelector('.inline-cta') && document.documentElement.scrollHeight > 4000) {
      const secs = [...document.querySelectorAll('body > section.section, main > section.section, .shell-content > section.section')].slice(1);
      const target = document.documentElement.scrollHeight * 0.45;
      let best = null, bestD = Infinity;
      for (const sec of secs) { const d = Math.abs(sec.getBoundingClientRect().top + window.scrollY - target); if (d < bestD) { best = sec; bestD = d; } }
      if (best) {
        const wrap = document.createElement('div');
        wrap.className = 'container inline-cta-wrap';
        wrap.appendChild(card('mid'));
        best.parentNode.insertBefore(wrap, best);
      }
    }
    // End of article where the page has no closing banner of its own.
    if (!document.querySelector('.cta-banner') && body.offsetHeight > 1200) body.appendChild(card('end'));
  })();

  (function closingBannerWhatsApp() {
    // Banners that shipped without any WhatsApp (e.g. the cold-room guide):
    // add one beside the existing buttons.
    document.querySelectorAll('.cta-banner').forEach(bn => {
      if (bn.querySelector('a[href*="wa.me"]')) return;
      const box = bn.querySelector('.btns, .cta-actions');
      if (!box) return;
      const a = document.createElement('a');
      a.className = 'btn btn-wa' + (box.querySelector('.btn-lg') ? ' btn-lg' : ''); a.target = '_blank'; a.rel = 'noopener';
      a.textContent = 'WhatsApp our team';
      a.href = 'https://wa.me/923215383544';
      box.insertBefore(a, box.firstChild);
    });
    document.querySelectorAll('.cta-banner a[href*="wa.me"]').forEach(a => {
      a.classList.add('btn-wa');
      a.setAttribute('data-track-section', 'cta-banner');
      let t = '';
      try { t = new URL(a.href).searchParams.get('text') || ''; } catch (_) {}
      // Only replace the generic greeting; hand-written messages stay.
      if (!t || /sent via izharfoster\.com\s*$/i.test(t) && t.length < 60) {
        a.href = waLink('Hi Izhar Foster — I\'m enquiring about: ' + PAGE.subject + '\n\n— Sent from izharfoster.com');
      }
    });
  })();

  /* Calculators: "Send this result on WhatsApp" right under the headline
     number (and in the titlebar), not below charts and breakdowns. Mirrors
     the tool's own #cta-wa / #wib-wa, which carries the calculated result.
     Mobile uses the result sheet's button instead (see wireCalcResultSheet). */
  (function toolQuickWhatsApp() {
    if (!/\/tools\//.test(location.pathname)) return;
    const src = () => document.querySelector('#cta-wa, #wib-wa');
    if (!src()) return;
    const mk = (cls, label) => {
      const a = document.createElement('a');
      a.className = cls; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('data-track-section', 'tool-quick-wa');
      a.innerHTML = ICO + '<span>' + label + '</span>';
      const sync = () => { const h = src() && src().getAttribute('href'); a.href = (h && /wa\.me/.test(h)) ? h : waLink('Hi Izhar Foster — I was using: ' + PAGE.subject); };
      sync(); a.addEventListener('pointerdown', sync); a.addEventListener('focus', sync);
      return a;
    };
    const head = document.querySelector('.calc-result-head');
    if (head) head.insertAdjacentElement('afterend', mk('tool-quick-wa', 'Send this result on WhatsApp'));
    const bar = document.querySelector('.calc-titlebar-actions');
    if (bar) bar.insertBefore(mk('btn btn-sm tool-title-wa', 'WhatsApp result'), bar.firstChild);
    const wib = document.querySelector('.wib-bar-nav');
    if (wib) wib.insertBefore(mk('btn btn-sm tool-title-wa wib-bar-wa', 'WhatsApp'), wib.firstChild);
  })();
  document.addEventListener('click', function (event) {
    const a = event.target.closest && event.target.closest('a[href]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/^\/contact(?:\.html)?$/.test(url.pathname) || /\/contact(?:\.html)?$/.test(location.pathname)) return;
    if (!url.searchParams.has('summary')) {
      const subject = (document.querySelector('h1')?.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 180);
      url.searchParams.set('interest', subject);
      a.href = url.pathname + url.search + url.hash;
    }
  }, true);
})();

(function () {
  function key(tool) { return 'izhar_quote_brief_v1:' + tool; }
  window.IzharQuoteUrl = function (tool, summary) {
    var url = new URL('/contact', location.origin);
    url.searchParams.set('tool', tool);
    url.hash = 'quote';
    summary = String(summary || '').slice(0, 3000);
    try { sessionStorage.setItem(key(tool), JSON.stringify({summary:summary, time:Date.now()})); }
    catch (_) { url.hash = 'quote&summary=' + encodeURIComponent(summary); }
    return url.href;
  };
  window.IzharQuoteSummary = function (href) {
    try {
      var url = new URL(href, location.href);
      var legacy = url.searchParams.get('summary') || new URLSearchParams(url.hash.slice(1)).get('summary');
      if (legacy) return legacy.slice(0, 3000);
      var brief = JSON.parse(sessionStorage.getItem(key(url.searchParams.get('tool'))) || 'null');
      return brief && Date.now() - brief.time < 86400000 ? brief.summary : '';
    } catch (_) { return ''; }
  };
  // Prepare shared shortcuts before document-level attribution and click tracking.
  window.addEventListener('click', function (event) {
    var a = event.target.closest && event.target.closest('a[href]');
    if (!a) return;
    var source = document.querySelector('#cta-wa, #wib-wa, #cta-whatsapp');
    if (window.IzharProjectBrief && a.matches('.engineer-contact, .mact-wa')) a.href = window.IzharWA.link(window.IzharProjectBrief());
    if (source && a.matches('.engineer-contact, .mact-wa, .tool-quick-wa, .tool-title-wa, .calc-result-sheet-wa')) a.href = source.href;
    var url = new URL(a.href, location.href);
    if (url.origin === location.origin && /^\/contact(?:\.html)?$/.test(url.pathname) && /\/tools\//.test(location.pathname)) {
      if (window.IzharProjectBrief) { a.href = window.IzharQuoteUrl(location.pathname.split('/').pop().replace('.html', ''), window.IzharProjectBrief()); return; }
      var primary = document.querySelector('#cta-quote');
      if (primary && primary !== a) a.href = primary.href;
      else if (!primary && source) a.href = window.IzharQuoteUrl(location.pathname.split('/').pop().replace('.html',''), new URL(source.href).searchParams.get('text') || '');
    }
  }, true);
})();
