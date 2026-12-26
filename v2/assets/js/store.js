import { brand } from './brand/index.v12262020.js';
import { money } from './ui.v12262020.js';

const KEY = `cart:${brand.id}:v2`;

let items = [];
try { items = JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch { items = []; }

const subs = new Set();
export const onChange = fn => { subs.add(fn); return () => subs.delete(fn); };
const emit = () => { localStorage.setItem(KEY, JSON.stringify(items)); subs.forEach(f => f(items)); };

export const getItems = () => items;
export const count = () => items.reduce((n, i) => n + i.qty, 0);
export const total = () => items.reduce((n, i) => n + (i.price ? i.price * i.qty : 0), 0);
export const hasPriced = () => items.some(i => !!i.price);

export function add(item) {
  const key = item.key || `${item.productId}:${item.finish || ''}`;
  const found = items.find(i => i.key === key);
  if (found) {
    found.qty += item.qty || 1;
    if (item.price != null) { found.price = item.price; found.priceNote = item.priceNote || ''; }
    if (item.size) found.size = item.size;
    if (item.room) found.room = item.room;
  }
  else items.push({ ...item, key, qty: item.qty || 1 });
  emit();
  return key;
}

export function setQty(key, qty) {
  const it = items.find(i => i.key === key);
  if (!it) return;
  it.qty = Math.max(1, Math.min(99, qty));
  emit();
}

export function remove(key) { items = items.filter(i => i.key !== key); emit(); }
export function clear() { items = []; emit(); }

export function orderText(order = {}) {
  const lines = items.map((i, n) => {
    const meta = [];
    if (i.finish) meta.push(`تشطيب: ${i.finish}`);
    if (i.size) meta.push(`مقاس: ${i.size}`);
    if (i.room) meta.push(`غرفة: ${i.room}`);
    const price = i.price ? money(i.price * i.qty) : '—';
    return `${n + 1}) ${i.name}${meta.length ? ` — ${meta.join(' · ')}` : ''} × ${i.qty} — ${price}`;
  });
  const head = [
    `طلب جديد — ${brand.name.ar}`,
    order.name ? `الاسم: ${order.name}` : '',
    order.phone ? `الموبايل: ${order.phone}` : '',
    order.city ? `المحافظة: ${order.city}` : '',
    order.address ? `العنوان: ${order.address}` : '',
    order.delivery ? `الاستلام: ${order.delivery}` : '',
    order.payment ? `الدفع: ${order.payment}` : ''
  ].filter(Boolean);
  const foot = [`الإجمالي: ${money(total())}`];
  if (items.some(i => i.priceNote)) foot.push('الإجمالي يشمل سعرًا تقديريًا للقطع على المقاس — يتأكد بعد القياس.');
  if (order.notes) foot.push(`ملاحظات: ${order.notes}`);
  return [...head, '', 'القطع:', ...lines, '', ...foot].join('\n');
}
