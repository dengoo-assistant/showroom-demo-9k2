import { brand } from './brand/index.v12271249.js';
import * as cart from './store.v12271249.js';
import { esc, money, toast, pieceCount, icons } from './ui.v12271249.js';

const P = () => brand.ui;
const T = () => brand.theme;
const arNum = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

const IC = {
  rot: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.6 6"/><path d="M20 4.5V11h-6"/></svg>',
  del: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V5h6v2"/><path d="M6.5 7l.8 12.2h9.4L17.5 7"/><path d="M10.5 11v5M13.5 11v5"/></svg>'
};

let roomImg = null, roomW = 400;
let items = [];        // { p, x, y, rot }
let sel = 0;
let drag = null;
let hits = [];
let warn = false;

/* ---------------- markup ---------------- */

function sheetHTML() {
  return `<div class="pv" data-pv hidden>
    <div class="pv-in" role="dialog" aria-modal="true" aria-label="${esc(P().preview)}">
      <div class="pv-head">
        <div><span class="eyebrow">${esc(P().previewKicker)}</span><b>${esc(P().preview)}</b></div>
        <button class="pv-x" data-pv-x aria-label="${esc(P().closeLabel)}">×</button>
      </div>
      <div class="pv-stage">
        <canvas data-pv-canvas></canvas>
        <span class="pv-hint" data-pv-hint>${esc(P().previewHint)}</span>
      </div>
      <div class="pv-rail">
        <span class="pv-rail-l">${esc(P().previewAdd)}</span>
        <div class="pv-rail-sc" data-pv-rail></div>
      </div>
      <ul class="pv-list" data-pv-list></ul>
      <div class="pv-ctl">
        <label class="pv-file"><span>${esc(P().previewUpload)}</span><input type="file" accept="image/*" data-pv-file></label>
        <div class="pv-demo">${(brand.about.gallery || []).slice(0, 3).map((g, i) => `<button data-pv-demo="${i}" style="background-image:url('${g}')" aria-label="صورة ${i + 1}"></button>`).join('')}</div>
        <label class="pv-room"><span>${esc(P().previewRoom)}</span><input type="number" inputmode="numeric" min="150" max="900" step="10" value="${roomW}" data-pv-room></label>
      </div>
      <div class="pv-foot">
        <div class="pv-sum"><span>${esc(P().previewSum)}</span><b data-pv-sum>—</b></div>
        <button class="btn btn-gold" data-pv-addcart>${esc(P().previewAddAll)}</button>
      </div>
      <div class="pv-fine">
        <span class="pv-priv">${esc(P().previewPriv)}</span>
        <button class="pv-link" data-pv-save>${esc(P().previewSave)}</button>
      </div>
    </div>
  </div>`;
}

function ensure() {
  let el = document.querySelector('[data-pv]');
  if (!el) { el = document.createElement('div'); el.innerHTML = sheetHTML(); el = el.firstElementChild; document.body.append(el); }
  return el;
}

function paintRail() {
  const box = document.querySelector('[data-pv-rail]');
  if (!box) return;
  box.innerHTML = brand.products.map(p => `
    <button class="pv-chip" data-pv-add="${esc(p.id)}">
      <i style="background-image:url('${p.images[0]}')"></i>
      <span>${esc(p.name)}</span>
    </button>`).join('');
}

function paintList() {
  const box = document.querySelector('[data-pv-list]');
  if (!box) return;
  box.innerHTML = items.map((it, i) => {
    const r = it.rot % 2 === 1;
    const w = r ? it.p.specs.depth : it.p.specs.width;
    const d = r ? it.p.specs.width : it.p.specs.depth;
    return `<li class="pv-row${i === sel ? ' on' : ''}" data-pv-row="${i}">
      <span class="pv-num">${arNum(i + 1)}</span>
      <span class="pv-rn">${esc(it.p.name)}<em>${arNum(w)}×${arNum(d)} ${esc(P().cm)} · ${money(it.p.price)}</em></span>
      <button class="pv-ib" data-pv-rot="${i}" aria-label="${esc(P().previewRotate)}">${IC.rot}</button>
      <button class="pv-ib" data-pv-del="${i}" aria-label="${esc(P().previewRemove)}" title="${esc(P().previewRemove)}">${icons.trash}</button>
    </li>`;
  }).join('');
  const sum = document.querySelector('[data-pv-sum]');
  if (sum) sum.textContent = items.length ? money(items.reduce((n, it) => n + (it.p.price || 0), 0)) : '—';
}

