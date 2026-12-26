import { brand } from './brand/index.v12262014.js';
import {   $, $$, esc, icons, toast, sheet, closeSheet, money, waLink, pieceCount, toastAction } from './ui.v12262014.js';
import * as cart from './store.v12262014.js';
import { bindMeasure } from './measure.v12262014.js';
import { bindPreview, openPreview } from './preview.v12262014.js';
import { bindBuildRoom } from './buildroom.v12262014.js';
import { bindInstallment, bindSizeSlider, bindCompare } from './v2bits.v12262014.js';
import { viewHome, viewRooms, viewRoom, viewProduct, viewCart, viewCheckout, viewAbout, viewMeasure, viewVisit } from './views.v12262014.js';

/* ---------- theme ---------- */
function applyTheme() {
  const t = brand.theme;
  const r = document.documentElement.style;
  Object.entries(t).forEach(([k, v]) => {
    if (k === 'fontsHref' || k === 'fontDisplay' || k === 'fontBody' || k === 'fontLatin') return;
    r.setProperty(`--${k}`, v);
  });
  r.setProperty('--ghost', `"${brand.shortName.en}"`);
  r.setProperty('--font-d', t.fontDisplay);
  r.setProperty('--font-b', t.fontBody);
  r.setProperty('--font-l', t.fontLatin);
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = t.fontsHref; document.head.append(l);
  document.title = `${brand.name.ar} — ${brand.tagline.ar}`;
  document.documentElement.lang = 'ar';
  document.documentElement.dir = 'rtl';
}

/* ---------- chrome ---------- */
function chrome() {
  const U = brand.ui;
  return `<div class="notice">${esc(U.disclaimer)}</div>
  <a class="skip" href="#view">تخطَّ إلى المحتوى</a>
  <header class="site-head" id="head">
    <div class="head-in shell">
      <a class="brand-lock" href="#/" aria-label="${esc(brand.name.ar)}">
        <img data-logo src="${brand.logo.mark}" alt="${esc(brand.name.ar)}">
        <span class="brand-name"><b>${esc(brand.name.ar)}</b><span>${esc(brand.name.en)}</span></span>
        ${U.betaTag ? `<span class="beta-tag">${esc(U.betaTag)}</span>` : ''}
      </a>
      <nav class="nav-desk">
        <a href="#/" data-nav="home">${esc(U.nav.home)}</a>
        <a href="#/rooms" data-nav="rooms">${esc(U.nav.rooms)}</a>
        <a href="#/measure" data-nav="measure">${esc(U.nav.measure)}</a>
        <a href="#/visit" data-nav="visit">${esc(U.nav.visit)}</a>
        <a href="#/about" data-nav="about">${esc(U.nav.about)}</a>
      </nav>
      <div class="head-actions">
        <a class="icon-btn" href="#/cart" aria-label="${esc(U.nav.cart)}">${icons.cart}<span class="cart-count" id="cart-count" hidden>0</span></a>
        <button class="icon-btn burger" data-menu aria-label="menu">${icons.menu}</button>
      </div>
    </div>
  </header>
  <main id="view"></main>
  <footer class="site-foot">
    <div class="shell">
      <div class="foot-grid">
        <div>
          <div class="brand-lock" style="margin-bottom:.8rem">
            <img data-logo src="${brand.logo.mark}" alt="">
            <span class="brand-name"><b>${esc(brand.name.ar)}</b><span>${esc(brand.name.en)}</span></span>
          </div>
          <p style="font-size:.85rem;opacity:.6;max-width:34ch">${esc(brand.tagline.ar)} — ${esc(brand.contact.address)}</p>
        </div>
        ${brand.footer.columns.map(c => `<div><h4>${esc(c.t)}</h4>
          ${c.l.map(l => {
            const href = l.h === 'wa' ? waLink(`مرحبًا ${brand.name.ar}`) : l.h === 'tel' ? `tel:${brand.contact.phone}` : l.h === 'map' ? brand.contact.mapUrl : l.h;
            const ext = /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '';
            return `<a href="${href}"${ext}>${esc(l.t)}</a>`;
          }).join('')}
        </div>`).join('')}
      </div>
      <div class="foot-note">
        <span>© ${new Date().getFullYear()} ${esc(brand.name.ar)} — ${esc(brand.descriptor.ar)}</span>
        <span>${esc(brand.ui.disclaimer)}</span>
      </div>
    </div>
  </footer>
  <nav class="bottom-nav"><div class="in">
    <a href="#/" data-nav="home">${icons.home}<span>${esc(U.nav.home)}</span></a>
    <a href="#/rooms" data-nav="rooms">${icons.rooms}<span>${esc(U.nav.rooms)}</span></a>
    <a href="#/measure" data-nav="measure">${icons.ruler}<span>${esc(U.nav.measure)}</span></a>
    <a href="#/cart" data-nav="cart">${icons.cart}<span>${esc(U.nav.cart)}</span></a>
  </div></nav>`;
}

