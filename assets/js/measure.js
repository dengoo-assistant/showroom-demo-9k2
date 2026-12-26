import { brand } from './brand/index.js';
import { esc, money } from './ui.js';
import * as cart from './store.js';

const state = { type: brand.measure.types[0].id, rw: 340, rd: 320, pw: 180, pd: 200 };

const typeOf = id => brand.measure.types.find(t => t.id === id) || brand.measure.types[0];
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// سعر تقديري للقطعة على المقاس: بيتحرك مع العرض والعمق حوالين سعر المقاس الافتراضي
function estimate(t) {
  if (!t.price) return null;
  const wr = state.pw / t.w[1];
  const dr = state.pd / t.d[1];
  const f = clamp(0.55 + 0.45 * wr, 0.7, 1.55) * clamp(0.9 + 0.1 * dr, 0.9, 1.15);
  return Math.round((t.price * f) / 500) * 500;
}

export function measureHTML(compact = false) {
  const m = brand.measure;
  return `<section class="studio" id="studio">
    <div class="studio-in">
      <div class="studio-panel">
        <div class="stack">
          <span class="eyebrow" style="color:var(--goldSoft)">${esc(brand.sections.measureKicker)}</span>
          <h2 class="h-lg" style="color:var(--onDark)">${esc(brand.sections.measureTitle)}</h2>
          <p class="lead" style="color:rgba(247,242,233,.7)">${esc(brand.sections.measureLead)}</p>
        </div>
        <div class="field">
          <label>${esc(brand.ui.pieceType)}</label>
          <div class="seg" data-seg>${m.types.map(t => `<button data-type="${t.id}" class="${t.id === state.type ? 'on' : ''}">${esc(t.name)}</button>`).join('')}</div>
        </div>
        <div class="field">
          <label>${esc(brand.ui.roomWidth)} <b data-out="rw"></b></label>
          <input type="range" data-in="rw" min="200" max="600" step="10" value="${state.rw}">
        </div>
        <div class="field">
          <label>${esc(brand.ui.roomDepth)} <b data-out="rd"></b></label>
          <input type="range" data-in="rd" min="200" max="600" step="10" value="${state.rd}">
        </div>
        <div class="field">
          <label>${esc(brand.ui.pieceSize)} — ${esc(brand.ui.width)} <b data-out="pw"></b></label>
          <input type="range" data-in="pw" min="60" max="420" step="5" value="${state.pw}">
        </div>
        <div class="field">
          <label>${esc(brand.ui.pieceSize)} — ${esc(brand.ui.depth)} <b data-out="pd"></b></label>
          <input type="range" data-in="pd" min="35" max="260" step="5" value="${state.pd}">
        </div>
        <div class="reco" data-reco></div>
        <div class="verdict" data-verdict><i></i><span></span></div>
        <div class="est" data-est></div>
        <button class="btn btn-gold btn-block" data-add-custom>${esc(brand.ui.addCustom)}</button>
      </div>
      <div class="plan-wrap">
        <svg class="plan" viewBox="0 0 560 420" role="img" aria-label="مخطط الأوضة بمقياس رسم" data-plan></svg>
        <p style="font-size:.75rem;opacity:.55;text-align:center">${esc(brand.ui.clearance)}: ${brand.measure.clearance} ${esc(brand.ui.cm)}</p>
      </div>
    </div>
  </section>`;
}

