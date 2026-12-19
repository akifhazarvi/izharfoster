/* Izhar Foster — Engineering Chat Widget
   Single-file, self-contained. Drops into any page with one script tag.
   Three modes inside one icon:
     1. Floating chat-bubble icon (bottom-right, pulse, "Chat with engineering" label slide-out)
     2. Slide-up panel — choice of "Quick chat (60s)" or "WhatsApp now"
     3. Scripted 4-step conversation flow → WhatsApp handoff with structured message
   Honest: never claims to be AI. Label = "Engineering desk."
   No backend. WhatsApp deep-link to +92 321 5383544.
   GA4 events: chat_open, chat_step, chat_submit, chat_dismiss.
   Dismiss state persisted in sessionStorage. */
(function(){
  'use strict';

  // Don't run on the wizard or ROI calc — both are themselves the conversion flow
  var path = location.pathname;
  if (/\/(concept-wizard|roi-payback)(\.html)?\/?$/.test(path)) return;

  // Two sales lines share the WhatsApp load — see waRouting() in js/main.v2.js.
  // Read it per call rather than caching, so the widget always hands off to the
  // line this visitor is assigned to. Falls back to line 1 if routing is absent.
  function waNumber() { return (window.IzharWA && window.IzharWA.number()) || '923215383544'; }
  // The green WhatsApp icon goes straight to WhatsApp — same message shape as
  // the mobile action bar (main.v2.js), so sales opens with the page subject.
  // Until 2026-09 it opened this bot instead: 22 desktop opens -> 0 briefs sent
  // in 28 days, while visitors who reached a real wa.me link converted.
  function directWaUrl() {
    var h1 = document.querySelector('h1');
    var subject = ((h1 && (h1.innerText || h1.textContent)) || document.title || '').replace(/\s+/g, ' ').trim().slice(0, 72);
    return 'https://wa.me/' + waNumber() + '?text=' + encodeURIComponent(
      'Hi Izhar Foster — I\'m enquiring about: ' + subject + '\n\n— Sent from izharfoster.com');
  }
  var SESSION_DISMISS_KEY = 'izhar_chat_dismissed_v1';
  var STATE_KEY = 'izhar_chat_state_v1';

  // ----- state -----
  var state = {
    open: false,
    step: 'choice', // 'choice' → 'sector' → 'capacity' → 'city' → 'phone' → 'done'
    answers: {}
  };
  try {
    var saved = sessionStorage.getItem(STATE_KEY);
    if (saved){ var s = JSON.parse(saved); if (s) state = Object.assign(state, s); }
  } catch(_){}

  // ----- abort if dismissed this session -----
  try {
    if (sessionStorage.getItem(SESSION_DISMISS_KEY) === '1') return;
  } catch(_){}

  // ----- helpers -----
  function $(id){ return document.getElementById(id); }
  // Route through IzharTrack (track.js) when available — gets session attribution,
  // Vercel Analytics mirror, dataLayer push, and ?debug_track=1 console logs for free.
  // Falls back to raw gtag if track.js hasn't loaded yet.
  function track(event, params){
    try {
      if (window.IzharTrack && typeof window.IzharTrack.track === 'function') {
        window.IzharTrack.track(event, Object.assign({ source_tool: 'chat_widget' }, params || {}));
        return;
      }
    } catch(_){}
    try {
      if (window.gtag) gtag('event', event, params || {});
    } catch(_){}
  }
  function persist(){
    try { sessionStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch(_){}
  }

  // ----- styles (single inject) -----
  var css = '\
.ifc-fab{position:fixed;bottom:22px;right:22px;z-index:9998;cursor:pointer;display:flex;align-items:center;gap:12px;font-family:inherit}\
.ifc-fab-pill{display:flex;flex-direction:column;justify-content:center;align-items:flex-end;background:#0A1F3D;color:#fff;padding:11px 18px;border-radius:14px;line-height:1.15;box-shadow:0 8px 24px rgba(10,31,61,.22);white-space:nowrap;border:0;cursor:pointer;text-align:right;\
  max-width:0;padding-left:0;padding-right:0;opacity:0;overflow:hidden;pointer-events:none;\
  transition:max-width .34s cubic-bezier(.2,.7,.2,1),opacity .22s ease,padding .34s cubic-bezier(.2,.7,.2,1)}\
.ifc-fab:hover .ifc-fab-pill,.ifc-fab:focus-within .ifc-fab-pill{max-width:280px;padding-left:18px;padding-right:18px;opacity:1;pointer-events:auto}\
.ifc-fab-pill span{display:block;font:500 .64rem/1 var(--font-mono,"JetBrains Mono",ui-monospace,monospace);color:#87b8ed;letter-spacing:.14em;text-transform:uppercase;margin-bottom:5px}\
.ifc-fab-pill strong{display:block;font-weight:600;font-size:.94rem;letter-spacing:-.01em}\
@media (max-width:640px){.ifc-fab-pill{display:none}}\
@media (prefers-reduced-motion:reduce){.ifc-fab-pill{transition:opacity .2s ease}}\
.ifc-fab-btn{width:60px;height:60px;border-radius:50%;background:#25D366;box-shadow:0 8px 24px rgba(37,211,102,.4),0 2px 8px rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center;color:#fff;border:0;cursor:pointer;transition:transform .2s ease,box-shadow .2s ease;position:relative;z-index:2;padding:0}\
.ifc-fab-btn:hover{transform:scale(1.06);box-shadow:0 10px 30px rgba(37,211,102,.55)}\
.ifc-fab-btn:focus-visible{outline:3px solid rgba(37,211,102,.5);outline-offset:3px}\
.ifc-fab-btn::before{content:"";position:absolute;inset:-8px;border-radius:50%;border:2.5px solid #25D366;opacity:0;animation:ifc-pulse 2.4s ease-out infinite;z-index:-1}\
@keyframes ifc-pulse{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.55);opacity:0}}\
.ifc-fab.is-bounced .ifc-fab-btn{animation:ifc-bounce .8s ease-out}\
@keyframes ifc-bounce{0%,100%{transform:translateY(0)}25%{transform:translateY(-14px) scale(1.05)}50%{transform:translateY(0)}65%{transform:translateY(-6px)}80%{transform:translateY(0)}}\
.ifc-fab-dot{position:absolute;top:6px;right:6px;width:14px;height:14px;border-radius:50%;background:#fff;border:2px solid #25D366;box-shadow:0 0 0 0 rgba(255,255,255,.7);animation:ifc-dot 2s ease-out infinite;z-index:3}\
.ifc-fab-dot::after{content:"";position:absolute;inset:2px;border-radius:50%;background:#22C55E}\
@keyframes ifc-dot{0%{box-shadow:0 0 0 0 rgba(34,197,94,.6)}70%{box-shadow:0 0 0 8px rgba(34,197,94,0)}100%{box-shadow:0 0 0 0 rgba(34,197,94,0)}}\
.ifc-fab.is-open .ifc-fab-pill{display:none}\
.ifc-fab.is-open .ifc-fab-btn::before{display:none}\
.ifc-fab.is-open .ifc-fab-btn{background:#0A1F3D}\
.ifc-fab.is-open .ifc-fab-dot{display:none}\
\
.ifc-panel{position:fixed;bottom:90px;right:20px;width:min(380px,calc(100vw - 32px));max-height:min(620px,calc(100vh - 120px));background:#fff;border-radius:16px;box-shadow:0 20px 60px rgba(10,31,61,.28),0 6px 18px rgba(0,0,0,.1);z-index:9999;display:none;flex-direction:column;overflow:hidden;font-family:inherit;animation:ifc-slide-up .25s ease}\
.ifc-panel.is-open{display:flex}\
@keyframes ifc-slide-up{from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)}}\
@media (max-width:480px){.ifc-panel{right:8px;bottom:80px;width:calc(100vw - 16px);max-height:calc(100vh - 100px)}}\
\
.ifc-head{padding:16px 18px;background:linear-gradient(135deg,#0A1F3D 0%,#1A3A66 100%);color:#f5f8fc;display:flex;justify-content:space-between;align-items:center;flex-shrink:0}\
.ifc-head-meta{display:flex;align-items:center;gap:12px}\
.ifc-head-avatar{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#084595 0%,#4b8dcc 100%);display:flex;align-items:center;justify-content:center;font:700 .95rem var(--font-mono,"JetBrains Mono",ui-monospace,monospace);color:#fff;flex-shrink:0;position:relative}\
.ifc-head-avatar::after{content:"";position:absolute;bottom:0;right:0;width:10px;height:10px;border-radius:50%;background:#22C55E;border:2px solid #0A1F3D}\
.ifc-head-text strong{display:block;font-size:.95rem;font-weight:600;line-height:1.2}\
.ifc-head-text span{display:block;font:.7rem/.9 var(--font-mono,"JetBrains Mono",ui-monospace,monospace);color:rgba(245,248,252,.65);letter-spacing:.05em;margin-top:3px;text-transform:uppercase}\
.ifc-close{background:transparent;border:0;color:rgba(245,248,252,.7);font-size:24px;cursor:pointer;padding:4px 8px;line-height:1;border-radius:6px;transition:background .15s}\
.ifc-close:hover{background:rgba(255,255,255,.1);color:#fff}\
\
.ifc-body{flex:1;padding:18px;overflow-y:auto;display:flex;flex-direction:column;gap:12px;background:#FAFAF7;-webkit-overflow-scrolling:touch}\
.ifc-msg{max-width:88%;padding:10px 14px;border-radius:14px;font-size:.92rem;line-height:1.5;animation:ifc-msg-in .25s ease}\
@keyframes ifc-msg-in{from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)}}\
.ifc-msg-bot{background:#fff;color:#2A2D33;border:1px solid #eaf0f7;align-self:flex-start;border-top-left-radius:4px}\
.ifc-msg-user{background:linear-gradient(135deg,#084595 0%,#4b8dcc 100%);color:#fff;align-self:flex-end;border-top-right-radius:4px}\
.ifc-typing{display:flex;gap:4px;padding:14px 16px;background:#fff;border:1px solid #eaf0f7;border-radius:14px;border-top-left-radius:4px;align-self:flex-start;max-width:80px}\
.ifc-typing span{width:7px;height:7px;border-radius:50%;background:#9CA3AF;animation:ifc-blink 1.4s ease-in-out infinite}\
.ifc-typing span:nth-child(2){animation-delay:.2s}\
.ifc-typing span:nth-child(3){animation-delay:.4s}\
@keyframes ifc-blink{0%,80%,100%{opacity:.3;transform:translateY(0)} 40%{opacity:1;transform:translateY(-3px)}}\
\
.ifc-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}\
.ifc-chip{padding:8px 14px;background:#fff;border:1.5px solid #eaf0f7;border-radius:20px;font:500 .82rem inherit;color:#0A1F3D;cursor:pointer;transition:all .15s}\
.ifc-chip:hover{border-color:#084595;background:#eef4fc}\
.ifc-chip.is-primary{background:#084595;color:#fff;border-color:#084595}\
.ifc-chip.is-primary:hover{background:#073a83}\
.ifc-chip.is-wa{background:#22C55E;color:#fff;border-color:#22C55E}\
.ifc-chip.is-wa:hover{background:#16A34A}\
\
.ifc-input-row{padding:12px 16px;background:#fff;border-top:1px solid #eaf0f7;display:flex;gap:8px;align-items:center;flex-shrink:0}\
.ifc-input{flex:1;padding:10px 14px;border:1.5px solid #eaf0f7;border-radius:24px;font:1rem inherit;color:#0A1F3D;background:#FAFAF7;outline:none;transition:border-color .15s}\
.ifc-input:focus{border-color:#084595;background:#fff}\
.ifc-input-send{width:42px;height:42px;border-radius:50%;background:#084595;border:0;color:#fff;font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .15s}\
.ifc-input-send:hover{background:#073a83}\
.ifc-input-send:disabled{background:#D6D1C5;cursor:not-allowed}\
\
.ifc-foot{padding:10px 16px;background:#fff;border-top:1px solid #eaf0f7;font:.7rem/.9 var(--font-mono,"JetBrains Mono",ui-monospace,monospace);color:#6E6F73;text-align:center;letter-spacing:.04em;flex-shrink:0}\
.ifc-foot a{color:#084595;text-decoration:none;font-weight:600}\
.ifc-foot a:hover{text-decoration:underline}\
';
  var styleTag = document.createElement('style');
  styleTag.setAttribute('data-ifc', '1');
  styleTag.textContent = css;

  // ----- DOM construction -----
  function createWidget(){
    // Remove any existing .fab-wa pill (replaced)
    var oldPill = document.querySelector('.fab-wa');
    if (oldPill) oldPill.remove();

    // Also remove the older live-chat FAB that main.v2.js builds. Both are
    // 60x60 circles pinned to the bottom-right (.lc-root at 20px, .ifc-fab at
    // 22px), so they sat on top of each other: the green WhatsApp button won on
    // z-index, but .lc-trigger's ember rim and its .lc-trigger-pulse halo —
    // orange, scaling to 1.6 — leaked out around it. That halo was the "weird
    // orange background". One widget replaces the other; it must not survive.
    // This runs only where the chat widget does, so the wizard and ROI pages
    // (which return early above) keep the live-chat FAB as their only one.
    var legacyChat = document.querySelector('.lc-root');
    if (legacyChat) legacyChat.remove();

    document.head.appendChild(styleTag);

    var fab = document.createElement('div');
    fab.className = 'ifc-fab';
    fab.id = 'ifc-fab';
    fab.innerHTML = '\
<button class="ifc-fab-pill" id="ifc-fab-pill" type="button" aria-label="Get a sized quote in 60 seconds">\
  <span>Engineering desk</span>\
  <strong>Get a sized quote &nbsp;&rarr;</strong>\
</button>\
<a class="ifc-fab-btn" id="ifc-fab-btn" aria-label="Chat with us on WhatsApp" href="https://wa.me/923215383544" target="_blank" rel="noopener">\
  <svg class="wa-logo" width="32" height="32" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>\
  <span class="ifc-fab-dot" aria-hidden="true"></span>\
</a>';

    var panel = document.createElement('div');
    panel.className = 'ifc-panel';
    panel.id = 'ifc-panel';
    panel.setAttribute('role','dialog');
    panel.setAttribute('aria-label','Engineering chat');
    panel.innerHTML = '\
<div class="ifc-head">\
  <div class="ifc-head-meta">\
    <div class="ifc-head-avatar">IF</div>\
    <div class="ifc-head-text"><strong>Engineering desk</strong><span>Online &middot; usually replies same day</span></div>\
  </div>\
  <button class="ifc-close" id="ifc-close" aria-label="Close chat" type="button">&times;</button>\
</div>\
<div class="ifc-body" id="ifc-body" role="log" aria-live="polite"></div>\
<div class="ifc-input-row" id="ifc-input-row" style="display:none">\
  <input class="ifc-input" id="ifc-input" type="text" placeholder="Type your answer..." aria-label="Your answer">\
  <button class="ifc-input-send" id="ifc-input-send" aria-label="Send" type="button">&rarr;</button>\
</div>\
<div class="ifc-foot">Real engineer &middot; not AI &middot; <a href="/tools/concept-wizard">full wizard &rarr;</a></div>';

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    wireEvents();

    // One-time attention bounce after 8s on first page view of session.
    // Subtle — the bigger FAB + WhatsApp-green colour does the heavy lifting.
    if (!sessionStorage.getItem('ifc_bounced')){
      setTimeout(function(){
        if (!state.open){
          fab.classList.add('is-bounced');
          setTimeout(function(){ fab.classList.remove('is-bounced'); }, 900);
          try { sessionStorage.setItem('ifc_bounced', '1'); } catch(_){}
        }
      }, 8000);
    }
  }

  // ----- script flow -----
  var sectorOptions = [
    { v:'pharma', label:'Pharma / vaccines' },
    { v:'fresh-produce', label:'Fresh produce' },
    { v:'frozen', label:'Frozen / meat / seafood' },
    { v:'dairy-beverage', label:'Dairy / beverage' },
    { v:'ca', label:'Dates / CA storage' },
    { v:'3pl', label:'3PL / multi-temp' },
    { v:'industrial', label:'Industrial' },
    { v:'unsure', label:'Not sure yet' }
  ];
  var capacityOptions = [
    { v:'micro', label:'< 25 tonnes' },
    { v:'small', label:'25–250 tonnes' },
    { v:'medium', label:'250–1,500 tonnes' },
    { v:'large', label:'1,500–5,000 tonnes' },
    { v:'mega', label:'5,000+ tonnes' },
    { v:'unsure', label:'Not sure' }
  ];
  var cityOptions = [
    { v:'Lahore', label:'Lahore' },
    { v:'Karachi', label:'Karachi' },
    { v:'Islamabad', label:'Islamabad' },
    { v:'Multan', label:'Multan' },
    { v:'Faisalabad', label:'Faisalabad' },
    { v:'Saudi Arabia', label:'Saudi Arabia' },
    { v:'UAE / GCC', label:'UAE / GCC' },
    { v:'Other', label:'Other' }
  ];

  function addBot(text, opts){
    opts = opts || {};
    var body = $('ifc-body');
    if (opts.typing){
      var t = document.createElement('div');
      t.className = 'ifc-typing';
      t.id = 'ifc-typing-tmp';
      t.innerHTML = '<span></span><span></span><span></span>';
      body.appendChild(t);
      body.scrollTop = body.scrollHeight;
      setTimeout(function(){
        var tt = $('ifc-typing-tmp');
        if (tt) tt.remove();
        var m = document.createElement('div');
        m.className = 'ifc-msg ifc-msg-bot';
        m.innerHTML = text;
        body.appendChild(m);
        body.scrollTop = body.scrollHeight;
        if (opts.then) opts.then();
      }, opts.delay || 700);
    } else {
      var m = document.createElement('div');
      m.className = 'ifc-msg ifc-msg-bot';
      m.innerHTML = text;
      body.appendChild(m);
      body.scrollTop = body.scrollHeight;
      if (opts.then) opts.then();
    }
  }
  function addUser(text){
    var body = $('ifc-body');
    var m = document.createElement('div');
    m.className = 'ifc-msg ifc-msg-user';
    m.textContent = text;
    body.appendChild(m);
    body.scrollTop = body.scrollHeight;
  }
  function addChips(options, onPick){
    var body = $('ifc-body');
    var wrap = document.createElement('div');
    wrap.className = 'ifc-chips';
    options.forEach(function(o){
      var c = document.createElement('button');
      c.className = 'ifc-chip';
      c.type = 'button';
      c.textContent = o.label;
      c.addEventListener('click', function(){
        wrap.remove();
        addUser(o.label);
        onPick(o);
      });
      wrap.appendChild(c);
    });
    body.appendChild(wrap);
    body.scrollTop = body.scrollHeight;
  }
  function showInput(placeholder, validator, onSubmit){
    var row = $('ifc-input-row');
    var input = $('ifc-input');
    var send = $('ifc-input-send');
    row.style.display = 'flex';
    input.placeholder = placeholder || 'Type your answer...';
    input.value = '';
    setTimeout(function(){ input.focus(); }, 100);
    function fire(){
      var v = input.value.trim();
      if (validator && !validator(v)){
        input.style.borderColor = '#C0392B';
        setTimeout(function(){ input.style.borderColor = ''; }, 1500);
        return;
      }
      addUser(v);
      input.value = '';
      row.style.display = 'none';
      onSubmit(v);
    }
    send.onclick = fire;
    input.onkeydown = function(e){ if (e.key === 'Enter') fire(); };
  }
  function hideInput(){
    $('ifc-input-row').style.display = 'none';
  }

  // ----- the script -----
  function startScript(){
    state.step = 'sector';
    state.answers = {};
    persist();
    track('chat_step', { step: 'sector' });
    addBot('Got it. <strong>What are you storing?</strong>', { typing: true, delay: 500, then: function(){
      addChips(sectorOptions, function(pick){
        state.answers.sector = pick.v;
        state.answers.sectorLabel = pick.label;
        persist();
        track('chat_step', { step: 'capacity', sector: pick.v });
        state.step = 'capacity';
        setTimeout(function(){
          addBot('Roughly how much per month?', { typing: true, delay: 600, then: function(){
            addChips(capacityOptions, function(pick){
              state.answers.capacity = pick.v;
              state.answers.capacityLabel = pick.label;
              persist();
              track('chat_step', { step: 'city', capacity: pick.v });
              state.step = 'city';
              setTimeout(function(){
                addBot('Where will the site be?', { typing: true, delay: 600, then: function(){
                  addChips(cityOptions, function(pick){
                    state.answers.city = pick.v;
                    persist();
                    handoff();
                  });
                }});
              }, 200);
            });
          }});
        }, 200);
      });
    }});
  }

  function handoff(){
    track('chat_submit', { channel: 'whatsapp', step: state.step });
    state.step = 'done';
    persist();
    addBot('Building your brief...', { typing: true, delay: 800, then: function(){
      // Compose WhatsApp message
      var msg =
        'Hi Izhar Foster — chat widget brief.\n\n' +
        '*Project*\n' +
        '• Sector: ' + state.answers.sectorLabel + '\n' +
        '• Capacity: ' + state.answers.capacityLabel + '\n' +
        '• Location: ' + state.answers.city + '\n\n' +
        'Please send back a sized concept and an indicative budget within 24 hours.\n' +
        '— Sent via izharfoster.com chat (' + location.pathname + ')';
      var url = 'https://wa.me/' + waNumber() + '?text=' + encodeURIComponent(msg);
      addBot('Got it. Tap below to open WhatsApp — your structured brief is pre-filled, just hit <strong>Send</strong>.', { delay: 600, then: function(){
        var body = $('ifc-body');
        var wrap = document.createElement('div');
        wrap.className = 'ifc-chips';
        wrap.innerHTML =
          '<a class="ifc-chip is-wa" href="' + url + '" target="_blank" rel="noopener" style="text-decoration:none;display:inline-block">Open WhatsApp &rarr;</a>' +
          '<a class="ifc-chip" href="/tools/roi-payback" style="text-decoration:none;display:inline-block">Play with ROI numbers</a>';
        body.appendChild(wrap);
        body.scrollTop = body.scrollHeight;
        // auto-open WhatsApp after a short delay for mobile UX
        setTimeout(function(){
          window.open(url, '_blank', 'noopener');
        }, 600);
      }});
    }});
  }

  // ----- the choice screen (first time panel opens) -----
  function renderChoice(){
    var body = $('ifc-body');
    body.innerHTML = '';
    addBot('Hi — Izhar Foster engineering desk. <strong>How can we help?</strong>', { delay: 0, then: function(){
      addChips([
        { label:'WhatsApp now', v:'wa-direct' },
        { label:'Quick brief — 3 taps', v:'chat' },
        { label:'Full wizard (5 questions)', v:'wizard' }
      ], function(pick){
        if (pick.v === 'chat'){
          startScript();
        } else if (pick.v === 'wa-direct'){
          track('chat_step', { step: 'wa_direct' });
          window.open(directWaUrl(), '_blank', 'noopener');
          addBot('Opening WhatsApp...', { delay: 300 });
        } else if (pick.v === 'wizard'){
          track('chat_step', { step: 'to_wizard' });
          window.location.href = '/tools/concept-wizard';
        }
      });
    }});
  }

  // ----- event wiring -----
  function open(){
    state.open = true;
    persist();
    $('ifc-panel').classList.add('is-open');
    $('ifc-fab').classList.add('is-open');
    track('chat_open', { from: location.pathname });
    // resume from state.step if mid-flow, otherwise start fresh
    if (state.step === 'done' || state.step === 'choice' || !state.answers.sector){
      state.step = 'choice';
      renderChoice();
    } else {
      // Light "welcome back" then continue from where left off
      $('ifc-body').innerHTML = '';
      addBot('Welcome back. Let\'s pick up where we left off.', { delay: 0, then: function(){
        // re-trigger appropriate step
        if (state.step === 'capacity'){
          addBot('Roughly how much per month?', { typing: true, then: function(){
            addChips(capacityOptions, function(pick){
              state.answers.capacity = pick.v; state.answers.capacityLabel = pick.label; persist();
              state.step = 'city';
              setTimeout(function(){ open(); }, 200);
            });
          }});
        } else {
          // simplest: restart for any other partial step
          state.step = 'choice';
          state.answers = {};
          renderChoice();
        }
      }});
    }
  }
  function close(){
    state.open = false;
    persist();
    $('ifc-panel').classList.remove('is-open');
    $('ifc-fab').classList.remove('is-open');
    hideInput();
    track('chat_dismiss', { step: state.step });
  }
  function dismissForSession(){
    try { sessionStorage.setItem(SESSION_DISMISS_KEY, '1'); } catch(_){}
    var fab = $('ifc-fab');
    var panel = $('ifc-panel');
    if (fab) fab.remove();
    if (panel) panel.remove();
  }

  function wireEvents(){
    function toggle(){ if (state.open) close(); else open(); }
    var waBtn = $('ifc-fab-btn');
    function refreshWa(){ waBtn.href = directWaUrl(); }
    refreshWa();
    ['pointerdown','focus','mouseenter'].forEach(function(ev){ waBtn.addEventListener(ev, refreshWa); });
    var pill = $('ifc-fab-pill');
    if (pill) pill.addEventListener('click', toggle);
    $('ifc-close').addEventListener('click', close);
    // Esc to close
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && state.open) close();
    });
  }

  // ----- init -----
  if (document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', createWidget);
  } else {
    createWidget();
  }

  // expose for potential debugging / from-CTA triggering
  window.IzharChat = {
    open: open,
    close: close,
    dismiss: dismissForSession,
    reset: function(){ try { sessionStorage.removeItem(STATE_KEY); sessionStorage.removeItem(SESSION_DISMISS_KEY); } catch(_){} location.reload(); }
  };
})();
