import { brand } from './brand/index.v12262008.js';
import { esc, money, sheet, closeSheet, toast, waLink } from './ui.v12262008.js';
import * as cart from './store.v12262008.js';

const U = () => brand.ui;
const arNum = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const pick = () => brand.products.filter(p => p.price).slice(0, 4);

/* ---------- instalments you drag, not read ---------- */
export function installmentHTML() {
  const list = pick();
  if (!list.length || !brand.installments) return '';
  const c = brand.installments;
  const p0 = list[0];
  const months0 = c.months || 12;
  return `<section class="section inst-sec">
    <div class="shell">
      <div class="section-head reveal">
        <div class="txt"><span class="eyebrow">${esc(U().instKicker)}</span>
        <h2 class="h-lg">${esc(U().instTitle)}</h2></div>
        <p class="dim" style="max-width:32ch;font-size:.86rem">${esc(U().instLead)}</p>
      </div>
      <div class="inst-card" data-inst>
        <div class="inst-chips">
          ${list.map((p, i) => `<button class="inst-chip${i === 0 ? ' on' : ''}" data-inst-pick="${p.id}" data-price="${p.price}" data-name="${esc(p.name)}">
            <img src="${p.images[0]}" alt=""><span>${esc(p.name)}</span></button>`).join('')}
        </div>
        <div class="inst-main">
          <div class="inst-num">
            <b data-inst-monthly>${money(Math.ceil(p0.price / months0 / 50) * 50)}</b>
            <span>${esc(U().instPer)}</span>
          </div>
          <input type="range" min="3" max="24" step="1" value="${months0}" data-inst-range
                 aria-label="${esc(U().instMonths)}">
          <div class="inst-scale"><span>٣ ${esc(U().instMonths)}</span><span data-inst-m>${arNum(months0)} ${esc(U().instMonths)}</span><span>٢٤ ${esc(U().instMonths)}</span></div>
          <div class="inst-meta">
            <span>${esc(U().instTotal)}: <b data-inst-total>${money(p0.price)}</b></span>
            <span class="dim">${esc(c.note)}</span>
          </div>
        </div>
      </div>
    </div>
  </section>`;
}

export function bindInstallment(root = document) {
  const card = root.querySelector('[data-inst]');
  if (!card || card.dataset.bound) return;
  card.dataset.bound = '1';
  const range = card.querySelector('[data-inst-range]');
  const monthly = card.querySelector('[data-inst-monthly]');
  const total = card.querySelector('[data-inst-total]');
  const mLabel = card.querySelector('[data-inst-m]');
  let price = Number(card.querySelector('.inst-chip')?.dataset.price || 0);

  const paint = () => {
    const m = Number(range.value);
    monthly.textContent = money(Math.ceil(price / m / 50) * 50);
    total.textContent = money(price);
    mLabel.textContent = `${arNum(m)} ${U().instMonths}`;
    const pct = (m - 3) / 21 * 100;
    range.style.setProperty('--fill', pct + '%');
  };

  range.addEventListener('input', paint);
  card.addEventListener('click', e => {
    const chip = e.target.closest('[data-inst-pick]');
    if (!chip) return;
    card.querySelectorAll('.inst-chip').forEach(c => c.classList.toggle('on', c === chip));
    price = Number(chip.dataset.price);
    paint();
  });
  paint();
}

/* ---------- the piece, in real people's rooms ---------- */
export function realRoomsHTML() {
  const list = brand.realRooms || [];
  if (!list.length) return '';
  return `<section class="section rr-sec">
    <div class="shell">
      <div class="section-head reveal">
        <div class="txt"><span class="eyebrow">${esc(U().rrKicker)}</span>
        <h2 class="h-lg">${esc(U().rrTitle)}</h2></div>
        <p class="dim" style="max-width:32ch;font-size:.86rem">${esc(U().rrLead)}</p>
      </div>
    </div>
    <div class="rr-scroll">
      ${list.map(r => `<figure class="rr-card">
        <img src="${r.img}" alt="${esc(r.t)}" loading="lazy">
        <figcaption><b>${esc(r.t)}</b><span>${esc(r.d)}</span></figcaption>
      </figure>`).join('')}
    </div>
  </section>`;
}

/* ---------- بالمقاس: اسحب العرض، السعر بيتحرك معاه ---------- */
const sizePts = () => {
  const cfg = brand.sizeSlider;
  if (!cfg || !Array.isArray(cfg.sizes)) return [];
  return cfg.sizes.slice().sort((a, b) => a.w - b.w);
};

