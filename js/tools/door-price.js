/* ==========================================================================
   COLD ROOM DOOR SIZE & PRICE CALCULATOR — Tool 10
   Recommends door type, clear opening, leaf thickness and protection for one
   opening, prices it from data-door-prices.json (anchored to door_pkr in
   data-pricing.json), and estimates the yearly refrigeration energy lost
   through the open door with the ASHRAE Refrigeration Handbook Ch. 24
   door-infiltration method (Gosney & Olama 1975).
   ========================================================================== */

(function () {
  'use strict';

  /* ---------------- pure model (no DOM) — exposed for the test suite ---- */

  function psat(T) {
    // Saturation vapour pressure, Pa. Magnus form over water (T ≥ 0) and ice.
    return T >= 0
      ? 610.94 * Math.exp(17.625 * T / (T + 243.04))
      : 611.21 * Math.exp(22.587 * T / (T + 273.86));
  }

  function airState(T, rh) {
    const P = 101325;
    const pv = rh * psat(T);
    const w = 0.622 * pv / (P - pv);                       // kg water / kg dry air
    const h = 1006 * T + w * (2501000 + 1860 * T);          // J / kg dry air
    const rho = P / (287.055 * (T + 273.15)) * (1 + w) / (1 + 1.6078 * w); // kg/m³
    return { w, h, rho };
  }

  // Sensible + latent heat gain with the door fully open, W.
  // q = 0.221 · A · (h_i − h_r) · ρ_r · (1 − ρ_i/ρ_r)^0.5 · (g·H)^0.5 · F_m
  function openDoorWatts(widthM, heightM, inside, outside) {
    const i = airState(outside.t, outside.rh);
    const r = airState(inside.t, inside.rh);
    if (i.rho >= r.rho || i.h <= r.h) return 0;
    const Fm = Math.pow(2 / (1 + Math.cbrt(r.rho / i.rho)), 1.5);
    return 0.221 * widthM * heightM * (i.h - r.h) * r.rho *
      Math.sqrt(1 - i.rho / r.rho) * Math.sqrt(9.81 * heightM) * Fm;
  }

  function thicknessFor(data, room, setpointC) {
    if (room && room.thickness_mm) return room.thickness_mm;
    const rule = data.thickness_rules.rules.find(r => setpointC <= r.max_c);
    return rule ? rule.mm : 100;
  }

  const round1k = (n) => Math.round(n / 1000) * 1000;

  // Price of one door leaf + frame + hardware, with its line items.
  // kind: 'hinged' | 'sliding' | 'high_speed'
  function priceDoor(data, kind, o) {
    const t = data.types[kind];
    const opt = data.options;
    const areaM2 = (o.wMm * o.hMm) / 1e6;
    const perimM = 2 * (o.wMm + o.hMm) / 1000;
    const lines = [];
    let leaf;
    if (kind === 'high_speed') {
      leaf = t.base_pkr + t.pkr_per_m2 * areaM2;
      if (o.setpointC < 0) leaf *= 1 + opt.high_speed_freezer_uplift;
      lines.push([o.setpointC < 0 ? 'High-speed door, freezer-rated' : 'High-speed door', leaf]);
    } else {
      const tf = data.thickness_factor[String(o.thicknessMm)] || 1;
      leaf = t.base_pkr + t.pkr_per_m2 * areaM2 * tf;
      if (o.setpointC <= -30) leaf *= 1 + opt.heavy_duty_uplift;
      if (o.seal) leaf *= 1 + opt.hermetic_seal_uplift;
      if (o.stainless) leaf *= 1 + opt.stainless_leaf_uplift;
      lines.push([`${t.label}, ${o.thicknessMm} mm PIR`, leaf]);
      if (o.setpointC < 0) lines.push(['Heated frame (anti-freeze)', perimM * opt.heated_frame_pkr_per_m]);
      if (o.motorised) lines.push(['Motorised operator + safety sensors', opt.motorised_operator_pkr]);
      if (o.vision) lines.push([o.setpointC < 0 ? 'Heated vision panel' : 'Vision panel', opt.vision_panel_pkr]);
    }
    const total = lines.reduce((s, l) => s + l[1], 0);
    return { lines, total };
  }

  function protectionPrice(data, kind, wMm, hMm) {
    const opt = data.options;
    if (kind === 'strip') return Math.max(opt.strip_curtain_min_pkr, (wMm * hMm / 1e6) * opt.strip_curtain_pkr_per_m2);
    if (kind === 'air') return opt.air_curtain_base_pkr + opt.air_curtain_pkr_per_m * wMm / 1000;
    return 0;
  }

  // Build every sensible configuration for this opening, price it and cost
  // its yearly open-door energy. Returns { configs, recommended, ... }.
  function evaluate(data, tariffs, s) {
    const room = data.rooms[s.room];
    const traffic = data.traffic[s.traffic];
    const setpointC = s.setpointC;
    const thicknessMm = thicknessFor(data, room, setpointC);
    const city = data.cities[s.city] || data.cities.Lahore;
    const outside = s.outside === 'anteroom' ? data.outside.anteroom : city;
    const inside = { t: setpointC, rh: room.rh };
    const tariff = (tariffs && (tariffs[s.city] || tariffs._default)) || 41;
    const cop = setpointC < 0 ? data.energy.cop_below_zero : data.energy.cop_above_zero;
    const days = data.energy.operating_days;
    const years = data.energy.years_for_total_cost;
    const forklift = !!traffic.forklift;
    const manualKind = (!forklift && s.wMm <= data.types.hinged.max_w_mm) ? 'hinged' : 'sliding';
    const qFull = openDoorWatts(s.wMm / 1000, s.hMm / 1000, inside, outside);
    const dT = Math.abs(outside.t - inside.t);
    const Df = dT > 11 ? 0.8 : 1.1;

    const common = { wMm: s.wMm, hMm: s.hMm, thicknessMm, setpointC, seal: !!room.seal, stainless: !!s.stainless, vision: !!s.vision };

    function energy(cycleS, standingMin, E) {
      const openS = s.passes * cycleS + standingMin * 60;
      const Dt = Math.min(1, openS / 86400);
      const qAvg = qFull * Dt * Df * (1 - E);                 // W, averaged over an operating day
      const kwhTh = qAvg * 24 * days / 1000;
      const kwhE = kwhTh / cop;
      return { Dt, qAvgW: qAvg, kwhTh, kwhE, pkr: kwhE * tariff };
    }

    const configs = [];
    const PE = data.protection_effectiveness;
    const manualCycle = data.types[manualKind].cycle_s;
    const mLabel = manualKind === 'hinged' ? 'Hinged door' : 'Sliding door';

    // A — manual door, no protection (the baseline most rooms start from)
    {
      const p = priceDoor(data, manualKind, Object.assign({}, common, { motorised: false }));
      configs.push({ key: 'A', label: `${mLabel}, manual, no curtain`, kind: manualKind, motorised: false, protection: 'none',
        lines: p.lines, price: p.total, e: energy(manualCycle, s.standingMin, PE.none) });
    }
    // B — manual door + PVC strip curtain
    {
      const p = priceDoor(data, manualKind, Object.assign({}, common, { motorised: false }));
      const strip = protectionPrice(data, 'strip', s.wMm, s.hMm);
      configs.push({ key: 'B', label: `${mLabel}, manual + strip curtain`, kind: manualKind, motorised: false, protection: 'strip',
        lines: p.lines.concat([['PVC strip curtain (polar grade)', strip]]), price: p.total + strip, e: energy(manualCycle, s.standingMin, PE.strip) });
    }
    if (manualKind === 'sliding') {
      const motorCycle = data.types.sliding.cycle_s_motorised;
      // C — motorised sliding + strip curtain (closes itself, so no standing-open time)
      const pc = priceDoor(data, 'sliding', Object.assign({}, common, { motorised: true }));
      const strip = protectionPrice(data, 'strip', s.wMm, s.hMm);
      configs.push({ key: 'C', label: 'Sliding door, motorised + strip curtain', kind: 'sliding', motorised: true, protection: 'strip',
        lines: pc.lines.concat([['PVC strip curtain (polar grade)', strip]]), price: pc.total + strip, e: energy(motorCycle, 0, PE.strip) });
      if (forklift) {
        // D — motorised sliding + air curtain (no strips for forklifts to tear)
        const air = protectionPrice(data, 'air', s.wMm, s.hMm);
        configs.push({ key: 'D', label: 'Sliding door, motorised + air curtain', kind: 'sliding', motorised: true, protection: 'air',
          lines: pc.lines.concat([['Cold-store air curtain', air]]), price: pc.total + air, e: energy(motorCycle, 0, PE.air) });
      }
      if (s.wMm >= 1500 && (forklift || s.passes >= 100)) {
        // E — high-speed door; below 0 °C it needs an insulated door behind it for closed hours
        const hs = priceDoor(data, 'high_speed', common);
        let lines = hs.lines.slice();
        let price = hs.total;
        if (setpointC < 0) {
          const closure = priceDoor(data, 'sliding', Object.assign({}, common, { motorised: false, vision: false }));
          price += closure.total;
          lines = lines.concat(closure.lines.map(l => ['Closure: ' + l[0].charAt(0).toLowerCase() + l[0].slice(1), l[1]]));
        }
        configs.push({ key: 'E', label: setpointC < 0 ? 'High-speed door + insulated sliding closure' : 'High-speed door',
          kind: 'high_speed', motorised: true, protection: 'none', lines, price, e: energy(data.types.high_speed.cycle_s, 0, PE.none) });
      }
    }

    const band = data.band_pct / 100;
    configs.forEach(c => {
      c.priceMid = round1k(c.price);
      c.priceLow = round1k(c.price * (1 - band));
      c.priceHigh = round1k(c.price * (1 + band));
      c.totalCost = c.price + years * c.e.pkr;
    });

    // Recommendation: lowest 10-year cost (price + open-door energy) among the
    // practical options. Forklift drivers do not get off to shut a manual
    // door, so forklift openings only consider doors that close themselves.
    const practical = configs.filter(c => !forklift || c.motorised);
    const recommended = practical.reduce((a, b) => (b.totalCost < a.totalCost ? b : a)).key;
    // A high-speed door rarely wins on energy against intact strips; it earns
    // its price on throughput and on surviving forklift knocks.
    const highTrafficNote = (configs.some(c => c.key === 'E') && recommended !== 'E' && s.passes >= 150);

    return { configs, recommended, highTrafficNote, thicknessMm, uValue: data.thickness_rules.lambda_w_mk / (thicknessMm / 1000),
      qFullW: qFull, Df, cop, tariff, days, years, inside, outside, manualKind, forklift };
  }

  window.IzharDoorModel = { psat, airState, openDoorWatts, thicknessFor, priceDoor, protectionPrice, evaluate };

  /* ---------------- UI ---------------- */

  if (!document.getElementById('door-form')) return;

  (async function init() {
    if (!window.Izhar) await new Promise(r => setTimeout(r, 50));
    const { fmt, getData, readState, writeState, quoteUrl, whatsappUrl } = window.Izhar;
    const $ = (id) => document.getElementById(id);
    const rs = (n) => 'Rs ' + fmt(n);
    const lakh = (n) => n >= 1e7 ? `Rs ${fmt(n / 1e7, 2)} crore` : n >= 1e5 ? `Rs ${fmt(n / 1e5, 1)} lakh` : rs(n);

    const [data, pricing] = await Promise.all([getData('data-door-prices'), getData('data-pricing')]);
    const tariffs = pricing.city_tariff_pkr_per_kwh || {};

    const el = {
      room: $('room'), setpoint: $('setpoint'), traffic: $('traffic'), width: $('width'), height: $('height'),
      passes: $('passes'), standing: $('standing'), city: $('city'), outside: $('outside'), qty: $('qty'),
      stainless: $('opt-stainless'), vision: $('opt-vision'),
      headLabel: $('rec-label'), headPrice: $('price-mid'), headBand: $('price-band'), headTotal: $('price-total'),
      spec: $('spec-list'), energyLine: $('energy-line'), saveLine: $('save-line'),
      compareBody: $('compare-body'), linesBody: $('lines-body'), linesTotal: $('lines-total'),
      ctaQuote: $('cta-quote'), ctaWa: $('cta-wa'), ctaEmail: $('cta-email'),
      summary: $('summary-line'), math: $('math-body'), resetPick: $('reset-pick'), note: $('door-note'),
    };

    function fill(select, entries, selected) {
      entries.forEach(([value, label]) => {
        const o = document.createElement('option');
        o.value = value; o.textContent = label;
        if (value === selected) o.selected = true;
        select.appendChild(o);
      });
    }
    const keys = (obj) => Object.keys(obj).filter(k => !k.startsWith('$'));
    fill(el.room, keys(data.rooms).map(k => [k, data.rooms[k].label]), 'frozen');
    fill(el.traffic, keys(data.traffic).map(k => [k, data.traffic[k].label]), 'forklift');
    fill(el.city, keys(data.cities).map(k => [k, k]), 'Lahore');
    fill(el.outside, keys(data.outside).map(k => [k, data.outside[k].label]), 'yard');

    let pick = 'auto';

    function applyRoomDefaults() { el.setpoint.value = data.rooms[el.room.value].setpoint_c; }
    function applyTrafficDefaults() {
      const t = data.traffic[el.traffic.value];
      el.width.value = t.w_mm; el.height.value = t.h_mm; el.passes.value = t.passes; el.standing.value = t.standing_open_min;
    }

    const num = (input, lo, hi, dflt) => {
      const v = parseFloat(input.value);
      return isFinite(v) ? Math.min(hi, Math.max(lo, v)) : dflt;
    };

    function readInputs() {
      return {
        room: el.room.value,
        setpointC: num(el.setpoint, -45, 15, data.rooms[el.room.value].setpoint_c),
        traffic: el.traffic.value,
        wMm: num(el.width, 600, 6000, 2000),
        hMm: num(el.height, 1500, 6000, 2500),
        passes: num(el.passes, 0, 2000, 60),
        standingMin: num(el.standing, 0, 1440, 0),
        city: el.city.value,
        outside: el.outside.value,
        qty: Math.round(num(el.qty, 1, 200, 1)),
        stainless: el.stainless.checked,
        vision: el.vision.checked,
      };
    }

    let last = null;
    let evtTimer = null;

    function render() {
      const s = readInputs();
      const r = evaluate(data, tariffs, s);
      const chosenKey = (pick !== 'auto' && r.configs.some(c => c.key === pick)) ? pick : r.recommended;
      const c = r.configs.find(x => x.key === chosenKey);
      const base = r.configs.find(x => x.key === 'A');
      last = { s, r, c };

      el.headLabel.textContent = (chosenKey === r.recommended ? 'Recommended: ' : 'Your choice: ') + c.label;
      el.headPrice.textContent = rs(c.priceMid);
      el.headBand.textContent = `${rs(c.priceLow)} – ${rs(c.priceHigh)} per door (±${data.band_pct}%)`;
      el.headTotal.textContent = s.qty > 1 ? `${s.qty} doors: ${lakh(c.priceLow * s.qty)} – ${lakh(c.priceHigh * s.qty)}` : '';
      el.resetPick.hidden = (pick === 'auto' || chosenKey === r.recommended);

      const seal = data.rooms[s.room].seal;
      const spec = [
        ['Door', c.label],
        ['Clear opening', `${fmt(s.wMm)} × ${fmt(s.hMm)} mm (W × H)`],
        ['Leaf', c.kind === 'high_speed' ? 'Insulated high-speed curtain' : `${r.thicknessMm} mm FireSafe PIR · U ≈ ${fmt(r.uValue, 2)} W/m²K`],
        ['Frame', s.setpointC < 0 ? 'Heated frame (stops the gasket freezing to the frame)' : 'Standard frame'],
        ['Seal', seal === 'gas-tight' ? 'Gas-tight, 4-side compression (CA)' : seal === 'hermetic' ? 'Hermetic, 4-side compression (GMP)' : 'Multi-stage gasket'],
        ['Protection', c.protection === 'strip' ? 'PVC strip curtain' : c.protection === 'air' ? 'Air curtain' : c.kind === 'high_speed' ? 'Fast cycle instead of a curtain' : 'None'],
      ];
      if (s.setpointC < 0) spec.push(['Also needed', 'Pressure-relief port in the room wall, and floor heating if the slab is on grade']);
      el.spec.innerHTML = spec.map(([k, v]) => `<div class="fact"><span class="k">${k}</span><span class="v">${v}</span></div>`).join('');

      el.energyLine.textContent = `Open-door energy loss: ${fmt(c.e.kwhE)} kWh a year ≈ ${rs(round1k(c.e.pkr))} a year at Rs ${fmt(r.tariff, 1)}/kWh (${s.city}).`;
      const saving = base.e.pkr - c.e.pkr;
      const extra = c.price - base.price;
      if (c.key !== 'A' && saving > 0) {
        const months = extra > 0 ? (extra / saving) * 12 : 0;
        el.saveLine.textContent = `Against a manual door with no curtain, this saves ${rs(round1k(saving))} a year` +
          (extra > 0 ? ` and pays back its extra cost in about ${months < 1 ? 'one month' : fmt(months, 0) + ' months'}.` : '.');
      } else if (c.key === 'A') {
        const best = r.configs.reduce((a, b) => (b.e.pkr < a.e.pkr ? b : a));
        el.saveLine.textContent = best.key !== 'A'
          ? `An unprotected door is the costliest option to run. "${best.label}" cuts this to ${rs(round1k(best.e.pkr))} a year.`
          : '';
      } else el.saveLine.textContent = '';

      const minTotal = Math.min.apply(null, r.configs.map(x => x.totalCost));
      el.compareBody.innerHTML = r.configs.map(x => `
        <tr class="${x.key === chosenKey ? 'is-picked' : ''}">
          <th scope="row">${x.label}${x.key === r.recommended ? ' <span class="door-badge">Recommended</span>' : ''}</th>
          <td>${rs(x.priceMid)}</td>
          <td>${rs(round1k(x.e.pkr))}</td>
          <td>${lakh(round1k(x.totalCost))}${Math.abs(x.totalCost - minTotal) < 1 ? ' <span class="door-badge door-badge-low">Lowest</span>' : ''}</td>
          <td><button type="button" class="btn btn-outline btn-sm" data-pick="${x.key}" ${x.key === chosenKey ? 'aria-pressed="true"' : ''}>${x.key === chosenKey ? 'Priced above' : 'Price this'}</button></td>
        </tr>`).join('');

      el.note.hidden = !r.highTrafficNote;
      el.note.textContent = r.highTrafficNote
        ? `At ${s.passes} passes a day, consider the high-speed door even though it costs more to run than a motorised door with intact strips. It opens in 2–4 seconds so forklifts don't queue, has no strips to tear, and its soft curtain survives a knock. Strip curtains hit by forklifts all day often get damaged or removed, and a damaged curtain lets in about three times as much air.`
        : '';

      el.linesBody.innerHTML = c.lines.map(([k, v]) => `<tr><td>${k}</td><td>${rs(round1k(v))}</td></tr>`).join('');
      el.linesTotal.textContent = rs(c.priceMid);

      const summary = `Cold room door: ${c.label} · ${fmt(s.wMm)} × ${fmt(s.hMm)} mm clear · ` +
        `${c.kind === 'high_speed' ? 'high-speed curtain' : r.thicknessMm + ' mm PIR'}${s.setpointC < 0 ? ' · heated frame' : ''} · ` +
        `${data.rooms[s.room].label}, ${s.setpointC} °C · ${data.traffic[s.traffic].label}, ${s.passes} passes/day · ${s.city} · ` +
        `qty ${s.qty} → indicative ${rs(c.priceLow)} – ${rs(c.priceHigh)} per door · open-door energy ≈ ${rs(round1k(c.e.pkr))}/yr`;
      el.summary.textContent = summary;
      el.ctaQuote.href = quoteUrl('door-price', summary);
      el.ctaWa.href = whatsappUrl('Hi Izhar Foster, I want a price for insulated cold room doors.\n' + summary);
      if (el.ctaEmail) el.ctaEmail.href = `mailto:info@izharfoster.com?subject=${encodeURIComponent('Cold room door quote')}&body=${encodeURIComponent(summary)}`;

      el.math.innerHTML = `
        <p><strong>1 — Opening.</strong> ${fmt(s.wMm)} × ${fmt(s.hMm)} mm = ${fmt(s.wMm * s.hMm / 1e6, 2)} m². Wheeled loads get 300 mm clear each side of the widest load.</p>
        <p><strong>2 — Leaf thickness.</strong> ${s.setpointC} °C → ${r.thicknessMm} mm PIR (80 mm chillers, 100 mm freezers to −27 °C, 125 mm to −32 °C, 150 mm below; CA stores 125 mm). U = λ/t = 0.022 / ${r.thicknessMm / 1000} = ${fmt(r.uValue, 2)} W/m²K.</p>
        <p><strong>3 — Price.</strong> Door = base + rate × area × thickness factor, plus heated frame (Rs ${fmt(data.options.heated_frame_pkr_per_m)}/m of perimeter below 0 °C), operator, and curtain. Anchored to supply-and-install quotations; ±${data.band_pct}% band.</p>
        <p><strong>4 — Air through the open door</strong> (ASHRAE Refrigeration Handbook Ch. 24, Gosney &amp; Olama):<br>
        q = 0.221 · A · (h<sub>i</sub> − h<sub>r</sub>) · ρ<sub>r</sub> · (1 − ρ<sub>i</sub>/ρ<sub>r</sub>)<sup>0.5</sup> · (g·H)<sup>0.5</sup> · F<sub>m</sub><br>
        Outside ${fmt(r.outside.t, 1)} °C / ${fmt(r.outside.rh * 100)}% RH, inside ${s.setpointC} °C → q = <strong>${fmt(r.qFullW / 1000, 1)} kW</strong> while the door stands fully open.</p>
        <p><strong>5 — Time open.</strong> D<sub>t</sub> = (passes × seconds per pass + minutes left open × 60) ÷ 86,400. For the option priced above: ${s.passes} × ${c.kind === 'high_speed' ? data.types.high_speed.cycle_s : c.motorised ? data.types.sliding.cycle_s_motorised : data.types[c.kind].cycle_s} s${c.motorised ? ' (closes itself, so 0 min standing open)' : ` + ${s.standingMin} min`} → D<sub>t</sub> = ${fmt(c.e.Dt * 100, 2)}% of the day.</p>
        <p><strong>6 — Yearly cost.</strong> q × D<sub>t</sub> × D<sub>f</sub> ${fmt(r.Df, 1)} × (1 − E) [E: strip ${data.protection_effectiveness.strip}, air curtain ${data.protection_effectiveness.air}] × 24 h × ${r.days} days ÷ COP ${r.cop} = ${fmt(c.e.kwhE)} kWh × Rs ${fmt(r.tariff, 1)} = <strong>${rs(round1k(c.e.pkr))} a year</strong>.</p>
        <p style="font-size:.8em;color:var(--ink-2)">Counts air exchange through the open door only. Leaks round a worn gasket, door heater power and maintenance are not included. Climate is the city's annual mean, not the summer design day, so the yearly figure errs low.</p>`;

      writeState({ r: s.room, sp: s.setpointC, t: s.traffic, w: s.wMm, h: s.hMm, p: s.passes, o: s.standingMin,
        c: s.city, x: s.outside, q: s.qty, ss: s.stainless ? 1 : '', vp: s.vision ? 1 : '', k: pick === 'auto' ? '' : pick });

      clearTimeout(evtTimer);
      evtTimer = setTimeout(() => {
        if (!window.IzharTrack || !window.IzharTrack.track) return;
        window.IzharTrack.track('door_estimated', eventPayload());
      }, 700);
    }

    function eventPayload() {
      if (!last) return {};
      const { s, r, c } = last;
      return {
        tool: 'door-price', room: s.room, setpoint_c: s.setpointC, traffic: s.traffic,
        width_mm: s.wMm, height_mm: s.hMm, passes_day: s.passes, city: s.city, qty: s.qty,
        door_option: c.key, door_type: c.kind, recommended: r.recommended,
        price_pkr_mid: c.priceMid, total_pkr_mid: c.priceMid * s.qty,
        energy_pkr_year: Math.round(c.e.pkr), value: c.priceMid * s.qty,
      };
    }

    // Restore from URL (shared links, ad deep links), else defaults
    const st = readState();
    if (st.r && data.rooms[st.r]) el.room.value = st.r;
    if (st.t && data.traffic[st.t]) el.traffic.value = st.t;
    applyRoomDefaults(); applyTrafficDefaults();
    if (st.sp !== undefined && st.sp !== '') el.setpoint.value = st.sp;
    if (st.w) el.width.value = st.w;
    if (st.h) el.height.value = st.h;
    if (st.p !== undefined && st.p !== '') el.passes.value = st.p;
    if (st.o !== undefined && st.o !== '') el.standing.value = st.o;
    if (st.c && data.cities[st.c]) el.city.value = st.c;
    if (st.x && data.outside[st.x]) el.outside.value = st.x;
    if (st.q) el.qty.value = st.q;
    el.stainless.checked = st.ss === '1';
    el.vision.checked = st.vp === '1';
    if (st.k && /^[A-E]$/.test(st.k)) pick = st.k;

    el.room.addEventListener('change', () => { applyRoomDefaults(); render(); });
    el.traffic.addEventListener('change', () => { applyTrafficDefaults(); pick = 'auto'; render(); });
    ['setpoint', 'width', 'height', 'passes', 'standing', 'qty'].forEach(id => el[id].addEventListener('input', render));
    ['city', 'outside', 'stainless', 'vision'].forEach(id => el[id].addEventListener('change', render));
    el.compareBody.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-pick]');
      if (!b) return;
      pick = b.dataset.pick; render();
    });
    el.resetPick.addEventListener('click', () => { pick = 'auto'; render(); });

    // Door-funnel reporting. Not a lead_intent: the WhatsApp tap already
    // emits one from track.js, and the form lead counts when the Sheet saves it.
    [['cta-wa', 'whatsapp'], ['cta-quote', 'quote_form'], ['cta-email', 'email']].forEach(([id, channel]) => {
      const a = $(id);
      if (a) a.addEventListener('click', () => {
        if (window.IzharTrack && window.IzharTrack.track) window.IzharTrack.track('door_lead', Object.assign({ channel }, eventPayload()));
      });
    });

    render();

    if (window.Izhar.wireToolChrome) {
      try {
        window.Izhar.wireToolChrome({
          toolId: 'door-price',
          toolName: 'Cold Room Door Size & Price Calculator',
          serialize: () => ({ projectName: 'door', inputs: readInputs(), pick }),
          deserialize: (d) => {
            const i = d.inputs || {};
            if (i.room) el.room.value = i.room;
            if (i.traffic) el.traffic.value = i.traffic;
            if (i.setpointC != null) el.setpoint.value = i.setpointC;
            if (i.wMm) el.width.value = i.wMm;
            if (i.hMm) el.height.value = i.hMm;
            if (i.passes != null) el.passes.value = i.passes;
            if (i.standingMin != null) el.standing.value = i.standingMin;
            if (i.city) el.city.value = i.city;
            if (i.outside) el.outside.value = i.outside;
            if (i.qty) el.qty.value = i.qty;
            el.stainless.checked = !!i.stainless; el.vision.checked = !!i.vision;
            pick = d.pick || 'auto';
            render();
          },
          buildPDF: () => ({
            projectName: 'Cold room door estimate',
            sections: [
              { title: 'Recommended door', kv: Array.from(el.spec.querySelectorAll('.fact')).map(f => [f.querySelector('.k').textContent, f.querySelector('.v').textContent]) },
              { title: 'Indicative price', kv: [['Per door (mid)', el.headPrice.textContent], ['Band', el.headBand.textContent], ['Quantity', String(last.s.qty)]] },
              { title: 'Energy', kv: [['Open-door loss', el.energyLine.textContent], ['Saving', el.saveLine.textContent || '—']] },
            ],
            math: el.math.innerText,
            sources: [
              'ASHRAE Handbook — Refrigeration, Ch. 24 (door infiltration, Gosney & Olama 1975).',
              'Foster et al., Int. J. Refrigeration (2002): strip curtain 82–96%, air curtain 49–83% effective.',
              'Prices: Izhar Foster supply-and-install quotations, Pakistan delivered; ±20% band. Final price after a site survey.',
            ],
          }),
        });
      } catch (e) { /* chrome is optional; the calculator must still work */ }
    }
  })();
})();