/* ---------------- drawing ---------------- */

function rects(W, H) {
  const k = W / roomW;                                   // px per cm
  return items.map((it, i) => {
    const r = it.rot % 2 === 1;
    const wcm = r ? it.p.specs.depth : it.p.specs.width;
    const dcm = r ? it.p.specs.width : it.p.specs.depth;
    const pw = Math.min(wcm * k, W * .95);
    const pd = Math.min(dcm * k, H * .95);
    const cx = it.x * W, cy = it.y * H;
    return { i, x0: cx - pw / 2, y0: cy - pd / 2, pw, pd, cx, cy, wcm, dcm };
  });
}

const clash = (a, b) => a.x0 < b.x0 + b.pw - 2 && b.x0 < a.x0 + a.pw - 2 && a.y0 < b.y0 + b.pd - 2 && b.y0 < a.y0 + a.pd - 2;

function draw() {
  const cv = document.querySelector('[data-pv-canvas]');
  if (!cv) return;
  const box = cv.parentElement.getBoundingClientRect();
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = Math.max(280, box.width), H = Math.max(240, box.height);
  cv.width = W * dpr; cv.height = H * dpr;
  cv.style.width = W + 'px'; cv.style.height = H + 'px';
  const c = cv.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, W, H);

  if (roomImg && roomImg.complete && roomImg.naturalWidth) {
    const s = Math.max(W / roomImg.naturalWidth, H / roomImg.naturalHeight);
    const iw = roomImg.naturalWidth * s, ih = roomImg.naturalHeight * s;
    c.drawImage(roomImg, (W - iw) / 2, (H - ih) / 2, iw, ih);
    c.fillStyle = 'rgba(10,9,8,.18)'; c.fillRect(0, 0, W, H);
  } else {
    c.fillStyle = T().ink2; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(247,242,233,.10)'; c.lineWidth = 1;
    for (let x = 0; x < W; x += 34) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (let y = 0; y < H; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  }

  hits = rects(W, H);
  warn = hits.some((a, k) => hits.some((b, j) => j > k && clash(a, b)));
  const hint = document.querySelector('[data-pv-hint]');
  if (hint) {
    hint.textContent = warn ? P().previewOverlap : P().previewHint;
    hint.classList.toggle('warn', warn);
  }
  if (!hits.length) return;

  const gold = T().gold, warnC = T().warn;

  hits.forEach(r => {
    const it = items[r.i];
    const k = W / roomW;
    const isSel = r.i === sel;
    const bad = hits.some((o, j) => j !== r.i && clash(r, o));

    if (isSel) {                                        // clearance in front of the piece
      const clear = (brand.measure?.clearance || 60) * k;
      c.save();
      c.setLineDash([5, 5]); c.strokeStyle = 'rgba(201,164,76,.8)'; c.lineWidth = 1.2;
      c.strokeRect(r.x0, r.y0 - clear, r.pw, r.pd + clear * 2);
      c.restore();
    }

    c.save();
    c.fillStyle = bad ? 'rgba(180,72,47,.22)' : 'rgba(201,164,76,.22)';
    c.strokeStyle = bad ? warnC : gold;
    c.lineWidth = isSel ? 2.4 : 1.5;
    c.beginPath();
    if (c.roundRect) c.roundRect(r.x0, r.y0, r.pw, r.pd, 6); else c.rect(r.x0, r.y0, r.pw, r.pd);
    c.fill(); c.stroke();

    if (isSel) {                                        // corner ticks, so the selected piece reads at a glance
      const t = 9;
      c.strokeStyle = T().onDark; c.lineWidth = 2;
      [[r.x0, r.y0, 1, 1], [r.x0 + r.pw, r.y0, -1, 1], [r.x0, r.y0 + r.pd, 1, -1], [r.x0 + r.pw, r.y0 + r.pd, -1, -1]]
        .forEach(([x, y, sx, sy]) => { c.beginPath(); c.moveTo(x + sx * t, y); c.lineTo(x, y); c.lineTo(x, y + sy * t); c.stroke(); });
    }

    // number badge, matches the list below
    const bx = r.x0 + 3, by = r.y0 + 3;
    c.fillStyle = isSel ? gold : 'rgba(10,9,8,.66)';
    c.beginPath(); c.arc(bx + 9, by + 9, 9, 0, Math.PI * 2); c.fill();
    c.fillStyle = isSel ? T().ink : T().onDark;
    c.font = '700 10.5px system-ui, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(arNum(r.i + 1), bx + 9, by + 9.5);

    // real dimensions on the selected piece
    if (isSel) {
      const label = `${arNum(r.wcm)}×${arNum(r.dcm)} ${P().cm}`;
      c.font = '700 12px system-ui, sans-serif';
      const tw = Math.max(c.measureText(label).width, 40) + 18;
      const ly = Math.min(H - 14, r.y0 + r.pd + 16);
      c.fillStyle = 'rgba(10,9,8,.74)';
      c.beginPath();
      if (c.roundRect) c.roundRect(r.cx - tw / 2, ly - 12, tw, 24, 6); else c.rect(r.cx - tw / 2, ly - 12, tw, 24);
      c.fill();
      c.fillStyle = '#F3E7C8';
      c.fillText(label, r.cx, ly);
    }
    c.restore();
    void it;
  });
}