const priceAt = (pts, w) => {
  if (!pts.length) return 0;
  if (w <= pts[0].w) return pts[0].price;
  const last = pts[pts.length - 1];
  if (w >= last.w) return last.price;
  for (let i = 1; i < pts.length; i++) {
    if (w <= pts[i].w) {
      const a = pts[i - 1], b = pts[i];
      const t = (w - a.w) / (b.w - a.w);
      return Math.round((a.price + (b.price - a.price) * t) / 500) * 500;
    }
  }
  return last.price;
};

export function sizeSliderHTML() {
  const cfg = brand.sizeSlider;
  const pts = sizePts();
  if (!cfg || pts.length < 2) return '';
  const p = brand.products.find(x => x.id === cfg.productId) || brand.products.find(x => x.price);
  if (!p) return '';
  const wall = cfg.wallCm || 320;
  const start = pts[1].w;
  const ticks = [];
  for (let cm = 0; cm <= wall; cm += 50) {
    ticks.push(`<i style="right:${(cm / wall * 100).toFixed(2)}%"><b>${cm % 100 === 0 ? arNum(cm) : ''}</b></i>`);
  }
  return `<section class="section szl-sec">
    <div class="shell">
      <div class="section-head reveal">
        <div class="txt"><span class="eyebrow">${esc(U().szKicker)}</span>
        <h2 class="h-lg">${esc(U().szTitle)}</h2></div>
        <p class="dim" style="max-width:32ch;font-size:.86rem">${esc(U().szLead)}</p>
      </div>
      <div class="szl" data-szl data-name="${esc(p.name)}" data-wall="${wall}">
        <div class="szl-stage">
          <div class="szl-item" data-szl-item style="width:${(start / wall * 100).toFixed(2)}%">
            <img src="${p.images[0]}" alt="${esc(p.name)}" loading="lazy">
            <span class="szl-tag" data-szl-tag>${arNum(start)} ${esc(U().szCm)}</span>
          </div>
          <div class="szl-ruler">${ticks.join('')}</div>
        </div>
        <div class="szl-panel">
          <div class="szl-read">
            <div class="szl-price"><b data-szl-price>${money(priceAt(pts, start))}</b><span>${esc(U().szPrice)}</span></div>
            <div class="szl-width"><span>${esc(U().szWidth)}</span><b data-szl-w>${arNum(start)} ${esc(U().szCm)}</b></div>
          </div>
          <input type="range" min="${pts[0].w}" max="${pts[pts.length - 1].w}" step="10" value="${start}" data-szl-range
                 aria-label="${esc(U().szWidth)}">
          <div class="szl-scale"><span>${arNum(pts[0].w)}</span><span>${esc(U().szScale)}</span><span>${arNum(pts[pts.length - 1].w)}</span></div>
          <p class="szl-note">${esc(cfg.note || '')}</p>
          <a class="btn btn-dark btn-block" data-szl-cta target="_blank" rel="noopener"
             href="${waLink(`${brand.name.ar} — ${p.name} — ${start} ${U().szCm}`)}">${esc(U().szCta)}</a>
        </div>
      </div>
    </div>
  </section>`;
}

export function bindSizeSlider(root = document) {
  const box = root.querySelector('[data-szl]');
  if (!box || box.dataset.bound) return;
  box.dataset.bound = '1';
  const pts = sizePts();
  const wall = Number(box.dataset.wall) || 320;
  const range = box.querySelector('[data-szl-range]');
  const item = box.querySelector('[data-szl-item]');
  const tag = box.querySelector('[data-szl-tag]');
  const priceEl = box.querySelector('[data-szl-price]');
  const wEl = box.querySelector('[data-szl-w]');
  const cta = box.querySelector('[data-szl-cta]');

  const paint = () => {
    const w = Number(range.value);
    item.style.width = (w / wall * 100).toFixed(2) + '%';
    tag.textContent = `${arNum(w)} ${U().szCm}`;
    wEl.textContent = `${arNum(w)} ${U().szCm}`;
    priceEl.textContent = money(priceAt(pts, w));
    cta.href = waLink(`${brand.name.ar} — ${box.dataset.name} — ${w} ${U().szCm}`);
  };
  range.addEventListener('input', paint);
  paint();
}

/* ---------- قارن قطعتين ---------- */
const cmpProducts = () => brand.products.filter(p => p.price);

function cmpSlot(p, side) {
  if (!p) return '';
  return `<div class="cmp-slot">
    <button class="cmp-pick" data-cmp-pick="${side}">
      <img src="${p.images[0]}" alt="${esc(p.name)}">
      <span class="cmp-meta"><b>${esc(p.name)}</b><em>${money(p.price)}</em></span>
      <span class="cmp-swap">${esc(U().cmpChange)}</span>
    </button>
    <button class="cmp-add" data-cmp-add="${p.id}">${esc(U().addToCart)}</button>
  </div>`;
}

