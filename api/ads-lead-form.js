// Google Ads lead form webhook -> signed Apps Script -> the same private Sheet
// as the contact form (api/leads.js). Google posts one JSON lead per request.
// Never log request bodies, contact details, click IDs or keys.
//
// Google sends the webhook key as `google_key`. Only its SHA-256 lives here
// (this repo is public). The key itself is set on the lead form asset in
// Google Ads. To rotate: new random key on the asset, new hash below.
const { createHash, createHmac, timingSafeEqual } = require('node:crypto');
const { clean } = require('./leads.js');

const KEY_SHA256 = 'cb3ae395269ec18b59146be9b07763884d6cfbc3818b3fd5ede08f003e73c8bd';
const CAMPAIGNS = { '24142109277': 'Ads: Cold store', '24157478563': 'Ads: PIR & PUF Panels',
  '24648247389': 'Ads: Doors', '24648273969': 'Ads: Brand' };
const FIELD = { FULL_NAME: 'name', PHONE_NUMBER: 'phone', WORK_PHONE: 'phone', EMAIL: 'email',
  WORK_EMAIL: 'email', CITY: 'location', REGION: 'location', COMPANY_NAME: 'company' };
// Standard Google columns we read separately or don't need. Anything else is
// an answer to one of our own questions ("What do you need?").
const STANDARD = new Set(['FIRST_NAME', 'LAST_NAME', 'POSTAL_CODE', 'STREET_ADDRESS', 'COUNTRY',
  'JOB_TITLE', 'PREFERRED_CONTACT_TIME']);

function keyOk(given, keyHash) {
  if (typeof given !== 'string' || !given || given.length > 200) return false;
  const a = createHash('sha256').update(given).digest();
  return timingSafeEqual(a, Buffer.from(keyHash, 'hex'));
}

// Google's lead_id is not a UUID; the Sheet dedupes on a UUID v4, so derive a
// stable one. Google re-sending the same lead maps to the same row.
function uuidFrom(id) {
  const h = createHash('sha256').update('gads-lead:' + id).digest('hex');
  const variant = (8 + (parseInt(h[16], 16) & 3)).toString(16);
  return h.slice(0, 8) + '-' + h.slice(8, 12) + '-4' + h.slice(13, 16) + '-' + variant + h.slice(17, 20) + '-' + h.slice(20, 32);
}

function toLead(body) {
  if (!body || typeof body !== 'object' || typeof body.lead_id !== 'string' || !body.lead_id || body.lead_id.length > 300) return null;
  const out = { lead_id: uuidFrom(body.lead_id) };
  const answers = [];
  for (const col of Array.isArray(body.user_column_data) ? body.user_column_data : []) {
    if (!col || typeof col.string_value !== 'string') continue;
    const value = col.string_value.trim();
    const key = FIELD[col.column_id];
    if (key) { if (!out[key]) out[key] = value; }
    else if (value && !STANDARD.has(col.column_id)) answers.push(value);
  }
  if (!out.name) {
    const first = (body.user_column_data || []).find(c => c && c.column_id === 'FIRST_NAME');
    const last = (body.user_column_data || []).find(c => c && c.column_id === 'LAST_NAME');
    out.name = [first && first.string_value, last && last.string_value].filter(Boolean).join(' ').trim();
  }
  out.product = (answers[0] || '').slice(0, 100);
  out.notes = ((body.is_test ? 'TEST lead sent from Google Ads, ignore. ' : '') + 'Google Ads lead form'
    + (answers.length ? '. Answers: ' + answers.join(' | ') : '')).slice(0, 3000);
  const gclid = typeof body.gcl_id === 'string' ? body.gcl_id.slice(0, 512) : '';
  out.click_id = gclid;
  out.click_type = gclid ? 'gclid' : '';
  out.source = 'google';
  out.medium = 'cpc';
  out.campaign = CAMPAIGNS[String(body.campaign_id)] || ('Ads: ' + String(body.campaign_id || '')).slice(0, 200);
  out.source_tool = 'ads_lead_form';
  return clean(out);
}

function makeHandler({ env = process.env, fetchImpl = globalThis.fetch, now = Date.now, keyHash = KEY_SHA256 } = {}) {
  return async function handler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    const reply = (status, data) => res.status(status).json(data);
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return reply(405, { ok: false, error: 'method_not_allowed' });
    }
    let body;
    try {
      const raw = typeof req.body === 'string' ? req.body
        : Buffer.isBuffer(req.body) ? req.body.toString('utf8') : JSON.stringify(req.body);
      if (!raw || Buffer.byteLength(raw) > 32000) return reply(413, { ok: false, error: 'request_too_large' });
      body = JSON.parse(raw);
    } catch (_) { return reply(400, { ok: false, error: 'invalid_request' }); }
    if (!body || !keyOk(body.google_key, keyHash)) return reply(403, { ok: false, error: 'forbidden' });
    const lead = toLead(body);
    if (!lead) return reply(400, { ok: false, error: 'invalid_fields' });
    const url = env.LEAD_SHEETS_WEBHOOK_URL || '';
    const secret = env.LEAD_SHEETS_SECRET || '';
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url) || secret.length < 32) {
      return reply(503, { ok: false, error: 'temporarily_unavailable' });
    }
    // Every Google lead arrives from Google's servers, so the contact form's
    // per-IP daily limit would block real leads. The key already proves the
    // sender; key the limit on the lead itself so it never trips.
    const rateKey = createHmac('sha256', secret).update('ads-lead-form:' + lead.lead_id).digest('hex');
    const payload = JSON.stringify({ lead, rate_key: rateKey });
    const started = now();
    for (let attempt = 1; attempt <= 2; attempt++) {
      const left = 28000 - (now() - started);
      if (left < 4000) break;
      const timestamp = String(now());
      const signature = createHmac('sha256', secret).update(timestamp + '.' + payload).digest('hex');
      try {
        const response = await fetchImpl(url, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ timestamp, payload, signature }),
          signal: AbortSignal.timeout(Math.min(attempt === 1 ? 20000 : left, left)), redirect: 'follow'
        });
        if (!response.ok) throw new Error('upstream');
        const result = await response.json();
        if (result.ok === true && result.lead_id === lead.lead_id && result.saved === true) {
          return reply(200, { ok: true });
        }
      } catch (_) { /* retry below if time allows */ }
    }
    // Non-200 tells Google the delivery failed. The lead also stays
    // downloadable in Google Ads (Assets > Lead forms) for 30 days.
    return reply(503, { ok: false, error: 'save_not_confirmed' });
  };
}

module.exports = makeHandler();
module.exports.makeHandler = makeHandler;
module.exports.toLead = toLead;
module.exports.uuidFrom = uuidFrom;
