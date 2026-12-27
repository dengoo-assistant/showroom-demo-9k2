// ===== Direction A — shared module =====
// كل النصوص والأرقام والمنتجات بتيجي من ملف البراند. مفيش اسم براند مكتوب هنا.
import brand from '../js/brand/index.v12271249.js';

export { brand };

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const money = v => `${Number(v).toLocaleString('en-US')} ${brand.currency.label}`;
export const productBySlug = slug => brand.products.find(p => p.slug === slug);
export const roomOf = p => brand.rooms.find(r => r.id === p.room)?.title || '';
export const waLink = text => `https://wa.me/${brand.contact.whatsapp}?text=${encodeURIComponent(text)}`;

/* ---------- cart ---------- */
const KEY = 'dema-a-cart';
export const cart = {
  read() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } },
  write(items) { localStorage.setItem(KEY, JSON.stringify(items)); renderCart(); },
  add(item, qty = 1) {
    const items = cart.read();
    const hit = items.find(i => i.id === item.id);
    if (hit) hit.qty += qty; else items.push({ ...item, qty });
    cart.write(items);
  },
  setQty(id, qty) {
    let items = cart.read();
    items = qty <= 0 ? items.filter(i => i.id !== id) : items.map(i => i.id === id ? { ...i, qty } : i);
    cart.write(items);
  },
  remove(id) { cart.write(cart.read().filter(i => i.id !== id)); },
  clear() { cart.write([]); },
  count() { return cart.read().reduce((n, i) => n + i.qty, 0); },
  total() { return cart.read().reduce((n, i) => n + i.price * i.qty, 0); }
};

export function itemFromProduct(p, qty = 1) {
  return { id: p.id, slug: p.slug, name: p.name, price: p.price, img: p.images[0], qty };
}

/* ---------- cart UI ---------- */
const iconX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

function cartLine(i) {
  return `<div class="line" data-id="${i.id}">
    <img src="../${i.img}" alt="${i.name}" loading="lazy">
    <div class="t"><b>${i.name}</b><span>${money(i.price)}</span>
      <div class="mini"><button data-dec aria-label="أقل">−</button><span>${i.qty}</span><button data-inc aria-label="أكتر">+</button></div>
    </div>
    <div class="p">${money(i.price * i.qty)}</div>
    <button class="x" data-del aria-label="حذف">${iconX}</button>
  </div>`;
}

export function renderCart() {
  const items = cart.read();
  const n = items.reduce((a, i) => a + i.qty, 0);
  $$('.badge').forEach(b => { b.textContent = n; b.classList.toggle('on', n > 0); });
  const body = $('[data-cart-body]');
  if (!body) return;
  body.innerHTML = items.length ? items.map(cartLine).join('')
    : `<div class="empty">${brand.ui.cartEmpty}<br><span>${brand.ui.cartEmptyHint}</span></div>`;
  const foot = $('[data-cart-foot]');
  if (foot) foot.style.display = items.length ? '' : 'none';
  $$('[data-cart-total]').forEach(e => e.textContent = money(cart.total()));
  $$('[data-cart-count]').forEach(e => e.textContent = n);
  body.querySelectorAll('.line').forEach(row => {
    const id = row.dataset.id;
    row.querySelector('[data-inc]')?.addEventListener('click', () => cart.setQty(id, (cart.read().find(i => i.id === id)?.qty || 0) + 1));
    row.querySelector('[data-dec]')?.addEventListener('click', () => cart.setQty(id, (cart.read().find(i => i.id === id)?.qty || 0) - 1));
    row.querySelector('[data-del]')?.addEventListener('click', () => { cart.remove(id); toast(brand.ui.removed); });
  });
}

export function openCart() {
  $('[data-scrim]')?.classList.add('on');
  $('[data-drawer]')?.classList.add('on');
  document.documentElement.style.overflow = 'hidden';
}
export function closeCart() {
  $('[data-scrim]')?.classList.remove('on');
  $('[data-drawer]')?.classList.remove('on');
  document.documentElement.style.overflow = '';
}

let toastT;
export function toast(msg) {
  let t = $('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 1900);
}

/* ---------- shared chrome ---------- */
export function initChrome() {
  // نصوص البراند
  $$('[data-name]').forEach(e => e.textContent = brand.name.ar);
  $$('[data-en]').forEach(e => e.textContent = brand.name.en);
  $$('[data-tag]').forEach(e => e.textContent = brand.tagline.ar);
  $$('[data-desc]').forEach(e => e.textContent = brand.descriptor.ar);
  $$('[data-hours]').forEach(e => e.textContent = brand.contact.hours);
  $$('[data-addr]').forEach(e => e.textContent = brand.contact.address);
  $$('[data-disclaimer]').forEach(e => e.textContent = brand.ui.disclaimer);
  $$('[data-ig]').forEach(a => { a.href = brand.contact.instagram; a.textContent = brand.contact.instagramHandle; });
  $$('[data-map]').forEach(a => a.href = brand.contact.mapUrl);
  $$('[data-tel]').forEach(a => a.href = 'tel:' + brand.contact.phone);
  $$('[data-wa]').forEach(a => {
    if (!a.href || a.href === location.href) a.href = waLink(`${brand.name.ar} — ${brand.tagline.ar}`);
    a.target = '_blank'; a.rel = 'noopener';
  });

  // درج السلة
  $$('[data-cart-open]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openCart(); }));
  $$('[data-scrim],[data-cart-close]').forEach(b => b.addEventListener('click', closeCart));
  addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
  renderCart();
}

/* ---------- intro ---------- */
export function playIntro({ hold = 2500 } = {}) {
  const intro = $('#intro');
  const curtain = $('#curtain');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = sessionStorage.getItem('intro-seen');

  const reveal = () => { document.body.classList.add('ready'); };
  const handoff = (el, wait) => {
    reveal();
    el.classList.add('done');
    setTimeout(() => el.remove(), wait);
  };

  if (intro) {
    if (reduced || seen) { intro.remove(); reveal(); return; }
    setTimeout(() => { handoff(intro, 1100); sessionStorage.setItem('intro-seen', '1'); }, hold);
    return;
  }
  if (curtain) {
    if (reduced) { curtain.remove(); reveal(); return; }
    setTimeout(() => handoff(curtain, 700), 620);
  }
}