/* ---------- cart badge ---------- */
function paintCart() {
  const n = cart.count();
  const b = $('#cart-count');
  if (b) {
    b.textContent = n; b.hidden = !n;
    if (n) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); }
  }
}

/* ---------- hero rotation ---------- */
let heroTimer;
function bindHero() {
  clearInterval(heroTimer);
  const hero = $('[data-hero]');
  if (!hero) return;
  if (new URLSearchParams(location.search).has('still')) return;
  const frames = $$('[data-frame]', hero);
  const items = $$('[data-rail-item]', hero);
  let i = 0;
  const tEl = $('[data-stage-title]'), sEl = $('[data-stage-sub]');
  const go = (id) => {
    const idx = Math.max(0, frames.findIndex(f => f.dataset.frame === id));
    i = idx;
    frames.forEach((f, k) => f.classList.toggle('on', k === idx));
    items.forEach((a, k) => a.classList.toggle('on', k === idx));
    const r = brand.rooms[idx];
    if (r && tEl) { tEl.textContent = r.title; sEl.textContent = r.sub; }
  };
  items.forEach(a => a.addEventListener('mouseenter', () => go(a.dataset.railItem)));
  heroTimer = setInterval(() => {
    if (document.hidden) return;
    go(frames[(i + 1) % frames.length].dataset.frame);
  }, 5200);
}

