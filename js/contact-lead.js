// Save first; only an acknowledged Sheet write is a received lead.
(function () {
  'use strict';
  var form = document.getElementById('quote-form');
  if (!form) return;
  var button = form.querySelector('[type="submit"]');
  var note = document.getElementById('form-note');
  var whatsapp = document.getElementById('form-whatsapp');
  var sending = false, saved = false, pending = null;
  var initialButton = button.innerHTML;

  function val(key) { var el = form.elements[key]; return el ? String(el.value || '').trim() : ''; }
  function track(event, props) { if (window.IzharTrack) window.IzharTrack.track(event, props); }
  function message(text) { note.textContent = text; }
  function phoneValid() {
    var p = val('phone'), digits = p.replace(/\D/g, '');
    form.elements.phone.setCustomValidity(digits.length >= 7 && digits.length <= 15 && /^[+\d\s().-]+$/.test(p) ? '' : 'Please enter a valid phone number, including your area or country code.');
  }
  // Enhanced Conversions needs E.164: 0321-5383544 / 03215383544 /
  // +92 321 5383544 must all become +923215383544 or matching collapses.
  function toE164(raw) {
    var t = String(raw || '').trim();
    if (t.charAt(0) === '+') return '+' + t.slice(1).replace(/\D/g, '');
    var d = t.replace(/\D/g, '');
    if (!d) return '';
    if (d.indexOf('0092') === 0) return '+' + d.slice(2);
    if (d.indexOf('92') === 0 && d.length >= 12) return '+' + d;
    return '+92' + (d.charAt(0) === '0' ? d.slice(1) : d);
  }
  function enquiry(id) {
    var lines = ['Hi Izhar Foster — website quote request.'];
    [['name','Name'],['phone','Phone'],['company','Company'],['email','Email'],['location','City'],['product','Product'],['industry','Industry'],['capacity','Capacity'],['temperature','Temperature'],['notes','Project notes']].forEach(function (pair) {
      if (val(pair[0])) lines.push(pair[1] + ': ' + val(pair[0]));
    });
    if (id) lines.push('Website lead: ' + id);
    lines.push('— Sent via izharfoster.com');
    return lines.join('\n');
  }
  function setWhatsApp(id) {
    var number = window.IzharWA ? window.IzharWA.number() : '923215383544';
    whatsapp.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(enquiry(id));
    whatsapp.removeAttribute('data-ref-stamped');
  }
  // Refresh before the global click tracker stamps attribution onto the URL.
  window.addEventListener('click', function (e) {
    if (e.target.closest && e.target.closest('#form-whatsapp')) setWhatsApp(saved && pending ? pending.id : '');
  }, true);
  form.elements.phone.addEventListener('input', phoneValid);
  form.elements.name.addEventListener('input', function () { this.setCustomValidity(''); });
  // Wake the Sheet's Apps Script as soon as the visitor starts typing: it
  // cold-starts in ~10 s, typing a request takes longer, so the save that
  // follows lands on a warm script (~2 s instead of 13+ s).
  form.addEventListener('focusin', function warm() {
    form.removeEventListener('focusin', warm);
    try { fetch('/api/leads?warm=1', { method: 'GET', keepalive: true }).catch(function () {}); } catch (_) {}
  });
  var params = new URLSearchParams(location.search);
  if (params.get('summary') && !val('notes')) form.elements.notes.value = params.get('summary').slice(0, 3000);
  else if (params.get('interest') && !val('notes')) form.elements.notes.value = 'I would like to discuss: ' + params.get('interest').slice(0, 180);

  function fields() {
    var data = {};
    ['name','phone','email','company','notes','location','industry','product','capacity','temperature','website'].forEach(function (key) { data[key] = val(key); });
    var click = window.IzharTrack && window.IzharTrack.clickId();
    var attribution = {};
    try { attribution = JSON.parse(sessionStorage.getItem('izhar_session_attribution') || '{}') || {}; } catch (_) {}
    data.click_id = click ? click.id : '';
    data.click_type = click ? click.type : '';
    data.landing_page = click ? click.landing : (attribution.first_landing || '/contact');
    data.source = attribution.source || '';
    data.medium = attribution.medium || '';
    data.campaign = click ? click.campaign : (attribution.campaign || '');
    data.term = click ? click.term : '';
    data.wa_line = window.IzharWA ? window.IzharWA.line : '';
    data.source_tool = (params.get('tool') || '').slice(0, 80);
    return data;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending || saved) return;
    phoneValid();
    form.elements.name.setCustomValidity(val('name').length >= 2 ? '' : 'Please enter your name (at least two characters).');
    if (!form.checkValidity()) {
      var invalid = form.querySelector(':invalid');
      var disclosure = invalid && invalid.closest('details');
      if (disclosure) disclosure.open = true;
      form.reportValidity(); return;
    }
    var data = fields();
    // Keep the same id when retrying an uncertain write: the server deduplicates it.
    if (!pending) pending = { id: crypto.randomUUID() };
    data.lead_id = pending.id;
    sending = true;
    button.textContent = 'Sending your request…';
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    message('Sending securely. This can take up to 30 seconds. You can also contact us on WhatsApp below.');
    setWhatsApp('');
    Array.from(form.elements).forEach(function (el) { el.disabled = true; });

    function recordReceived() {
    // Ads conversion + Enhanced Conversions. Only allowlisted, non-personal
    // fields reach analytics; user_data rides only on this plain dataLayer
    // push (GTM hashes it in the browser), never on track(), so GA4 never
    // sees raw contact details. Transaction ID = the lead UUID.
    var nameParts = val('name').split(/\s+/);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'generate_lead', lead_id: pending.id, click_ref: pending.id, lead_channel: 'website_form',
      lead_product: val('product'), lead_industry: val('industry'), lead_city: val('location'), lead_capacity: val('capacity'),
      user_data: { email_address: val('email'), phone_number: toE164(val('phone')),
        address: { first_name: nameParts[0] || '', last_name: nameParts.slice(1).join(' ') } } });
    if (window.IzharTrack && window.IzharTrack.markLead) window.IzharTrack.markLead();

    }

    fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data), keepalive: true, signal: AbortSignal.timeout(35000) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok || res.j.ok !== true || res.j.saved !== true || res.j.lead_id !== pending.id) throw new Error('unconfirmed');
        saved = true;
        button.textContent = 'Request received ✓';
        message('Your request is saved. An engineer will contact you within one working day. You can also send your details on WhatsApp.');
        setWhatsApp(pending.id);
        whatsapp.textContent = 'Also send on WhatsApp';
        recordReceived();
        track('lead_received', { form: 'quote', lead_id: pending.id, channel: 'website_form' });
      })
      .catch(function () {
        track('form_submit_error', { form: 'quote', reason: 'save_not_confirmed' });
        Array.from(form.elements).forEach(function (el) { el.disabled = false; });
        button.innerHTML = initialButton;
        setWhatsApp('');
        whatsapp.classList.add('is-primary');
        whatsapp.innerHTML = 'Send on WhatsApp <small>details filled in</small>';
        message('We could not confirm your request. Your details are still here. Please retry, or send them on WhatsApp.');
      }).finally(function () {
        sending = false;
        form.removeAttribute('aria-busy');
      });
  });
})();