function cmpBody(a, b) {
  if (!a || !b) return '';
  const spec = p => p.specs ? `${arNum(p.specs.width)}×${arNum(p.specs.depth)}×${arNum(p.specs.height)} ${esc(U().szCm)}` : '—';
  const rows = [
    [U().cmpPrice, money(a.price), money(b.price)],
    [U().cmpSize, spec(a), spec(b)],
    [U().cmpMaterials, (a.materials || []).slice(0, 2).join(' · ') || '—', (b.materials || []).slice(0, 2).join(' · ') || '—'],
    [U().cmpFinishes, arNum((a.finishes || []).length), arNum((b.finishes || []).length)],
    [U().cmpLeadTime, `${arNum(brand.delivery?.productionDays || 0)} ${esc(U().cmpDays)}`, `${arNum(brand.delivery?.productionDays || 0)} ${esc(U().cmpDays)}`],
    [U().cmpWarranty, `${arNum(brand.warranty?.years || 0)} ${esc(U().cmpYears)}`, `${arNum(brand.warranty?.years || 0)} ${esc(U().cmpYears)}`]
  ];
  const diff = Math.abs(a.price - b.price);
  const cheaper = a.price <= b.price ? a : b;
  const wider = (a.specs?.width || 0) >= (b.specs?.width || 0) ? a : b;
  const gap = Math.abs((a.specs?.width || 0) - (b.specs?.width || 0));
  const verdict = a.price === b.price && gap === 0
    ? ''
    : `<p class="cmp-verdict">${esc(U().cmpVerdict)
        .replace('{cheaper}', cheaper.name)
        .replace('{diff}', money(diff))
        .replace('{wider}', wider.name)
        .replace('{gap}', arNum(gap))}</p>`;
  return `<div class="cmp-slots">${cmpSlot(a, 'a')}<span class="cmp-vs">${esc(U().cmpVs)}</span>${cmpSlot(b, 'b')}</div>
    <div class="cmp-rows">${rows.map(([k, va, vb]) => `<div class="cmp-row"><span class="cmp-k">${esc(k)}</span><span class="cmp-v">${va}</span><span class="cmp-v">${vb}</span></div>`).join('')}</div>
    ${verdict}`;
}

export function compareHTML() {
  const cfg = brand.compare;
  const all = cmpProducts();
  if (!cfg || all.length < 2) return '';
  const ids = (cfg.picks || []).filter(id => all.some(p => p.id === id));
  all.forEach(p => { if (ids.length < 2 && !ids.includes(p.id)) ids.push(p.id); });
  const a = all.find(p => p.id === ids[0]), b = all.find(p => p.id === ids[1]);
  return `<section class="section cmp-sec">
    <div class="shell">
      <div class="section-head reveal">
        <div class="txt"><span class="eyebrow">${esc(U().cmpKicker)}</span>
        <h2 class="h-lg">${esc(U().cmpTitle)}</h2></div>
        <p class="dim" style="max-width:32ch;font-size:.86rem">${esc(U().cmpIntro)}</p>
      </div>
      <div class="cmp" data-cmp data-a="${esc(a.id)}" data-b="${esc(b.id)}">
        <div class="cmp-body" data-cmp-body>${cmpBody(a, b)}</div>
      </div>
    </div>
  </section>`;
}

export function bindCompare(root = document) {
  const box = root.querySelector('[data-cmp]');
  if (!box || box.dataset.bound) return;
  box.dataset.bound = '1';
  const body = box.querySelector('[data-cmp-body]');
  const all = cmpProducts();
  const byId = id => all.find(p => p.id === id);
  const paint = () => { body.innerHTML = cmpBody(byId(box.dataset.a), byId(box.dataset.b)); };

  body.addEventListener('click', e => {
    const pick = e.target.closest('[data-cmp-pick]');
    if (pick) {
      const side = pick.dataset.cmpPick;
      sheet(U().cmpPick, `<div class="cmp-picker">${all.map(p => `<button class="cmp-p" data-cmp-set="${side}" data-id="${p.id}">
        <img src="${p.images[0]}" alt=""><span>${esc(p.name)}</span><b>${money(p.price)}</b></button>`).join('')}</div>`);
      const sc = document.querySelector('#sheet .sheet-body');
      if (sc) sc.addEventListener('click', ev2 => {
        const set = ev2.target.closest('[data-cmp-set]');
        if (!set) return;
        box.dataset[set.dataset.cmpSet] = set.dataset.id;
        closeSheet();
        paint();
      });
      return;
    }
    const add = e.target.closest('[data-cmp-add]');
    if (add) {
      const p = byId(add.dataset.cmpAdd);
      if (!p) return;
      cart.add({ productId: p.id, name: p.name, image: p.images[0], price: p.price, room: brand.rooms.find(r => r.id === p.room)?.title, qty: 1 });
      toast(`${brand.ui.added} — ${p.name}`);
    }
  });
  paint();
}
