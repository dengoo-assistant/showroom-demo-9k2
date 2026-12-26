import { brand } from './brand/index.js';
import { esc } from './ui.js';

const P = () => brand.ui;
let prod = null, roomImg = null, roomW = 400, pos = { x: .5, y: .6 };
let drag = null;

function sheetHTML() {
  return `<div class="pv" data-pv hidden>
    <div class="pv-in" role="dialog" aria-modal="true" aria-label="${esc(P().preview)}">
      <div class="pv-head">
        <div><span class="eyebrow">${esc(P().previewKicker || 'معاينة بمقاس حقيقي')}</span><b>${esc(P().preview)}</b></div>
        <button class="pv-x" data-pv-x aria-label="قفل">×</button>
      </div>
      <div class="pv-stage">
        <canvas data-pv-canvas></canvas>
        <span class="pv-hint">${esc(P().previewHint)}</span>
      </div>
      <div class="pv-ctl">
        <label class="pv-file"><span>${esc(P().previewUpload)}</span><input type="file" accept="image/*" data-pv-file></label>
        <div class="pv-demo">${(brand.about.gallery || []).slice(0, 3).map((g, i) => `<button data-pv-demo="${i}" style="background-image:url('${g}')" aria-label="صورة ${i + 1}"></button>`).join('')}</div>
        <label class="pv-room"><span>${esc(P().previewRoom)}</span><input type="number" inputmode="numeric" min="150" max="900" step="10" value="${roomW}" data-pv-room></label>
      </div>
      <div class="pv-foot">
        <span class="pv-priv">${esc(P().previewPriv)}</span>
        <button class="btn btn-gold" data-pv-save>${esc(P().previewSave)}</button>
      </div>
    </div>
  </div>`;
}

function ensure() {
  let el = document.querySelector('[data-pv]');
  if (!el) { el = document.createElement('div'); el.innerHTML = sheetHTML(); el = el.firstElementChild; document.body.append(el); }
  return el;
}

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
    c.fillStyle = '#17140f'; c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(247,242,233,.10)'; c.lineWidth = 1;
    for (let x = 0; x < W; x += 34) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (let y = 0; y < H; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  }
  if (!prod) return;

  const k = W / roomW;                      // px per cm
  const pw = Math.min(prod.specs.width * k, W * .92);
  const pd = Math.min(prod.specs.depth * k, H * .92);
  const cx = pos.x * W, cy = pos.y * H;
  const x0 = cx - pw / 2, y0 = cy - pd / 2;

  // clearance zone
  const clear = (brand.measure?.clearance || 60) * k;
  c.save();
  c.setLineDash([5, 5]); c.strokeStyle = 'rgba(201,164,76,.85)'; c.lineWidth = 1.2;
  c.strokeRect(x0 - clear * .0, y0 - clear, pw, pd + clear * 2);
  c.restore();

  // the piece footprint
  c.fillStyle = 'rgba(201,164,76,.24)';
  c.strokeStyle = '#C9A44C'; c.lineWidth = 2;
  c.beginPath(); c.roundRect ? c.roundRect(x0, y0, pw, pd, 6) : c.rect(x0, y0, pw, pd);
  c.fill(); c.stroke();

  // label: product name + real dimensions, Arabic-Indic digits
  const arNum = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  const label = `${arNum(prod.specs.width)}×${arNum(prod.specs.depth)} ${P().cm}`;
  c.textAlign = 'center'; c.textBaseline = 'middle';
  c.font = '700 12px system-ui, sans-serif';
  const tw = Math.max(c.measureText(label).width, 40) + 18;
  const nameY = Math.max(13, y0 - 14);
  c.fillStyle = 'rgba(10,9,8,.72)';
  c.fillRect(cx - tw / 2, cy - 12, tw, 24);
  c.fillStyle = '#F3E7C8'; c.fillText(label, cx, cy);
  if (pd > 46) {
    c.font = '600 10.5px system-ui, sans-serif';
    const nm = prod.name.length > 22 ? prod.name.slice(0, 21) + '…' : prod.name;
    const nw = c.measureText(nm).width + 14;
    c.fillStyle = 'rgba(10,9,8,.55)';
    c.fillRect(cx - nw / 2, nameY - 9, nw, 18);
    c.fillStyle = 'rgba(243,231,200,.9)'; c.fillText(nm, cx, nameY);
  }
}

export function openPreview(p) {
  prod = p; pos = { x: .5, y: .6 };
  const el = ensure();
  bindPreview();          // listeners live on the sheet, which is created on first open
  el.hidden = false;
  document.body.classList.add('pv-open');
  if (!roomImg) setRoom(brand.about.gallery[0]);
  requestAnimationFrame(() => { draw(); });
}

function setRoom(src) {
  roomImg = new Image();
  roomImg.crossOrigin = 'anonymous';
  roomImg.onload = () => draw();
  roomImg.src = src;
}

export function bindPreview() {
  const el = document.querySelector('[data-pv]');
  if (!el || el.dataset.bound) return;
  el.dataset.bound = '1';

  el.addEventListener('click', e => {
    if (e.target.closest('[data-pv-x]') || e.target === el) { el.hidden = true; document.body.classList.remove('pv-open'); return; }
    const demo = e.target.closest('[data-pv-demo]');
    if (demo) { setRoom(brand.about.gallery[Number(demo.dataset.pvDemo)]); return; }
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
    const url = URL.createObjectURL(f.files[0]);
    setRoom(url);
  });

  const cv = el.querySelector('[data-pv-canvas]');
  cv.addEventListener('pointerdown', e => {
    const b = cv.getBoundingClientRect();
    drag = { dx: pos.x * b.width - (e.clientX - b.left), dy: pos.y * b.height - (e.clientY - b.top), w: b.width, h: b.height };
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener('pointermove', e => {
    if (!drag) return;
    const b = cv.getBoundingClientRect();
    pos.x = Math.min(1, Math.max(0, ((e.clientX - b.left) + drag.dx) / b.width));
    pos.y = Math.min(1, Math.max(0, ((e.clientY - b.top) + drag.dy) / b.height));
    draw();
  });
  const stop = () => { drag = null; };
  cv.addEventListener('pointerup', stop);
  cv.addEventListener('pointercancel', stop);
  window.addEventListener('resize', () => { const p = document.querySelector('[data-pv]'); if (p && !p.hidden) draw(); });
}