/* ---------- motion ---------- */
function motion() {
  // wrap section headings for the mask reveal
  $$('.reveal h1, .reveal h2').forEach(h => {
    if (h.dataset.masked) return;
    h.dataset.masked = '1';
    h.innerHTML = `<span class="mask-h"><span>${h.innerHTML}</span></span>`;
  });
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, k) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('in'), k * 70);
        io.unobserve(e.target);
      }
    });
  }, { threshold: .14, rootMargin: '0px 0px -8% 0px' });
  els.forEach(e => io.observe(e));

  if (window.gsap && window.ScrollTrigger) {
    const gsap = window.gsap;
    gsap.registerPlugin(window.ScrollTrigger);
    $$('.room-card img').forEach(img => {
      gsap.fromTo(img, { yPercent: -4 }, {
        yPercent: 4, ease: 'none',
        scrollTrigger: { trigger: img.closest('.room-card'), start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }
}

/* ---------- header state ---------- */
function bindHead() {
  const head = $('#head');
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    head.classList.toggle('solid', y > 40);
    if (window.innerWidth <= 860) head.classList.toggle('hide', y > 240 && y > lastY + 6);
    else head.classList.remove('hide');
    lastY = y;
    const hero = $('[data-hero]');
    const overHero = hero && y < hero.offsetHeight - 120;
    head.classList.toggle('on-dark', !!overHero);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- product interactions ---------- */
let qty = 1, finish = null;
const AR_DAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const arNum = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);

function builderCalc(box) {
  const items = brand.products.filter(p => p.room === box.dataset.room);
  const picked = items.filter(p => p.price && box.querySelector(`[data-bpick="${p.id}"]`)?.checked);
  const total = picked.reduce((a, p) => a + p.price, 0);
  const save = picked.length >= 3 ? Math.round((total * 0.07) / 500) * 500 : 0;
  const bt = box.querySelector('[data-btotal]'); if (bt) bt.textContent = money(total - save);
  const was = box.querySelector('[data-bwas]');
  if (was) { was.textContent = save ? money(total) : ''; was.style.display = save ? '' : 'none'; }
  const bs = box.querySelector('[data-bsave]');
  if (bs) bs.textContent = save ? `${brand.builder.save} ${money(save)}` : '';
  const btn = box.querySelector('[data-badd]'); if (btn) btn.disabled = !picked.length;
  const cnt = box.querySelector('[data-bcount]'); if (cnt) cnt.textContent = arNum(picked.length);
  return { picked, save };
}

function paintDeliv(box) {
  const sel = box.querySelector('[data-gov]');
  if (!sel || !sel.selectedOptions[0]) return;
  const opt = sel.selectedOptions[0];
  const days = Number(box.dataset.prod || 21) + Number(opt.dataset.days || 3);
  const fee = Number(opt.dataset.fee || 0);
  const d = new Date(); d.setDate(d.getDate() + days);
  const out = box.querySelector('[data-dout]');
  if (out) out.innerHTML = `<span class="d-date">تكون جاهزة عندك حوالي <b>${AR_DAYS[d.getDay()]} ${arNum(d.getDate())} ${AR_MONTHS[d.getMonth()]}</b></span>
    <span class="d-fee">${fee ? `الشحن والتركيب ${money(fee)}` : 'الشحن والتركيب مجاني'}</span>`;
}

function bindBuilder() {
  $$('[data-builder]').forEach(box => builderCalc(box));
  $$('[data-deliv]').forEach(box => paintDeliv(box));
}

function bindVisit() {
  const form = document.querySelector('[data-visit]');
  if (!form) return;
  let day = form.querySelector('[data-day].on')?.dataset.day || '';
  let slot = form.querySelector('[data-slot].on')?.dataset.slot || '';
  form.addEventListener('click', e => {
    const d = e.target.closest('[data-day]');
    if (d) {
      form.querySelectorAll('[data-day]').forEach(x => x.classList.remove('on'));
      d.classList.add('on'); day = d.dataset.day;
    }
    const sl = e.target.closest('[data-slot]');
    if (sl) {
      form.querySelectorAll('[data-slot]').forEach(x => x.classList.remove('on'));
      sl.classList.add('on'); slot = sl.dataset.slot;
    }
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const out = form.querySelector('[data-visit-out]');
    const name = form.name.value.trim();
    const phone = form.name ? form.phone.value.replace(/\s/g, '') : '';
    const okPhone = /^01[0-9]{9}$/.test(phone);
    if (name.length < 3 || !okPhone) {
      out.className = 'vf-out bad';
      out.textContent = name.length < 3 ? 'اكتب اسمك الأول على الأقل.' : 'رقم الموبايل لازم يكون ١١ رقم ويبدأ بـ 01.';
      return;
    }
    const code = 'V-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    const dLabel = form.querySelector(`[data-day="${day}"]`);
    const nice = dLabel ? `${dLabel.querySelector('b').textContent} ${dLabel.querySelector('span').textContent}` : day;
    const note = form.note.value.trim();
    const txt = `مرحبًا ${brand.name.ar}،\nعايز أحجز زيارة للمعرض.\nرقم الحجز: ${code}\nالاسم: ${name}\nالموبايل: ${phone}\nاليوم: ${nice}\nالميعاد: ${slot}` + (note ? `\nملاحظة: ${note}` : '');
    out.className = 'vf-out ok';
    out.innerHTML = `<b>${esc(brand.ui.visitDone)} — ${code}</b>
      <span>${esc(nice)} · ${esc(slot)}</span>
      <a class="btn btn-dark" href="${waLink(txt)}" target="_blank" rel="noopener">ابعت الحجز على واتساب</a>`;
    out.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

/* ---------- footprint plan inside the fit box ---------- */
function fitPlanSVG(rw, rd, w, d, need) {
  const W = 340, H = 210, pad = 26;
  const s = Math.min((W - pad * 2) / rw, (H - pad * 2) / rd);
  const RW = rw * s, RD = rd * s;
  const x0 = (W - RW) / 2, y0 = (H - RD) / 2;
  const fits = w <= rw && d <= rd;
  const PW = Math.min(w, rw) * s, PD = Math.min(d, rd) * s;
  const px = x0 + (RW - PW) / 2, py = y0 + RD - PD;
  const gap = Math.max(0, rd - d);
  const gapPx = Math.min(gap, rd) * s;
  const good = fits && gap >= need;
  const col = !fits ? '#E6007E' : good ? '#4FA97C' : '#C9A44C';
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="مخطط بمقياس رسم">
    <rect x="${x0}" y="${y0}" width="${RW}" height="${RD}" fill="rgba(12,11,10,.04)" stroke="rgba(12,11,10,.28)" stroke-width="1.4" rx="3"/>
    <rect x="${px}" y="${py}" width="${PW}" height="${PD}" fill="${col}22" stroke="${col}" stroke-width="1.8" rx="3"/>
    ${fits ? `<rect x="${px}" y="${py - gapPx}" width="${PW}" height="${gapPx}" fill="rgba(201,164,76,.12)" stroke="#C9A44C" stroke-dasharray="4 4" stroke-width="1"/>` : ''}
    <text x="${px + PW / 2}" y="${py + PD / 2 + 4}" text-anchor="middle" fill="${col}" style="font-size:10px;font-weight:700">${w}×${d}</text>
    <text x="${x0 + RW / 2}" y="${y0 + RD + 17}" text-anchor="middle" style="font-size:9.5px;fill:rgba(12,11,10,.55)">عرض الأوضة ${rw} سم</text>
    <text x="${x0 - 8}" y="${y0 + RD / 2}" text-anchor="middle" transform="rotate(-90 ${x0 - 8} ${y0 + RD / 2})" style="font-size:9.5px;fill:rgba(12,11,10,.55)">${rd}</text>
  </svg>`;
}

function bindPrep() {
  const box = document.querySelector('[data-prep]');
  if (!box) return;
  const key = `prep:${brand.id}`;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch { saved = {}; }
  box.querySelectorAll('[data-prep-i]').forEach(cb => {
    cb.checked = !!saved[cb.dataset.prepI];
    cb.closest('label').classList.toggle('done', cb.checked);
  });
  box.addEventListener('change', e => {
    const cb = e.target.closest('[data-prep-i]');
    if (!cb) return;
    saved[cb.dataset.prepI] = cb.checked;
    cb.closest('label').classList.toggle('done', cb.checked);
    localStorage.setItem(key, JSON.stringify(saved));
  });
}

function bindProduct() {
  qty = 1; finish = null;
  const info = $('.pdp-info');
  if (!info) return;
  const p = brand.products.find(x => x.slug === location.hash.split('/p/')[1]);
  if (!p) return;
  finish = p.finishes[0];
  $$('[data-thumb]').forEach(b => b.addEventListener('click', () => {
    $$('[data-thumb]').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    $('[data-main]').src = b.dataset.thumb;
  }));
  $$('[data-swatch]').forEach(b => b.addEventListener('click', () => {
    $$('[data-swatch]').forEach(x => x.classList.remove('on'));
    b.classList.add('on'); finish = b.dataset.finish;
  }));
  $$('[data-q]').forEach(b => b.addEventListener('click', () => {
    qty = Math.max(1, Math.min(99, qty + Number(b.dataset.q)));
    $('[data-qty]').textContent = qty;
  }));
  const pvBtn = $('[data-preview]');
  if (pvBtn) pvBtn.addEventListener('click', () => openPreview(p));

  const fit = $('[data-fit]');
  if (fit) {
    const out = fit.querySelector('[data-fitout]');
    const w = Number(fit.dataset.w), d = Number(fit.dataset.d), need = brand.measure.clearance;
    const calc = () => {
      const rw = Number(fit.querySelector('[data-fw]').value) || 0;
      const rd = Number(fit.querySelector('[data-fd]').value) || 0;
      const planEl = fit.querySelector('[data-fitplan]');
      if (!rw || !rd) { out.className = 'fit-out'; out.textContent = 'لسه مفيش مقاس — اكتب العرض والعمق.'; if (planEl) { planEl.hidden = true; planEl.innerHTML = ''; } return; }
      const gap = Math.min(rw - w, rd - d);
      if (rw < w || rd < d) {
        out.className = 'fit-out bad';
        out.innerHTML = `مش هتناسب — القطعة ${w}×${d} سم، والأوضة ${rw}×${rd}. محتاجة ${w - rw > 0 ? w - rw : 0} سم عرض زيادة على الأقل.`;
      } else if (gap >= need) {
        out.className = 'fit-out ok';
        out.innerHTML = `مناسبة — هيفضل ${gap} سم مساحة حركة (المريح ${need} سم وأكثر).`;
      } else {
        out.className = 'fit-out warn';
        out.innerHTML = `بتدخل بالعافية — مساحة الحركة ${gap} سم بس. الأفضل مقاس أصغر أو أوضة أوسع.`;
      }
      out.insertAdjacentHTML('beforeend', ' <a href="#/measure">جرّبها في حاسبة المقاس ←</a>');
      const plan = fit.querySelector('[data-fitplan]');
      if (plan) { plan.hidden = false; plan.innerHTML = fitPlanSVG(rw, rd, w, d, need); }
    };
    fit.querySelectorAll('input').forEach(i => i.addEventListener('input', calc));
  }

  const addBtn = $('[data-add]');
  if (addBtn) addBtn.addEventListener('click', () => {
    cart.add({ productId: p.id, name: p.name, image: p.images[0], price: p.price, finish, room: brand.rooms.find(r => r.id === p.room)?.title, qty });
    flyToCart(addBtn);
    addBtn.textContent = brand.ui.added; addBtn.classList.add('btn-gold'); addBtn.classList.remove('btn-dark');
    toast(`${brand.ui.added} — ${p.name}`);
    setTimeout(() => { addBtn.textContent = brand.ui.addToCart; addBtn.classList.remove('btn-gold'); addBtn.classList.add('btn-dark'); }, 1800);
    qty = 1;
  });
}

/* ---------- checkout ---------- */
function bindCheckout() {
  const form = $('#order-form');
  if (!form) return;
  const pick = (sel) => $$(`${sel} .pay-opt`).forEach(o => o.addEventListener('click', () => {
    $$(`${sel} .pay-opt`).forEach(x => x.classList.remove('on'));
    o.classList.add('on');
  }));
  pick('[data-delivery]'); pick('[data-payment]');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(form);
    const val = (k) => (fd.get(k) || '').toString().trim();
    let bad = false;
    const check = (name, ok) => {
      const f = form.querySelector(`[name="${name}"]`)?.closest('.field-line');
      if (f) f.classList.toggle('invalid', !ok);
      if (!ok) bad = true;
    };
    check('name', val('name').length > 2);
    check('phone', /^01[0-9]{9}$/.test(val('phone').replace(/\s/g, '')));
    check('city', val('city').length > 1);
    check('address', val('address').length > 3);
    if (bad) { toast('راجع البيانات الناقصة'); return; }
    const order = {
      name: val('name'), phone: val('phone'), city: val('city'), address: val('address'),
      notes: val('notes'),
      delivery: $('[data-delivery] .pay-opt.on')?.dataset.v,
      payment: $('[data-payment] .pay-opt.on')?.dataset.v
    };
    const num = 'DM-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    const text = cart.orderText(order) + `\nرقم الطلب: ${num}`;
    sheet(brand.ui.orderSent, `<div class="stack" style="gap:1rem">
      <p>${esc(brand.ui.orderNote)}</p>
      <div class="pill">${esc(num)}</div>
      <a class="btn btn-dark btn-block" target="_blank" rel="noopener" href="${waLink(text)}">${esc(brand.ui.whatsappOrder)}</a>
      <a class="btn btn-ghost btn-block" href="#/" data-close>${esc(brand.ui.continueShopping)}</a>
    </div>`);
    cart.clear();
  });
}

/* ---------- router ---------- */
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [seg, arg] = h.split('/');
  let html = '';
  let nav = 'home';
  switch (seg) {
    case '': html = viewHome(); nav = 'home'; break;
    case 'rooms': html = viewRooms(); nav = 'rooms'; break;
    case 'room': html = viewRoom(arg); nav = 'rooms'; break;
    case 'p': html = viewProduct(arg); nav = 'rooms'; break;
    case 'measure': html = viewMeasure(); nav = 'measure'; break;
    case 'cart': html = viewCart(); nav = 'cart'; break;
    case 'checkout': html = viewCheckout(); nav = 'cart'; break;
    case 'visit': html = viewVisit(); nav = 'visit'; break;
    case 'about': html = viewAbout(); nav = 'about'; break;
    default: html = viewHome();
  }
  const view = $('#view');
  view.innerHTML = html;
  view.classList.remove('view-in'); void view.offsetWidth; view.classList.add('view-in');
  $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === nav && (a.closest('.nav-desk') || a.closest('.bottom-nav'))));
  window.scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
  bindMeasure(document);
  bindBuildRoom(document);
  bindInstallment(document); bindSizeSlider(document); bindCompare(document);
  bindProduct();
  bindBuilder();
  bindVisit();
  if (window.__chromeMetrics) requestAnimationFrame(window.__chromeMetrics);
  bindCheckout();
  bindPrep();
  bindPreview();
  bindHero();
  motion();
  bindHead();
  paintCart();
}

/* ---------- global events ---------- */
document.addEventListener('click', e => {
  const quick = e.target.closest('[data-quick]');
  if (quick) {
    e.preventDefault();
    const p = brand.products.find(x => x.id === quick.dataset.quick);
    if (p) {
      cart.add({ productId: p.id, name: p.name, image: p.images[0], price: p.price, finish: p.finishes[0], room: brand.rooms.find(r => r.id === p.room)?.title });
      flyToCart(quick);
      toast(`${brand.ui.added} — ${p.name}`);
    }
  }
  const lq = e.target.closest('[data-line-q]');
  if (lq) {
    const it = cart.getItems().find(i => i.key === lq.dataset.lineQ);
    cart.setQty(lq.dataset.lineQ, (it?.qty || 1) + Number(lq.dataset.d));
    route();
  }
  const ld = e.target.closest('[data-line-del]');
  if (ld) {
    const key = ld.dataset.lineDel;
    const gone = cart.getItems().find(i => i.key === key);
    cart.remove(key); route();
    if (gone) toastAction(`${brand.ui.removed} — ${gone.name}`, brand.ui.undo, () => { cart.add({ ...gone, qty: gone.qty }); route(); });
  }
  const badd = e.target.closest('[data-badd]');
  if (badd) {
    const box = badd.closest('[data-builder]');
    const { picked, save } = builderCalc(box);
    picked.forEach(p => {
      const net = save ? Math.round((p.price * 0.93) / 500) * 500 : p.price;
      cart.add({ productId: p.id, name: p.name, image: p.images[0], price: net,
        priceNote: save ? 'سعر الأوضة كاملة (توفير ٧٪)' : undefined,
        room: brand.rooms.find(r => r.id === p.room)?.title, qty: 1 });
    });
    if (picked.length) {
      toast(`${brand.ui.added} — ${pieceCount(picked.length)}`);
      flyToCart(badd);
      paintCart();
    }
  }
  if (e.target.closest('[data-menu]')) {
    sheet(brand.ui.nav.home, `<div class="stack" style="gap:.2rem">
      ${['home:الرئيسية:/#/', 'rooms:' + brand.ui.nav.rooms + ':/#/rooms', 'measure:' + brand.ui.nav.measure + ':/#/measure', 'visit:' + brand.ui.nav.visit + ':/#/visit', 'about:' + brand.ui.nav.about + ':/#/about'].map(s => {
        const [, label, href] = s.split(':');
        return `<a href="${href}" data-close style="padding:.9rem 0;border-bottom:1px solid var(--line);font-family:var(--font-d)">${esc(label)}</a>`;
      }).join('')}
      <a href="#/cart" data-close style="padding:.9rem 0;font-family:var(--font-d)">${esc(brand.ui.nav.cart)}</a>
    </div>`);
  }
  if (e.target.closest('[data-close]')) closeSheet();
});
document.addEventListener('change', e => {
  const pick = e.target.closest('[data-bpick]');
  if (pick) builderCalc(pick.closest('[data-builder]'));
  const gov = e.target.closest('[data-gov]');
  if (gov) paintDeliv(gov.closest('[data-deliv]'));
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });
cart.onChange(paintCart);
window.addEventListener('hashchange', route);

/* ---------- inline logo (so currentColor works) ---------- */
async function inlineLogos() {
  const els = $$('img[data-logo]');
  if (!els.length) return;
  try {
    const txt = await (await fetch(brand.logo.mark)).text();
    els.forEach(el => {
      const wrap = document.createElement('span');
      wrap.className = 'logo-svg';
      const r = el.getBoundingClientRect();
      if (r.width) { wrap.style.width = r.width + 'px'; wrap.style.height = r.height + 'px'; }
      wrap.innerHTML = txt.replace('<svg', '<svg style="width:100%;height:100%"');
      el.replaceWith(wrap);
    });
  } catch (e) { /* keep img fallback */ }
}

/* ---------- still mode (screenshots) ---------- */
if (new URLSearchParams(location.search).has('still')) document.documentElement.classList.add('still');

/* ---------- intro / loading screen ---------- */
function introHTML(kind) {
  const words = brand.name.ar.split(' ').filter(Boolean);
  const nameAt = (base, step) => `<div class="intro-name">${words.map((w, i) => `<span style="animation-delay:${(base + i * step).toFixed(2)}s">${esc(w)}</span>`).join(' ')}</div>`;
  const name = nameAt(0.42, 0.08);
  const sub = `<div class="intro-sub">${esc(brand.name.en)}</div>`;
  const logo = `<img data-logo src="${brand.logo.mark}" alt="">`;

  if (kind === 'a') {
    const rows = Array.from({ length: 6 }, (_, i) => {
      const dir = i < 3 ? 'up' : 'dn';
      const from = i % 2 ? '-118%' : '118%';
      const open = dir === 'up' ? '-104%' : '104%';
      return `<div class="plank ${dir}" style="--from:${from};--open:${open};--id:${(i * 0.06).toFixed(3)}s;--od:${(0.72 + Math.abs(i - 2.5) * 0.04).toFixed(3)}s"><i></i></div>`;
    }).join('');
    return `<div class="intro-in in-plank">
      <div class="planks" aria-hidden="true">${rows}</div>
      <div class="plank-glow"></div>
      <div class="plank-mark">${logo}</div>
      ${name}${sub}
    </div>`;
  }
  if (kind === 'b') {
    return `<div class="in-light">
      <div class="light-photo" style="background-image:url('${brand.rooms[0].image || brand.about.gallery[0]}')"></div>
      <div class="light-spot"></div>
      <div class="light-vig"></div>
      <div class="light-copy">
        <div class="light-mark">${logo}</div>
        ${nameAt(0.5, 0.06)}${sub}
      </div>
    </div>`;
  }
  if (kind === 'c') {
    const ticks = Array.from({ length: 21 }, (_, i) => `<i style="animation-delay:${(0.06 * i).toFixed(2)}s" class="${i % 5 === 0 ? 'big' : ''}"></i>`).join('');
    return `<div class="intro-in in-measure">
      <div class="tape">
        <div class="tape-line"><span class="tape-ticks">${ticks}</span><b class="tape-num" data-tape>٠</b></div>
        <span class="tape-unit">سم</span>
      </div>
      <div class="measure-mark">${logo}</div>
      ${name}${sub}
    </div>`;
  }
  return `<div class="intro-veil"></div>
    <div class="intro-in">
      <div class="intro-mark">
        <svg class="ring" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/></svg>
        ${logo}
      </div>
      ${name}${sub}
      <div class="intro-bar"><i></i></div>
    </div>`;
}

function playIntro(kind, opts = {}) {
  const { hold = false, freeze = 0 } = opts;
  const prev = document.getElementById('intro');
  if (prev) prev.remove();
  document.documentElement.classList.remove('intro-frozen');
  document.body.classList.remove('ready');

  // reduced motion keeps the intro, but as a still frame with a plain fade
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const el = document.createElement('div');
  el.id = 'intro';
  el.dataset.kind = kind;
  if (reduced) el.classList.add('intro-static');
  el.innerHTML = introHTML(kind);
  document.body.append(el);
  inlineLogos();
  document.body.classList.add('locked');

  // عدّاد شريط القياس (نسخة c)
  if (kind === 'c') {
    const num = el.querySelector('[data-tape]');
    const t0 = performance.now();
    const AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
    const toAr = n => String(n).replace(/[0-9]/g, d => AR[d]);
    const tick = now => {
      if (!num || !num.isConnected) return;
      const p = Math.min(1, (now - t0) / 1100);
      num.textContent = toAr(Math.round(180 * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  // the intro always runs to its last frame — no tap, scroll or key skips it
  const dur = kind === 'b' ? 1750 : 1900;
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    document.body.classList.remove('locked');
    document.body.classList.add('ready');
    if (hold) return;
    // hand the last intro frame over to the site instead of cutting to it
    el.classList.add('reveal');
    setTimeout(() => el.classList.add('gone'), 640);
    setTimeout(() => el.remove(), 1250);
  };

  if (freeze) {
    document.documentElement.classList.add('intro-frozen');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.getAnimations({ subtree: true }).forEach(a => { try { a.currentTime = freeze; a.pause(); } catch (e) {} });
    }));
    return;
  }
  setTimeout(finish, dur);
  sessionStorage.setItem('intro-seen', '1');
}

function mountPick(initial) {
  const items = [['b', 'b (الافتراضي)'], ['a', 'a'], ['c', 'c'], ['ring', 'القديم']];
  const bar = document.createElement('div');
  bar.className = 'intro-pick';
  bar.innerHTML = `<span class="ip-label">معاينة الإنترو</span>
    ${items.map(([k, l]) => `<button data-ipick="${k}" class="${k === initial ? 'on' : ''}">${l}</button>`).join('')}
    <a class="ip-x" href="?" title="قفل المعاينة">×</a>`;
  document.body.append(bar);
  document.body.classList.add('has-pick');
  bar.addEventListener('click', e => {
    const b = e.target.closest('[data-ipick]');
    if (!b) return;
    bar.querySelectorAll('[data-ipick]').forEach(x => x.classList.toggle('on', x === b));
    playIntro(b.dataset.ipick, {});
  });
  playIntro(initial, { freeze: Number(new URLSearchParams(location.search).get('introfreeze') || 0) });
}

function runIntro() {
  const params = new URLSearchParams(location.search);
  let kind = (params.get('intro') || 'b').toLowerCase();
  if (!['ring', 'a', 'b', 'c'].includes(kind)) kind = 'b';

  // ?pick=1 — وضع معاينة: شريط أزرار يبدّل الإنترو من غير ريفريش
  if (params.has('pick')) {
    document.body.classList.add('ready');
    document.body.classList.remove('locked');
    mountPick(kind);
    return;
  }

  playIntro(kind, {
    hold: params.has('introhold'),
    freeze: Number(params.get('introfreeze') || 0)
  });
}


/* ---------- still mode (screenshots) ---------- */
if (new URLSearchParams(location.search).has('still')) document.documentElement.classList.add('still');

/* ---------- intro / loading screen ---------- */



/* ---------- fly to cart ---------- */
function flyToCart(fromEl) {
  const target = document.querySelector('.icon-btn[href="#/cart"]') || $('#cart-count');
  if (!fromEl || !target) return;
  const a = fromEl.getBoundingClientRect(), b = target.getBoundingClientRect();
  const dot = document.createElement('div');
  dot.className = 'fly';
  dot.style.left = (a.left + a.width / 2 - 7) + 'px';
  dot.style.top = (a.top + a.height / 2 - 7) + 'px';
  document.body.append(dot);
  requestAnimationFrame(() => {
    dot.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.4)`;
    dot.style.opacity = '0';
  });
  setTimeout(() => dot.remove(), 800);
}

/* ---------- demo seed (for previewing the cart) ---------- */
if (new URLSearchParams(location.search).get('seed') === '1' && !cart.getItems().length) {
  const p1 = brand.products[0], p2 = brand.products[4];
  if (p1) cart.add({ productId: p1.id, name: p1.name, image: p1.images[0], price: p1.price, finish: p1.finishes[0], room: brand.rooms[0]?.title });
  if (p2) cart.add({ productId: p2.id, name: p2.name, image: p2.images[0], price: p2.price, finish: p2.finishes[0], room: brand.rooms[1]?.title });
  cart.add({ productId: 'custom-bed', name: brand.ui.customPiece + ' — سرير', image: brand.about.gallery[2] || brand.rooms[0].image, price: 62500, priceNote: 'تقدير مبدئي على المقاس — يتأكد بعد القياس', size: '180×200 سم', room: '340×320 سم' });
}

/* ---------- boot ---------- */
applyTheme();
document.body.insertAdjacentHTML('afterbegin', chrome());
inlineLogos();
runIntro();
const noticeEl = $('.notice');
if (noticeEl) document.documentElement.style.setProperty('--notice-h', noticeEl.offsetHeight + 'px');

/* floating chrome: publish the real bottom-nav and buy-bar heights so nothing hides behind the nav
   (fonts, browser zoom and the iOS safe area all change these) */
function chromeMetrics() {
  const nav = $('.bottom-nav');
  const navH = nav && getComputedStyle(nav).display !== 'none' ? nav.getBoundingClientRect().height : 0;
  const bar = $('.buy-bar');
  const barH = bar ? bar.getBoundingClientRect().height : 0;
  const st = document.documentElement.style;
  st.setProperty('--nav-h', navH + 'px');
  st.setProperty('--buy-h', barH + 'px');
  document.body.classList.toggle('has-buybar', !!bar && barH > 0);
  return { navH, barH };
}
window.__chromeMetrics = chromeMetrics;
chromeMetrics();
addEventListener('resize', () => { clearTimeout(window.__cmT); window.__cmT = setTimeout(chromeMetrics, 120); });
addEventListener('orientationchange', () => setTimeout(chromeMetrics, 260));
if (document.fonts && document.fonts.ready) document.fonts.ready.then(chromeMetrics);

route();