/* ---------------- state ---------------- */

function setRoom(src) {
  roomImg = new Image();
  roomImg.crossOrigin = 'anonymous';
  roomImg.onload = () => draw();
  roomImg.src = src;
}

// place a new piece where it does not collide with the ones already in the room
function freeSpot(p) {
  const ASPECT = .75;                       // the stage is 4:3, so depth in cm follows from the room width
  const depthCm = roomW * ASPECT;
  const dims = it => {
    const r = it.rot % 2 === 1;
    return { w: r ? it.p.specs.depth : it.p.specs.width, d: r ? it.p.specs.width : it.p.specs.depth };
  };
  const box = it => { const { w, d } = dims(it); return { x0: it.x * roomW - w / 2, x1: it.x * roomW + w / 2, y0: it.y * depthCm - d / 2, y1: it.y * depthCm + d / 2 }; };
  const hitsAny = c => items.some(it => { const b = box(it); return c.x0 < b.x1 && b.x0 < c.x1 && c.y0 < b.y1 && b.y0 < c.y1; });
  const { w, d } = dims({ p, rot: 0 });
  for (const y of [.72, .58, .86, .44]) {
    for (const x of [.5, .34, .66, .24, .78]) {
      const c = { x0: x * roomW - w / 2, x1: x * roomW + w / 2, y0: y * depthCm - d / 2, y1: y * depthCm + d / 2 };
      if (!hitsAny(c)) return { x, y };
    }
  }
  const n = items.length;
  return { x: .5 + (n % 3) * .05 - .05, y: .62 + (n % 2) * .06 - .03 };
}

function addPiece(p) {
  const spot = freeSpot(p);
  items.push({ p, x: spot.x, y: spot.y, rot: 0 });
  sel = items.length - 1;
  paintList(); draw();
}

export function openPreview(p) {
  const el = ensure();
  bindPreview();
  items = p ? [{ p, x: .5, y: .62, rot: 0 }] : [];
  sel = 0;
  paintRail(); paintList();
  el.hidden = false;
  document.body.classList.add('pv-open');
  if (!roomImg) setRoom(brand.about.gallery[0]);
  requestAnimationFrame(() => { draw(); });
}

