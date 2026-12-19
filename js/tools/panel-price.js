/* ==========================================================================
   PANEL PRICE ESTIMATOR — Tool 9
   Indicative PKR price for FireSafe PIR sandwich panels — Pakistan, 2026 cost guide rates.
   Live updates as user changes thickness / facing / length / quantity / city.
   ========================================================================== */

(async function () {
  if (!window.Izhar) await new Promise(r => setTimeout(r, 50));
  const { fmt, getData, readState, writeState, quoteUrl, whatsappUrl } = Izhar;

  const $ = (id) => document.getElementById(id);

  const els = {
    material: $('material'),
    thickness: $('thickness'),
    facing: $('facing'),
    length: $('length'),
    qty: $('qty'),
    qtyUnit: $('qty-unit-seg'),
    city: $('city'),

    bigMin: $('big-min'),
    bigMid: $('big-mid'),
    bigMax: $('big-max'),
    perM2Range: $('per-m2-range'),
    perSqftRange: $('per-sqft-range'),

    barMin: $('bar-min'),
    barMid: $('bar-mid'),
    barMax: $('bar-max'),

    lineSubtotal: $('line-subtotal'),
    lineFreight: $('line-freight'),
    lineDiscount: $('line-discount'),
    lineTotal: $('line-total'),
    lineQty: $('line-qty'),
    lineSpec: $('line-spec'),
    lineU: $('line-u'),

    summaryLine: $('summary-line'),
    confidenceNote: $('confidence-note'),
    publishWarning: $('publish-warning'),

    ctaQuote: $('cta-quote'),
    ctaWa: $('cta-wa'),
    ctaEmail: $('cta-email'),

    mathBody: $('math-body'),
  };

  // Versioned URL: the JSON and this script change together (city premium replaced flat freight, 2026-12-19)
  const data = await fetch('../js/tools/data-panel-prices.json?v=20261219').then(r => r.json());

  // Populate material dropdown (PIR / PUF / EPS) — answers the puf/eps/pir price queries
  if (els.material && data.material_multipliers) {
    ['pir', 'puf', 'eps'].forEach(key => {
      const m = data.material_multipliers[key];
      if (!m) return;
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = m.label;
      if (key === 'pir') opt.selected = true;
      els.material.appendChild(opt);
    });
  }

  // Populate thickness dropdown — all 6 thicknesses, marked publishable vs project-priced
  data.panels.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p.thicknessMm;
    opt.textContent = `${p.thicknessMm} mm — U = ${p.uValueSI.toFixed(2)} W/m²K — ${p.label}`;
    if (p.thicknessMm === 100) opt.selected = true;
    els.thickness.appendChild(opt);
  });

  // Populate facing dropdown
  Object.entries(data.facing_multipliers).forEach(([key, v]) => {
    if (key.startsWith('$')) return;
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = v.label;
    if (key === 'standard') opt.selected = true;
    els.facing.appendChild(opt);
  });

  // Populate length dropdown
  Object.entries(data.length_uplifts).forEach(([key, v]) => {
    if (key.startsWith('$')) return;
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = v.label;
    if (key === 'standard') opt.selected = true;
    els.length.appendChild(opt);
  });

  // Populate city dropdown
  const cities = [
    { value: 'lahore_local', label: 'Lahore (ex-works)' },
    { value: 'punjab_intercity', label: 'Faisalabad / Multan / Sialkot (+1–3%)' },
    { value: 'karachi', label: 'Karachi (+3–5%)' },
    { value: 'islamabad_rawalpindi', label: 'Islamabad / Rawalpindi (+5–8%)' },
    { value: 'kpk_balochistan', label: 'Peshawar / Quetta (+6–10%)' },
    { value: 'coastal', label: 'Gwadar / coastal Sindh (+8–12%)' },
  ];
  cities.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.value;
    opt.textContent = c.label;
    els.city.appendChild(opt);
  });

  // Bind segmented control for qty unit toggle (m² vs sqft)
  function bindSeg(el) {
    el.querySelectorAll('button').forEach(b => {
      b.addEventListener('click', () => {
        el.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', 'false'));
        b.setAttribute('aria-pressed', 'true');
        compute();
      });
    });
  }
  function getSeg(el) { return el.querySelector('button[aria-pressed="true"]')?.dataset.val; }
  bindSeg(els.qtyUnit);

  // Listeners on every input
  ['material', 'thickness', 'facing', 'length', 'qty', 'city'].forEach(id => {
    const el = $(id);
    if (el) el.addEventListener('input', compute);
    if (el) el.addEventListener('change', compute);
  });

  // ---------- math ----------
  function compute() {
    const thicknessMm = parseInt(els.thickness.value);
    const panel = data.panels.find(p => p.thicknessMm === thicknessMm);
    if (!panel) return;

    const materialKey = (els.material && els.material.value) || 'pir';
    const material = (data.material_multipliers && data.material_multipliers[materialKey]) || { multiplier: 1.0, label: 'FireSafe PIR', lambda: 0.022 };
    const materialMult = material.multiplier;
    const facingKey = els.facing.value;
    const facingMult = data.facing_multipliers[facingKey].multiplier;
    const lengthKey = els.length.value;
    const lengthMult = data.length_uplifts[lengthKey].multiplier;

    // qty unit
    const qtyUnit = getSeg(els.qtyUnit) || 'm2';
    let qtyM2 = parseFloat(els.qty.value) || 100;
    if (qtyUnit === 'sqft') qtyM2 = qtyM2 / 10.764;

    // Volume tier
    const tier = data.volume_discounts.tiers.find(t => qtyM2 >= t.minM2 && qtyM2 < t.maxM2);
    const volumeDiscount = tier?.discount || 0;

    // City premium over the Lahore ex-works price (2026 cost guide): low % on min, high % on max, midpoint on mid
    const cityKey = els.city.value;
    const [pLo, pHi] = (data.city_premium_pct[cityKey] || [0, 0]).map(x => x / 100);
    const pMid = (pLo + pHi) / 2;
    const pct = x => `${+(x * 100).toFixed(1)}%`;

    // Compute PKR/m² band
    const minBase = panel.priceMin * materialMult * facingMult * lengthMult * (1 - volumeDiscount);
    const midBase = panel.priceMid * materialMult * facingMult * lengthMult * (1 - volumeDiscount);
    const maxBase = panel.priceMax * materialMult * facingMult * lengthMult * (1 - volumeDiscount);

    // Final per-m² band (incl city premium)
    const minPerM2 = minBase * (1 + pLo);
    const midPerM2 = midBase * (1 + pMid);
    const maxPerM2 = maxBase * (1 + pHi);

    // Total PKR for the order
    const totalMin = minPerM2 * qtyM2;
    const totalMid = midPerM2 * qtyM2;
    const totalMax = maxPerM2 * qtyM2;

    // Outputs — big numbers (PKR total)
    els.bigMin.textContent = `Rs ${fmt(totalMin)}`;
    els.bigMid.textContent = `Rs ${fmt(totalMid)}`;
    els.bigMax.textContent = `Rs ${fmt(totalMax)}`;

    // Per-unit ranges
    els.perM2Range.textContent = `Rs ${fmt(minPerM2)} – ${fmt(maxPerM2)}`;
    els.perSqftRange.textContent = `Rs ${fmt(minPerM2 / 10.764)} – ${fmt(maxPerM2 / 10.764)}`;

    // Visual bar — relative widths so mid is centered, min/max flank it
    const widthMid = 60;
    const widthMin = (minPerM2 / midPerM2) * widthMid;
    const widthMax = (maxPerM2 / midPerM2) * widthMid;
    els.barMin.style.width = `${widthMin}%`;
    els.barMid.style.width = `${widthMid}%`;
    els.barMax.style.width = `${widthMax}%`;

    // Line items breakdown
    els.lineQty.textContent = qtyUnit === 'sqft'
      ? `${fmt(qtyM2 * 10.764, 0)} sqft (${fmt(qtyM2, 0)} m²)`
      : `${fmt(qtyM2, 0)} m² (${fmt(qtyM2 * 10.764, 0)} sqft)`;
    const matName = materialKey.toUpperCase();
    els.lineSpec.textContent = `${thicknessMm} mm ${matName} · ${data.facing_multipliers[facingKey].label.split(':')[0]} facing · ${data.length_uplifts[lengthKey].label.split(' —')[0]}`;
    els.lineU.textContent = `${panel.uValueSI.toFixed(2)} W/m²K`;

    const subtotalMid = panel.priceMid * materialMult * facingMult * lengthMult * qtyM2;
    const discountAmt = subtotalMid * volumeDiscount;
    const freightAmt = (subtotalMid - discountAmt) * pMid;
    const totalNet = subtotalMid - discountAmt + freightAmt;

    els.lineSubtotal.textContent = `Rs ${fmt(subtotalMid)}`;
    els.lineDiscount.textContent = volumeDiscount > 0
      ? `−Rs ${fmt(discountAmt)} (${(volumeDiscount * 100).toFixed(0)}% — ${tier.label})`
      : '—';
    els.lineFreight.textContent = pHi > 0
      ? `Rs ${fmt(freightAmt)} (+${pct(pMid)}, mid of ${pct(pLo)}–${pct(pHi)})`
      : '—';
    els.lineTotal.textContent = `Rs ${fmt(totalNet)}`;

    // Confidence note
    if (!panel.publishable) {
      els.publishWarning.style.display = 'block';
      els.publishWarning.textContent = panel.priceNote || `${thicknessMm} mm is marked "Project-priced": the final number is confirmed by quote.`;
    } else {
      els.publishWarning.style.display = 'none';
    }

    els.confidenceNote.textContent = panel.confidence === 'medium'
      ? 'Indicative band, using the same PIR rates as our 2026 cost guide. Final price confirmed at quote.'
      : 'Interpolated band. Final price confirmed at quote.';

    // Summary line for CTAs
    const summary = `${thicknessMm} mm ${matName} panel · ${data.facing_multipliers[facingKey].label.split(':')[0]} facing · ${fmt(qtyM2, 0)} m² · ${cities.find(c => c.value === cityKey)?.label || ''} → indicative Rs ${fmt(totalMin)} – ${fmt(totalMax)} (mid Rs ${fmt(totalMid)})`;
    els.summaryLine.textContent = summary;

    // CTA URLs
    if (els.ctaQuote) {
      els.ctaQuote.href = quoteUrl
        ? quoteUrl('panel-price', summary)
        : `../contact?subject=${encodeURIComponent('Sandwich panel quote')}&note=${encodeURIComponent(summary)}`;
    }
    if (els.ctaWa) {
      els.ctaWa.href = whatsappUrl
        ? whatsappUrl(summary)
        : `https://wa.me/${(window.IzharWA && window.IzharWA.number()) || '923215383544'}?text=${encodeURIComponent('Sandwich panel quote: ' + summary)}`;
    }
    if (els.ctaEmail) {
      els.ctaEmail.href = `mailto:info@izharfoster.com?subject=${encodeURIComponent('Sandwich panel quote — ' + thicknessMm + ' mm')}&body=${encodeURIComponent(summary)}`;
    }

    // Show-the-math
    if (els.mathBody) {
      els.mathBody.innerHTML = `
        <p><strong>Step 1 — Base PKR/m² for ${thicknessMm} mm (PIR baseline, 2026 cost guide${panel.priceNote ? ', interpolated' : ''}):</strong><br>
        Min ${fmt(panel.priceMin)} · Mid ${fmt(panel.priceMid)} · Max ${fmt(panel.priceMax)}</p>

        <p><strong>Step 2 — Material multiplier (${matName}, λ ${material.lambda ?? '—'}):</strong> × ${materialMult.toFixed(2)} ${materialKey !== 'pir' ? `<span style="color:var(--ink-2)">— ${material.note || ''}</span>` : ''}</p>

        <p><strong>Step 3 — Facing multiplier (${facingKey}):</strong> × ${facingMult.toFixed(2)}</p>
        <p><strong>Step 4 — Length multiplier (${lengthKey}):</strong> × ${lengthMult.toFixed(2)}</p>

        <p><strong>Step 5 — Volume discount tier:</strong> ${tier?.label || '—'} ${volumeDiscount > 0 ? `(−${(volumeDiscount * 100).toFixed(0)}%)` : ''}</p>

        <p><strong>Step 6 — City premium over Lahore (${cities.find(c => c.value === cityKey)?.label || cityKey}):</strong> min +${pct(pLo)} · mid +${pct(pMid)} · max +${pct(pHi)}</p>

        <p><strong>Step 7 — Per-m² band after all factors:</strong><br>
        Min Rs ${fmt(minPerM2)} · Mid Rs ${fmt(midPerM2)} · Max Rs ${fmt(maxPerM2)}</p>

        <p><strong>Step 8 — Total for ${fmt(qtyM2, 0)} m²:</strong><br>
        Rs ${fmt(totalMin)} – Rs ${fmt(totalMax)}</p>

        <p style="font-size:.75em;color:var(--ink-2);margin-top:1em;border-top:1px solid var(--paper-3);padding-top:.75em;">
        Methodology: PIR base bands and city premiums are the published rates in our 2026 cold storage cost guide; 60 and 80 mm are interpolated between neighbouring rows. FireSafe PIR specification: B1 fire class, λ 0.022 W/m·K aged BS EN 14509, eco-pentane blowing agent. Indicative — final quote on application.
        </p>
      `;
    }

    // URL state
    writeState({
      m: materialKey,
      t: thicknessMm,
      f: facingKey,
      l: lengthKey,
      q: parseFloat(els.qty.value),
      u: qtyUnit,
      c: cityKey,
    });
  }

  // Restore from URL
  const state = readState();
  const cityKeyNow = k => (k === 'karachi_islamabad' ? 'karachi' : k);
  if (state.m && els.material) els.material.value = state.m;
  if (state.t) els.thickness.value = state.t;
  if (state.f) els.facing.value = state.f;
  if (state.l) els.length.value = state.l;
  if (state.q) els.qty.value = state.q;
  if (state.u) {
    const btn = els.qtyUnit.querySelector(`button[data-val="${state.u}"]`);
    if (btn) {
      els.qtyUnit.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
    }
  }
  if (state.c) els.city.value = cityKeyNow(state.c);

  // Initial compute
  compute();

  // Wire shared chrome (Save/Open/Print + methodology)
  if (Izhar.wireToolChrome) {
    Izhar.wireToolChrome({
      toolId: 'panel-price',
      toolName: 'Sandwich Panel Price Estimator',
      getState: () => ({
        material: els.material ? els.material.value : 'pir',
        thickness: parseInt(els.thickness.value),
        facing: els.facing.value,
        length: els.length.value,
        qty: parseFloat(els.qty.value),
        qtyUnit: getSeg(els.qtyUnit),
        city: els.city.value,
      }),
      buildPDF: () => ({
        projectName: `Sandwich panel price estimate — ${(els.material ? els.material.value : 'pir').toUpperCase()} ${els.thickness.value} mm`,
        sections: [
          { title: 'Specification', kv: [
            ['Core material', (els.material ? els.material.value : 'pir').toUpperCase()],
            ['Thickness', `${els.thickness.value} mm`],
            ['Facing', els.facing.options[els.facing.selectedIndex]?.text || '—'],
            ['Quantity', els.lineQty?.textContent || `${els.qty.value}`],
            ['Delivery zone', els.city.options[els.city.selectedIndex]?.text || '—'],
          ]},
          { title: 'Indicative estimate', kv: [
            ['Per m²', els.perM2Range?.textContent || '—'],
            ['Per sq ft', els.perSqftRange?.textContent || '—'],
            ['Order total (mid)', els.bigMid?.textContent || '—'],
            ['Order total (range)', `${els.bigMin?.textContent || ''} – ${els.bigMax?.textContent || ''}`],
          ]},
        ],
        math: els.mathBody?.innerText || '',
        sources: [
          'PIR base bands: Izhar Foster 2026 cold storage cost guide (50, 75, 100, 125, 150 mm); 60 and 80 mm interpolated. City premiums from the same guide.',
          'PIR baseline: BS EN 14509 aged λ 0.022 W/m·K, B1 fire class. Material multipliers: PUF ×0.85, EPS ×0.67.',
          'Final price confirmed by quote — imported PU-chemical and steel-coil inputs drift quarter to quarter.',
        ],
      }),
      setState: (s) => {
        if (s.material && els.material) els.material.value = s.material;
        if (s.thickness) els.thickness.value = s.thickness;
        if (s.facing) els.facing.value = s.facing;
        if (s.length) els.length.value = s.length;
        if (s.qty) els.qty.value = s.qty;
        if (s.city) els.city.value = cityKeyNow(s.city);
        if (s.qtyUnit) {
          const btn = els.qtyUnit.querySelector(`button[data-val="${s.qtyUnit}"]`);
          if (btn) {
            els.qtyUnit.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', 'false'));
            btn.setAttribute('aria-pressed', 'true');
          }
        }
        compute();
      },
    });
  }
})();