function draw() {
  const svg = document.querySelector('[data-plan]');
  if (!svg) return;
  const t = typeOf(state.type);
  const pad = 54, W = 560, H = 420;
  const maxW = W - pad * 2, maxH = H - pad * 2;
  const s = Math.min(maxW / state.rw, maxH / state.rd);
  const rw = state.rw * s, rd = state.rd * s;
  const x0 = (W - rw) / 2, y0 = (H - rd) / 2;
  const fits = state.pw <= state.rw && state.pd <= state.rd;
  const gap = state.rd - state.pd;
  const pw = Math.min(state.pw, state.rw) * s, pd = Math.min(state.pd, state.rd) * s;
  const px = x0 + (rw - pw) / 2, py = y0;
  const clear = Math.max(0, gap) * s;
  const good = fits && gap >= brand.measure.clearance;
  const color = !fits ? '#E6007E' : good ? '#7FD6AA' : '#E4CE97';

  svg.innerHTML = `
    <rect x="${x0}" y="${y0}" width="${rw}" height="${rd}" fill="rgba(247,242,233,.05)" stroke="rgba(247,242,233,.35)" stroke-width="1.5" rx="4"/>
    <rect x="${px}" y="${py}" width="${pw}" height="${pd}" fill="${color}22" stroke="${color}" stroke-width="2" rx="4"/>
    ${fits ? `<rect x="${px}" y="${py + pd}" width="${pw}" height="${clear}" fill="rgba(201,164,76,.13)" stroke="var(--goldSoft)" stroke-dasharray="4 4" stroke-width="1"/>` : ''}
    <line class="dim" x1="${x0}" y1="${y0 + rd + 22}" x2="${x0 + rw}" y2="${y0 + rd + 22}"/>
    <text x="${x0 + rw / 2}" y="${y0 + rd + 40}" text-anchor="middle">${state.rw} سم</text>
    <line class="dim" x1="${x0 - 22}" y1="${y0}" x2="${x0 - 22}" y2="${y0 + rd}"/>
    <text x="${x0 - 30}" y="${y0 + rd / 2}" text-anchor="middle" transform="rotate(-90 ${x0 - 30} ${y0 + rd / 2})">${state.rd} سم</text>
    <text x="${px + pw / 2}" y="${py + pd / 2 + 4}" text-anchor="middle" fill="${color}" style="font-size:13px;font-weight:600">${state.pw}×${state.pd}</text>
    ${fits ? `<text x="${px + pw / 2}" y="${py + pd + clear / 2 + 4}" text-anchor="middle" style="font-size:10px;fill:rgba(247,242,233,.6)">حركة ${gap} سم</text>` : ''}
    <text x="${W / 2}" y="24" text-anchor="middle" style="font-size:12px;fill:rgba(247,242,233,.5)">${esc(t.name)} — مخطط بمقياس رسم</text>`;

  const estEl = document.querySelector('[data-est]');
  if (estEl) {
    const e = estimate(t);
    estEl.innerHTML = e
      ? `<span>${esc(brand.ui.estLabel || 'تقدير مبدئي على المقاس')}</span><b>${money(e)}</b><span class="dim">${esc(brand.ui.estNote || 'يتأكد بعد القياس — السعر النهائي حسب التشطيب')}</span>`
      : '';
    estEl.classList.toggle('empty', !e);
  }

  const v = document.querySelector('[data-verdict]');
  if (v) {
    v.className = 'verdict' + (!fits ? ' bad' : good ? '' : ' warn');
    v.querySelector('span').textContent = !fits ? brand.ui.verdictNo : good ? brand.ui.verdictFits : brand.ui.verdictTight;
  }
  document.querySelectorAll('[data-out]').forEach(o => {
    const k = o.dataset.out; o.textContent = `${state[k]} ${brand.ui.cm}`;
  });
  // recommendations
  const reco = document.querySelector('[data-reco]');
  if (reco) {
    const recs = [];
    const step = 10;
    const maxW = clamp(Math.floor((state.rw - 40) / step) * step, t.w[0], t.w[2]);
    const maxD = clamp(Math.floor((state.rd - brand.measure.clearance) / step) * step, t.d[0], t.d[2]);
    if (maxW >= t.w[0]) recs.push({ w: maxW, d: clamp(state.pd, t.d[0], maxD) });
    const mid = clamp(Math.floor(((t.w[1] + maxW) / 2) / step) * step, t.w[0], t.w[2]);
    if (mid !== maxW) recs.push({ w: mid, d: clamp(t.d[1], t.d[0], Math.max(t.d[0], maxD)) });
    reco.innerHTML = `<span style="font-size:.75rem;opacity:.55;width:100%">${esc(brand.ui.recommended)}</span>` +
      recs.map(r => `<button data-rec="${r.w}:${r.d}">${r.w}×${r.d} ${esc(brand.ui.cm)}</button>`).join('');
  }
}

export function bindMeasure(root = document) {
  const studio = root.querySelector('#studio');
  if (!studio) return;
  studio.addEventListener('input', e => {
    const k = e.target.dataset.in;
    if (!k) return;
    state[k] = Number(e.target.value);
    draw();
  });
  studio.addEventListener('click', e => {
    const tb = e.target.closest('[data-type]');
    if (tb) {
      state.type = tb.dataset.type;
      const t = typeOf(state.type);
      state.pw = t.w[1]; state.pd = t.d[1];
      studio.querySelectorAll('[data-seg] button').forEach(b => b.classList.toggle('on', b.dataset.type === state.type));
      studio.querySelector('[data-in="pw"]').value = state.pw;
      studio.querySelector('[data-in="pd"]').value = state.pd;
      studio.querySelector('[data-in="pw"]').max = t.w[2];
      studio.querySelector('[data-in="pd"]').max = t.d[2];
      studio.querySelector('[data-in="pw"]').min = t.w[0];
      studio.querySelector('[data-in="pd"]').min = t.d[0];
      draw();
    }
    const rb = e.target.closest('[data-rec]');
    if (rb) {
      const [w, d] = rb.dataset.rec.split(':').map(Number);
      state.pw = w; state.pd = d;
      studio.querySelector('[data-in="pw"]').value = w;
      studio.querySelector('[data-in="pd"]').value = d;
      draw();
    }
    if (e.target.closest('[data-add-custom]')) {
      const t = typeOf(state.type);
      const est = estimate(t);
      cart.add({
        productId: 'custom-' + state.type,
        name: `${brand.ui.customPiece} — ${t.name}`,
        image: brand.measure.customImage || brand.rooms[0].image,
        price: est,
        priceNote: 'تقدير مبدئي على المقاس — يتأكد بعد القياس',
        size: `${state.pw}×${state.pd} ${brand.ui.cm}`,
        room: `${state.rw}×${state.rd} ${brand.ui.cm}`
      });
      import('./ui.js').then(m => m.toast(`${brand.ui.added} — ${t.name}`));
    }
  });
  draw();
}
