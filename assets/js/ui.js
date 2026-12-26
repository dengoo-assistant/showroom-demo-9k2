import { brand } from './brand/index.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function money(v) {
  if (v === null || v === undefined || v === '') return brand.ui.priceOnRequest;
  return `${Number(v).toLocaleString('ar-EG')} ${brand.currency.label}`;
}

export function waLink(text = '') {
  return `https://wa.me/${brand.contact.whatsapp}?text=${encodeURIComponent(text)}`;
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

export const icons = {
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 7h12l-1.2 12.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m4 11 8-7 8 7v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z"/></svg>',
  rooms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M9 19v-5h6v5"/></svg>',
  ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m3 15 6-6 12 12H3z"/><path d="M8 12l2 2M11 9l2 2"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" style="width:18px;height:18px"><path d="M14 6l-6 6 6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 13 4 4L19 7"/></svg>'
};
