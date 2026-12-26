import { brand } from './brand/index.v12261959.js';
import { esc, money } from './ui.v12261959.js';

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
