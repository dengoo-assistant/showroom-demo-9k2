import { brand } from './brand/index.v12261854.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function money(v) {
  if (v === null || v === undefined || v === '') return '—';
  return `${Number(v).toLocaleString('ar-EG')} ${brand.currency.label}`;
}

export const arNum = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

/* Arabic counts the piece forms the way a person would say them: قطعة / قطعتين / قطع */
export function pieceCount(n, U = brand.ui) {
  const f = U.piecesForms || {};
  const word = n === 1 ? (f.one || U.pieces) : n === 2 ? (f.two || U.pieces) : n <= 10 ? (f.few || U.pieces) : (f.many || U.pieces);
  return `${arNum(n)} ${word || ''}`.trim();
}

export function waLink(text = '') {
  return `https://wa.me/${brand.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

/* a toast that carries one action, e.g. undo after a delete */
export function toastAction(msg, label, fn) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.append(t); }
  t.innerHTML = `<i></i><span>${esc(msg)}</span><button class="toast-act" type="button">${esc(label)}</button>`;
  t.classList.add('on');
  t.querySelector('.toast-act').onclick = () => { clearTimeout(toastTimer); t.classList.remove('on'); fn(); };
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 5200);
}

let toastTimer;
export function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.append(t); }
  t.innerHTML = `<i></i><span>${esc(msg)}</span>`;
  requestAnimationFrame(() => t.classList.add('on'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 2600);
}

export function sheet(title, html) {
  closeSheet();
  const scrim = document.createElement('div');
  scrim.className = 'scrim'; scrim.id = 'scrim';
  const s = document.createElement('div');
  s.className = 'sheet'; s.id = 'sheet';
  s.innerHTML = `<div class="sheet-grip"></div>
    <div class="sheet-head"><h3>${esc(title)}</h3>
      <button class="icon-btn" data-close aria-label="${esc(brand.ui.sheetClose)}">✕</button></div>
    <div class="sheet-body">${html}</div>`;
  document.body.append(scrim, s);
  document.body.classList.add('locked');
  requestAnimationFrame(() => { scrim.classList.add('on'); s.classList.add('on'); });
  const close = () => closeSheet();
  scrim.addEventListener('click', close);
  s.addEventListener('click', e => { if (e.target.closest('[data-close]')) close(); });
  return s;
}

export function closeSheet() {
  const s = $('#sheet'), sc = $('#scrim');
  if (s) { s.classList.remove('on'); setTimeout(() => s.remove(), 420); }
  if (sc) { sc.classList.remove('on'); setTimeout(() => sc.remove(), 420); }
  document.body.classList.remove('locked');
}

const S = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
export const icons = {
  cart: `<svg viewBox="0 0 24 24" ${S}><path d="M3 4h2.1l2.2 10.6a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L20.6 8H6.1"/><circle cx="9.5" cy="19.6" r="1.5"/><circle cx="17.6" cy="19.6" r="1.5"/></svg>`,
  search: `<svg viewBox="0 0 24 24" ${S}><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" ${S}><path d="M4 7h16M4 12h16M4 17h10"/></svg>`,
  home: `<svg viewBox="0 0 24 24" ${S}><path d="m4 11 8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z"/><path d="M9.5 21v-6h5v6"/></svg>`,
  rooms: `<svg viewBox="0 0 24 24" ${S}><path d="M4 12V9a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 9v3"/><path d="M3 12.5h18v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4Z"/><path d="M6.5 12.5v-2M17.5 12.5v-2"/></svg>`,
  ruler: `<svg viewBox="0 0 24 24" ${S}><path d="M8.2 15.8 15.8 8.2"/><path d="M10.6 8.2h5.2v5.2"/><path d="M13.4 15.8H8.2V10.6"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" ${S} stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" ${S} style="width:18px;height:18px"><path d="M14 6l-6 6 6 6"/></svg>`,
  check: `<svg viewBox="0 0 24 24" ${S} stroke-width="2"><path d="m5 13 4 4L19 7"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" ${S}><path d="M4 7h16"/><path d="M9.5 7V4.8h5V7"/><path d="M6.6 7l.8 12.2h9.2L17.4 7"/><path d="M10.3 10.8v5.4M13.7 10.8v5.4"/></svg>`
};