function close() {
  const el = document.querySelector('[data-pv]');
  if (el) el.hidden = true;
  document.body.classList.remove('pv-open');
}

export function bindPreview() {
  const el = document.querySelector('[data-pv]');
  if (!el || el.dataset.bound) return;
  el.dataset.bound = '1';

  el.addEventListener('click', e => {
    if (e.target.closest('[data-pv-x]') || e.target === el) { close(); return; }

    const demo = e.target.closest('[data-pv-demo]');
    if (demo) { setRoom(brand.about.gallery[Number(demo.dataset.pvDemo)]); return; }

    const addB = e.target.closest('[data-pv-add]');
    if (addB) {
      const p = brand.products.find(x => x.id === addB.dataset.pvAdd);
      if (p) addPiece(p);
      return;
    }

    const row = e.target.closest('[data-pv-row]');
    if (row) { sel = Number(row.dataset.pvRow); paintList(); draw(); return; }

    const rotB = e.target.closest('[data-pv-rot]');
    if (rotB) { const i = Number(rotB.dataset.pvRot); items[i].rot = (items[i].rot + 1) % 2; sel = i; paintList(); draw(); return; }

    const delB = e.target.closest('[data-pv-del]');
    if (delB) {
      items.splice(Number(delB.dataset.pvDel), 1);
      sel = Math.max(0, Math.min(items.length - 1, sel));
      paintList(); draw();
      return;
    }

    if (e.target.closest('[data-pv-addcart]')) {
      if (!items.length) return;
      items.forEach(it => cart.add({
        productId: it.p.id, name: it.p.name, image: it.p.images[0], price: it.p.price,
        finish: it.p.finishes?.[0], room: brand.rooms.find(r => r.id === it.p.room)?.title
      }));
      toast(`${P().added} — ${pieceCount(items.length)}`);
      close();
      return;
    }

    if (e.target.closest('[data-pv-save]')) {
      const cv = el.querySelector('[data-pv-canvas]');
      cv.toBlob(b => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(b);
        a.download = `${brand.name.en.replace(/\s+/g, '-').toLowerCase()}-room.png`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      }, 'image/png');
    }
  });

  el.addEventListener('input', e => {
    const r = e.target.closest('[data-pv-room]');
    if (r) { roomW = Math.max(150, Math.min(900, Number(r.value) || 400)); draw(); }
  });

  el.addEventListener('change', e => {
    const f = e.target.closest('[data-pv-file]');
    if (!f || !f.files || !f.files[0]) return;
    setRoom(URL.createObjectURL(f.files[0]));
  });

  const cv = el.querySelector('[data-pv-canvas]');

  const local = e => {
    const b = cv.getBoundingClientRect();
    return { x: e.clientX - b.left, y: e.clientY - b.top, w: b.width, h: b.height };
  };

  cv.addEventListener('pointerdown', e => {
    const p = local(e);
    let picked = -1;
    for (let i = hits.length - 1; i >= 0; i--) {
      const r = hits[i];
      if (p.x >= r.x0 - 8 && p.x <= r.x0 + r.pw + 8 && p.y >= r.y0 - 8 && p.y <= r.y0 + r.pd + 8) { picked = r.i; break; }
    }
    if (picked < 0) return;
    sel = picked;
    const it = items[picked];
    drag = { i: picked, dx: it.x * p.w - p.x, dy: it.y * p.h - p.y, w: p.w, h: p.h };
    cv.setPointerCapture(e.pointerId);
    paintList(); draw();
  });

  cv.addEventListener('pointermove', e => {
    if (!drag) return;
    const p = local(e);
    const it = items[drag.i];
    it.x = Math.min(1, Math.max(0, (p.x + drag.dx) / drag.w));
    it.y = Math.min(1, Math.max(0, (p.y + drag.dy) / drag.h));
    draw();
  });

  const stop = () => { drag = null; };
  cv.addEventListener('pointerup', stop);
  cv.addEventListener('pointercancel', stop);
  window.addEventListener('resize', () => { const p = document.querySelector('[data-pv]'); if (p && !p.hidden) draw(); });
}
