import { brand } from './brand/index.v12262012.js';
import * as cart from './store.v12262012.js';
import { esc, money, toast, pieceCount } from './ui.v12262012.js';

const U = () => brand.ui;
const arNum = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const REDUCED = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let bound = false;

function pieces() {
  const cfg = brand.buildRoom || {};
  const room = brand.rooms.find(r => r.id === cfg.room) || brand.rooms[0];
  const list = brand.products.filter(p => p.room === room.id && p.price).slice(0, 4);
  return { room, list, spots: cfg.spots || [] };
}

export function buildRoomHTML() {
  const cfg = brand.buildRoom;
  if (!cfg) return '';
  const { room, list, spots } = pieces();
  if (list.length < 2) return '';
  const total = list.reduce((n, p) => n + p.price, 0);
  return `<section class="br" data-br style="--n:${list.length}">
    <div class="br-stick">
      <div class="br-photo" style="background-image:url('${room.image}')">
        <span class="br-light" aria-hidden="true"></span>
        ${list.map((p, i) => `<i class="br-spot" data-spot="${i}" style="--x:${(spots[i] || { x: 50, y: 50 }).x}%;--y:${(spots[i] || { x: 50, y: 50 }).y}%"></i>`).join('')}
        <div class="br-cap">
          <span class="eyebrow">${esc(U().buildKicker)}</span>
          <b data-br-name>${esc(U().buildTitle)}</b>
          <span class="dim" data-br-hint>${esc(U().buildHint)}</span>
        </div>
      </div>
      <div class="br-side">
        <ol class="br-list">
          ${list.map((p, i) => `<li data-br-item="${i}">
            <span class="br-n">${arNum(i + 1)}</span>
            <img src="${p.images[0]}" alt="" loading="lazy">
            <span class="br-nm">${esc(p.name)}<em>${arNum(p.specs.width)}×${arNum(p.specs.depth)} ${esc(U().cm)}</em></span>
            <b>${money(p.price)}</b>
          </li>`).join('')}
        </ol>
        <div class="br-foot">
          <div class="br-sum"><span>${esc(U().buildTotal)}</span><b data-br-total>${money(0)}</b>
            <em>${esc(U().buildSave)}</em></div>
          <button class="btn btn-gold" data-br-add data-room="${room.id}">${esc(U().buildCta)}</button>
        </div>
      </div>
    </div>
  </section>`;
}

export function bindBuildRoom(root = document) {
  const sec = root.querySelector('[data-br]');
  if (!sec) return;
  const { list } = pieces();
  const items = [...sec.querySelectorAll('[data-br-item]')];
  const spots = [...sec.querySelectorAll('[data-br-spot]')];
  const totalEl = sec.querySelector('[data-br-total]');
  const nameEl = sec.querySelector('[data-br-name]');
  const hintEl = sec.querySelector('[data-br-hint]');
  let shown = -1;

  const paint = (k) => {                       // k = how many pieces are in the room
    if (k === shown) return;
    shown = k;
    items.forEach((el, i) => el.classList.toggle('on', i < k));
    spots.forEach((el, i) => el.classList.toggle('on', i < k));
    const sum = list.slice(0, k).reduce((n, p) => n + p.price, 0);
    if (totalEl) totalEl.textContent = money(sum);
    if (nameEl) nameEl.textContent = k ? list[k - 1].name : U().buildTitle;
    if (hintEl) hintEl.textContent = k >= list.length ? U().buildSave : U().buildHint;
  };

  if (REDUCED()) { paint(list.length); sec.classList.add('br-static'); }
  else {
    paint(0);
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const span = Math.max(1, r.height - innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span));
      const k = Math.min(list.length, Math.round(p * list.length + .35));
      paint(k);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    tick();
  }

  const add = sec.querySelector('[data-br-add]');
  if (add && !add.dataset.bound) {
    add.dataset.bound = '1';
    add.addEventListener('click', () => {
      const net = p => Math.round(p.price * .93);
      list.forEach(p => cart.add({
        productId: p.id, name: p.name, image: p.images[0], price: net(p),
        priceNote: U().buildSave, room: brand.rooms.find(r => r.id === p.room)?.title, qty: 1
      }));
      toast(`${U().buildAdded} — ${pieceCount(list.length)}`);
    });
  }
  bound = true;
}
