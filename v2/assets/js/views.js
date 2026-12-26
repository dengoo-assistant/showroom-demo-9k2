import { brand } from './brand/index.v12262014.js';
import { esc, money, icons, waLink, pieceCount } from './ui.v12262014.js';
import { buildRoomHTML } from './buildroom.v12262014.js';
import { installmentHTML, realRoomsHTML, sizeSliderHTML, compareHTML } from './v2bits.v12262014.js';
import * as cart from './store.v12262014.js';
import { measureHTML } from './measure.v12262014.js';

const U = brand.ui;
const byRoom = id => brand.products.filter(p => p.room === id);
const roomOf = id => brand.rooms.find(r => r.id === id) || { title: id };
const ar = n => String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);


/* ---------- premium blocks: builder, craft, delivery, warranty, sample ---------- */
function roomBuilder(room, items) {
  const b = brand.builder;
  const priced = items.filter(i => i.price);
  if (!b || priced.length < 2) return '';
  const total = priced.reduce((a, i) => a + i.price, 0);
  const save = Math.round((total * 0.07) / 500) * 500;
  return `<div class="builder" data-builder data-room="${room.id}">
    <div class="b-copy">
      <span class="eyebrow">${esc(b.kicker)}</span>
      <h2 class="h-md">${esc(b.title)}</h2>
      <p class="dim">${esc(b.lead)}</p>
    </div>
    <div class="b-list">
      ${items.map(i => `<label class="b-item"><input type="checkbox" data-bpick="${i.id}" ${i.price ? 'checked' : ''}>
        <span class="b-name">${esc(i.name)}</span>
        <span class="b-price">${money(i.price)}</span></label>`).join('')}
    </div>
    <div class="b-foot">
      <div class="b-sum">
        <span class="dim">${esc(b.total)}</span>
        <b data-btotal>${money(total - save)}</b>
        <s data-bwas>${money(total)}</s>
        <span class="b-save" data-bsave>${esc(b.save)} ${money(save)}</span>
      </div>
      <button class="btn btn-gold" data-badd>${esc(b.cta)} <span data-bcount>${ar(priced.length)}</span></button>
    </div>
  </div>`;
}

function craftSection() {
  const c = brand.craft;
  if (!c) return '';
  return `<section class="section craft-sec">
    <div class="shell">
      <div class="section-head reveal">
        <div class="txt"><span class="eyebrow">${esc(c.kicker)}</span><h2 class="h-lg">${esc(c.title)}</h2></div>
        <p class="lead" style="max-width:40ch">${esc(c.lead)}</p>
      </div>
      <div class="craft">
        ${c.rows.map((r, i) => `<div class="craft-row reveal">
          <span class="c-idx">${ar(i + 1)}</span>
          <div class="c-name"><b>${esc(r.name)}</b><small>${esc(r.where)}</small></div>
          <span class="c-life">${esc(r.life)}</span>
          <p>${esc(r.note)}</p>
        </div>`).join('')}
      </div>
    </div>
  </section>`;
}

function deliveryBlock(opts = {}) {
  const d = brand.delivery;
  if (!d) return '';
  const nameAttr = opts.fieldName ? ` name="${opts.fieldName}" required` : '';
  return `<div class="deliv" data-deliv data-prod="${d.productionDays}">
    <div class="d-head">
      <span class="eyebrow">${esc(d.kicker)}</span>
      <b>${esc(d.title)}</b>
      <p class="dim">${esc(d.lead)}</p>
    </div>
    <div class="d-row">
      <label class="d-sel"><span>محافظتك</span>
        <select data-gov${nameAttr}>${d.governorates.map(g => `<option value="${esc(g.name)}" data-days="${g.days}" data-fee="${g.fee}">${esc(g.name)}</option>`).join('')}</select>
      </label>
      <div class="d-out" data-dout></div>
    </div>
    <p class="dim d-note">${esc(d.note)}</p>
  </div>`;
}

function warrantyStrip() {
  const w = brand.warranty;
  if (!w) return '';
  return `<div class="warranty"><b>${esc(w.title)}</b><span>${esc(w.body)}</span></div>`;
}

function sampleCta(p) {
  const s = brand.sample;
  if (!s) return '';
  const msg = `مرحبًا ${brand.name.ar}، عايز أطلب عيّنة قماش${p ? ` لـ${p.name}` : ''} — إيه الخطوات؟`;
  return `<div class="sample">
    <div><b>${esc(s.title)}</b><p class="dim">${esc(s.body)}</p></div>
    <a class="btn btn-ghost" href="${waLink(msg)}" target="_blank" rel="noopener">${esc(s.cta)}</a>
  </div>`;
}

function materialsBlock(p) {
  const c = brand.craft;
  if (!c || !c.rows || !c.rows.length) return '';
  const mine = name => (p.materials || []).some(m => m.includes(name) || name.includes(m));
  return `<div class="mat-cmp">
    <div class="mc-head">
      <span class="eyebrow">${esc(brand.ui.materials || 'الخامات')} — مقارنة</span>
      <b>قارن الخامات جنب بعض قبل ما تختار</b>
      <span class="dim">العمر والتنضيف والأنسب لكل خامة — من غير ما تسأل حد.</span>
    </div>
    <div class="mc-scroll"><table>
      <colgroup><col class="c1"><col class="c2"><col class="c3"><col class="c4"><col class="c5"></colgroup>
      <thead><tr><th>الخامة</th><th>فين بتستخدم</th><th>العمر</th><th>التنضيف</th><th>الأنسب لـ</th></tr></thead>
      <tbody>${c.rows.map(r => `<tr class="${mine(r.name) ? 'on' : ''}">
        <th>${esc(r.name)}${mine(r.name) ? '<i>في القطعة دي</i>' : ''}</th>
        <td data-l="فين بتستخدم">${esc(r.where)}</td><td data-l="العمر">${esc(r.life)}</td>
        <td data-l="التنضيف">${esc(r.clean || '—')}</td><td data-l="الأنسب لـ">${esc(r.best || '—')}</td></tr>`).join('')}</tbody>
    </table></div>
  </div>`;
}

function prepBlock() {
  const q = brand.measurePrep;
  if (!q) return '';
  return `<div class="prep" data-prep>
    <div class="prep-head"><span class="eyebrow">${esc(q.kicker)}</span><b>${esc(q.title)}</b></div>
    <div class="prep-list">${q.items.map((t, i) => `<label><input type="checkbox" data-prep-i="${i}"><span class="pn">${ar(i + 1)}</span><span>${esc(t)}</span></label>`).join('')}</div>
    <div class="prep-foot"><a class="btn btn-ghost" href="${waLink(q.cta)}" target="_blank" rel="noopener">${esc(q.cta)}</a><span class="dim">${esc(q.note)}</span></div>
  </div>`;
}

export function card(p) {
  return `<a class="card" href="#/p/${p.slug}" data-card="${p.id}">
    <div class="card-media">
      <img src="${p.images[0]}" alt="${esc(p.name)}" loading="lazy">
      ${p.badge ? `<span class="card-badge ${p.badge === 'عرض الشهر' ? '' : 'gold'}">${esc(p.badge)}</span>` : ''}
      <button class="card-add" data-quick="${p.id}" aria-label="${esc(U.addToCart)}">${icons.plus}</button>
    </div>
    <div class="card-body">
      <h3>${esc(p.name)}</h3>
      <span class="meta">${esc(roomOf(p.room).title)} · ${p.specs.width}×${p.specs.depth} ${esc(U.cm)}</span>
      <span class="card-price">${money(p.price)}</span>
    </div>
  </a>`;
}

function hero() {
  return `<section class="hero" data-hero>
    <div class="hero-bg" data-frames>
      ${brand.rooms.map((r, i) => `<div class="stage-frame ${i === 0 ? 'on' : ''}" data-frame="${r.id}"><img src="${r.image}" alt="${esc(r.title)}" ${i === 0 ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'}></div>`).join('')}
      <div class="hero-shade"></div>
      <div class="stage-tag">
        <div><b data-stage-title>${esc(brand.rooms[0].title)}</b><br><small data-stage-sub>${esc(brand.rooms[0].sub)}</small></div>
        <span class="stage-brand">${esc(brand.name.en)}</span>
      </div>
    </div>
    <div class="hero-in shell">
      <div class="hero-copy">
        <span class="hero-badge"><i></i>${esc(brand.hero.eyebrow)}</span>
        <h1 class="hero-title">${brand.hero.title.map(t => `<span><i>${esc(t)}</i></span>`).join('')}</h1>
        <p class="hero-lead">${esc(brand.hero.lead)}</p>
        <div class="hero-cta">
          <a class="btn btn-gold" href="#/measure">${icons.ruler} ${esc(U.customCta)}</a>
          <a class="btn hero-ghost" href="#/rooms">${esc(U.browseRooms)} ${icons.arrow}</a>
        </div>
        <div class="hero-stats">
          ${brand.hero.stats.map(s => `<div><b>${esc(s.k)}</b><small>${esc(s.v)}</small></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="hero-rail no-bar shell" data-rail>
      ${brand.rooms.map((r, i) => `<a href="#/room/${r.id}" class="${i === 0 ? 'on' : ''}" data-rail-item="${r.id}">${esc(r.title)}</a>`).join('')}
    </div>
  </section>`;
}

function marquee() {
  const items = [U.madeIn, U.warranty, U.deliveryNote, U.trust1, U.trust3];
  const run = `<span>${items.join('</span><span>')}</span>`;
  return `<div class="marquee"><div class="track">${run}${run}</div></div>`;
}

function visitBand() {
  return `<section class="section" style="padding-top:0;padding-bottom:0"><div class="shell">
    <div class="visit-band reveal">
      <div class="vb-txt">
        <span class="eyebrow">${esc(U.nav.about)}</span>
        <b>${esc(U.visitTitle)}</b>
        <p>${esc(brand.visit.note)}</p>
      </div>
      <a class="btn btn-gold" href="#/visit">${esc(U.visitCta)} ${icons.arrow}</a>
    </div>
  </div></section>`;
}

function roomsSection() {
  return `<section class="section" id="rooms">
    <div class="shell">
      <div class="section-head reveal">
        <div class="txt">
          <span class="eyebrow">${esc(brand.sections.roomsKicker)}</span>
          <h2 class="h-lg">${esc(brand.sections.roomsTitle)}</h2>
        </div>
        <p class="lead" style="max-width:38ch">${esc(brand.sections.roomsLead)}</p>
      </div>
      <div class="rooms-grid">
        ${brand.rooms.map(r => `<a class="room-card reveal" href="#/room/${r.id}" data-room-hover="${r.id}">
          <img src="${r.image}" alt="${esc(r.title)}" loading="lazy">
          <span class="room-go">${icons.arrow}</span>
          <div class="room-body">
            <span class="k">${esc(r.sub)}</span>
            <h3>${esc(r.title)}</h3>
            <p>${esc(r.line)}</p>
          </div>
        </a>`).join('')}
      </div>
    </div>
  </section>`;
}

function story() {
  const s = brand.sections;
  return `<section class="section" style="background:var(--paper2)">
    <div class="shell" style="display:grid;grid-template-columns:1fr 1fr;gap:clamp(1.6rem,4vw,4rem);align-items:center">
      <div class="reveal" style="display:grid;gap:.7rem">
        <img src="${brand.about.gallery[0]}" alt="" style="border-radius:var(--radiusSm);aspect-ratio:4/3;object-fit:cover;width:100%" loading="lazy">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:.7rem">
          <img src="${brand.about.gallery[1]}" alt="" style="border-radius:var(--radiusSm);aspect-ratio:1;object-fit:cover;width:100%" loading="lazy">
          <img src="${brand.about.gallery[2]}" alt="" style="border-radius:var(--radiusSm);aspect-ratio:1;object-fit:cover;width:100%" loading="lazy">
        </div>
      </div>
      <div class="stack reveal" style="gap:1.2rem">
        <span class="eyebrow">${esc(s.storyKicker)}</span>
        <h2 class="h-lg">${esc(s.storyTitle)}</h2>
        <p class="lead">${esc(s.storyLead)}</p>
        <div style="display:grid;gap:.9rem;margin-top:.6rem">
          ${s.storyPoints.map(p => `<div style="display:grid;grid-template-columns:auto 1fr;gap:.8rem;align-items:start">
            <span style="width:8px;height:8px;border-radius:50%;background:var(--gold);margin-top:.55rem"></span>
            <div><b style="font-family:var(--font-d);font-size:.95rem">${esc(p.t)}</b>
            <p style="font-size:.88rem;color:rgba(12,11,10,.62)">${esc(p.d)}</p></div>
          </div>`).join('')}
        </div>
        <a class="btn btn-ghost" href="#/about" style="justify-self:start;margin-top:.6rem">${esc(U.nav.about)} ${icons.arrow}</a>
      </div>
    </div>
  </section>`;
}

function showroomCta() {
  return `<section class="section">
    <div class="shell">
      <div style="display:grid;grid-template-columns:1.1fr .9fr;gap:clamp(1.2rem,3vw,2.6rem);align-items:stretch">
        <div style="background:var(--ink);color:var(--onDark);border-radius:var(--radius);padding:clamp(1.4rem,3vw,2.6rem);display:grid;gap:1rem;align-content:start">
          <span class="eyebrow" style="color:var(--goldSoft)">${esc(U.nav.about)}</span>
          <h2 class="h-md">${esc(brand.contact.address)}</h2>
          <p style="opacity:.7;font-size:.9rem">${esc(brand.contact.hours)}</p>
          <div class="row" style="margin-top:.4rem">
            <a class="btn btn-gold" href="${waLink(`مرحبًا ${brand.name.ar}، عايز أستفسر عن أثاث.`)}" target="_blank" rel="noopener">${esc(U.whatsappOrder)}</a>
            <a class="btn" style="border-color:rgba(247,242,233,.3);color:var(--onDark)" href="#/visit">${esc(U.visitCta)}</a>
          </div>
          <div class="row" style="gap:1.4rem;margin-top:.6rem;font-size:.85rem;opacity:.75">
            <span dir="ltr">${esc(brand.contact.phone)}</span>
            <span dir="ltr">${esc(brand.contact.phone2)}</span>
          </div>
        </div>
        <a href="${brand.contact.mapUrl}" target="_blank" rel="noopener" style="border-radius:var(--radius);overflow:hidden;min-height:280px;position:relative;display:block">
          <img src="${brand.about.gallery[3] || brand.rooms[1].image}" alt="" style="width:100%;height:100%;object-fit:cover">
        </a>
      </div>
    </div>
  </section>`;
}

export function viewHome() {
  const best = brand.products.filter(p => p.badge).concat(brand.products).slice(0, 4);
  return `${hero()}${buildRoomHTML()}${marquee()}
    ${roomsSection()}
    ${realRoomsHTML()}
    ${installmentHTML()}
    ${sizeSliderHTML()}
    ${compareHTML()}
    ${visitBand()}
    <section class="section" id="measure-sec" style="padding-top:clamp(2rem,4vw,3.4rem)"><div class="shell">${measureHTML()}</div></section>
    <section class="section" style="padding-top:0">
      <div class="shell">
        <div class="section-head reveal">
          <div class="txt"><span class="eyebrow">${esc(brand.sections.bestKicker)}</span>
          <h2 class="h-lg">${esc(brand.sections.bestTitle)}</h2></div>
          <a class="btn btn-ghost" href="#/rooms">${esc(U.seeAll)} ${icons.arrow}</a>
        </div>
        <div class="cards">${best.map(card).join('')}</div>
      </div>
    </section>
    ${story()}
    ${craftSection()}
    <section class="section" style="padding-bottom:0"><div class="shell"><div class="trust reveal">
      ${[U.trust1, U.trust2, U.trust3, U.trust4].map((t, i) => `<div><b>${esc(t)}</b><small>${esc([U.deliveryNote, brand.contact.hours, U.madeIn, U.warranty][i])}</small></div>`).join('')}
    </div></div></section>
    ${showroomCta()}`;
}

const AR_DAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const AR_MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

export function visitDays(n) {
  const out = [];
  const today = new Date();
  for (let i = 1; i <= n; i++) {
    const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + i);
    out.push({ iso: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
               label: AR_DAYS[d.getDay()], sub: `${d.getDate()} ${AR_MONTHS[d.getMonth()]}` });
  }
  return out;
}

export function viewVisit() {
  const days = visitDays(brand.visit.days);
  return `<section class="section" style="padding-top:clamp(6rem,9vw,8rem)">
    <div class="shell">
      <div class="visit-hero">
        <img src="${brand.about.gallery[1] || brand.rooms[0].image}" alt="معرض ${esc(brand.name.ar)}" loading="lazy">
        <div class="vh-cap">
          <span class="eyebrow">${esc(brand.name.ar)} — ${esc(brand.contact.address)}</span>
          <b>${esc(brand.contact.hours)}</b>
        </div>
      </div>
    </div>
    <div class="shell visit-wrap">
      <div class="stack" style="gap:.9rem">
        <span class="eyebrow">${esc(brand.contact.address)}</span>
        <h1 class="h-xl" style="font-size:clamp(2.2rem,4.6vw,3.8rem)">${esc(U.visitTitle)}</h1>
        <p class="lead">${esc(brand.visit.lead)}</p>
        <p class="dim" style="font-size:.86rem">${esc(brand.visit.note)}</p>
        <div class="visit-facts">
          <div><span>المواعيد</span><b>${esc(brand.contact.hours || '١٠ص — ١٠م')}</b></div>
          <div><span>التواصل</span><b dir="ltr">${esc(brand.contact.phone)}</b></div>
          <div><span>المعرض</span><b>${esc(brand.contact.address)}</b></div>
        </div>
      </div>
      <form class="visit-form" data-visit novalidate>
        <div class="vf-row">
          <label>الاسم<input name="name" autocomplete="name" placeholder="اسمك"></label>
          <label>الموبايل<input name="phone" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx"></label>
        </div>
        <div class="field">
          <label>اليوم</label>
          <div class="day-chips" data-days>${days.map((d, i) => `<button type="button" class="day-chip ${i === 0 ? 'on' : ''}" data-day="${d.iso}"><b>${esc(d.label)}</b><span>${esc(d.sub)}</span></button>`).join('')}</div>
        </div>
        <div class="field">
          <label>الميعاد</label>
          <div class="seg" data-slots>${brand.visit.slots.map((s, i) => `<button type="button" class="${i === 1 ? 'on' : ''}" data-slot="${esc(s)}">${esc(s)}</button>`).join('')}</div>
        </div>
        <label class="vf-note">حاجة تحب تجهّزها قبل الزيارة؟ (اختياري)<textarea name="note" rows="2" placeholder="مثال: عايز أشوف غرف نوم بمقاس ٤×٤"></textarea></label>
        <button class="btn btn-gold btn-block" type="submit">${esc(U.visitSubmit)}</button>
        <div class="vf-out" data-visit-out></div>
      </form>
    </div>
  </section>`;
}

export function viewRooms() {
  return `<section class="section" style="padding-top:clamp(7rem,10vw,9rem)">
    <div class="shell">
      <div class="section-head">
        <div class="txt"><span class="eyebrow">${esc(brand.sections.roomsKicker)}</span><h1 class="h-lg">${esc(brand.sections.roomsTitle)}</h1></div>
        <p class="lead" style="max-width:38ch">${esc(brand.sections.roomsLead)}</p>
      </div>
      <div class="rooms-grid">
        ${brand.rooms.map(r => `<a class="room-card reveal" href="#/room/${r.id}">
          <img src="${r.image}" alt="${esc(r.title)}" loading="lazy">
          <span class="room-go">${icons.arrow}</span>
          <div class="room-body"><span class="k">${esc(r.sub)}</span><h3>${esc(r.title)}</h3><p>${esc(r.line)}</p></div>
        </a>`).join('')}
      </div>
      <div style="margin-top:clamp(1.4rem,3vw,2.4rem);background:var(--paper2);border-radius:var(--radius);padding:clamp(1.2rem,2.6vw,2rem);display:flex;gap:1rem;justify-content:space-between;align-items:center;flex-wrap:wrap">
        <div><b style="font-family:var(--font-d)">${esc(U.measureIntro)}</b></div>
        <a class="btn btn-dark" href="#/measure">${icons.ruler} ${esc(U.customCta)}</a>
      </div>
    </div>
  </section>`;
}

export function viewRoom(id) {
  const room = brand.rooms.find(r => r.id === id);
  if (!room) return viewRooms();
  const items = byRoom(id);
  return `<section class="section" style="padding-top:clamp(6rem,9vw,8rem)">
    <div class="shell">
      <a href="#/rooms" class="pill" style="margin-bottom:1.4rem">${icons.arrow} ${esc(U.backToRooms)}</a>
      <div class="room-hero">
        <div class="stack" style="gap:.8rem">
          <span class="eyebrow">${esc(room.sub)}</span>
          <h1 class="h-xl" style="font-size:clamp(2.4rem,5vw,4.4rem)">${esc(room.title)}</h1>
          <p class="lead">${esc(room.line)}</p>
        </div>
        <img src="${room.image}" alt="${esc(room.title)}" style="border-radius:var(--radius);aspect-ratio:4/3;object-fit:cover">
      </div>
      ${room.customOnly ? `
        <div style="background:var(--paper2);border-radius:var(--radius);padding:clamp(1.4rem,3vw,2.6rem);display:grid;gap:1rem">
          <h2 class="h-md">${esc(U.customRoomsTitle)}</h2>
          <p class="lead">${esc(U.customRoomsBody)}</p>
          <a class="btn btn-dark" style="justify-self:start" href="#/measure">${icons.ruler} ${esc(U.customCta)}</a>
        </div>` : `
        <div class="row" style="justify-content:space-between;margin-bottom:1.2rem">
          <h2 class="h-md">${pieceCount(items.length, U)}</h2>
        </div>
        ${roomBuilder(room, items)}
        <div class="cards">${items.map(card).join('')}</div>`}
    </div>
  </section>`;
}

function dimSvg(p) {
  const { width: w, depth: d, height: h } = p.specs;
  const W = 420, H = 240, pad = 46;
  const s = Math.min((W - pad * 2) / w, (H - pad * 2) / h);
  const bw = w * s, bh = h * s;
  const x = (W - bw) / 2, y = H - pad - bh;
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">
    <rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="none" stroke="var(--ink)" stroke-width="1.6" rx="6"/>
    <rect x="${x + 10}" y="${y + 10}" width="${bw - 20}" height="${bh - 20}" fill="none" stroke="var(--line)" stroke-dasharray="4 4"/>
    <line x1="${x}" y1="${y + bh + 20}" x2="${x + bw}" y2="${y + bh + 20}" stroke="var(--ink)" stroke-width=".8"/>
    <text x="${x + bw / 2}" y="${y + bh + 38}" text-anchor="middle">${w} ${U.cm}</text>
    <line x1="${x - 20}" y1="${y}" x2="${x - 20}" y2="${y + bh}" stroke="var(--ink)" stroke-width=".8"/>
    <text x="${x - 28}" y="${y + bh / 2}" text-anchor="middle" transform="rotate(-90 ${x - 28} ${y + bh / 2})">${h} ${U.cm}</text>
    <text x="${x + bw + 8}" y="${y + bh - 6}" style="font-size:11px">${esc(U.depth)} ${d}</text>
  </svg>`;
}

function bundleBar(room, items) {
  const priced = items.filter(i => i.price);
  if (priced.length < 2) return '';
  const total = priced.reduce((a, i) => a + i.price, 0);
  const save = Math.round((total * 0.07) / 500) * 500;
  const net = total - save;
  return `<div class="bundle">
    <div class="bundle-txt">
      <span class="eyebrow">${esc(U.bundleTitle)}</span>
      <b>${money(net)}</b> <s>${money(total)}</s>
      <span class="dim">${esc(U.bundleSave)} ${money(save)} — ${pieceCount(priced.length, U)} مع بعض</span>
    </div>
    <button class="btn btn-gold" data-bundle="${room.id}">${esc(U.bundleCta)}</button>
  </div>`;
}

function instLine(price) {
  const c = brand.installments;
  if (!c || !price) return '';
  const per = Math.ceil(price / c.months / 50) * 50;
  return `<div class="inst"><span>${esc(c.label)} ${ar(c.months)} ${esc(c.unit)} — <b>${money(per)}</b> ${esc(c.per)}</span><span class="dim">${esc(c.note)}</span></div>`;
}
function shareLink(p) {
  const t = `${p.name} — ${p.price ? money(p.price) : ''}\n${brand.name.ar}\n${location.origin}${location.pathname}#/p/${p.slug}`;
  return 'https://wa.me/?text=' + encodeURIComponent(t);
}

export function viewProduct(slug) {
  const p = brand.products.find(x => x.slug === slug);
  if (!p) return viewRooms();
  const rel = brand.products.filter(x => x.room === p.room && x.id !== p.id).slice(0, 3);
  return `<section class="pdp shell">
    <div class="gallery">
      <div class="gallery-main"><img src="${p.images[0]}" alt="${esc(p.name)}" data-main></div>
      <div class="gallery-thumbs">
        ${p.images.map((im, i) => `<button class="${i === 0 ? 'on' : ''}" data-thumb="${im}"><img src="${im}" alt="" loading="lazy"></button>`).join('')}
      </div>
    </div>
    <div class="pdp-info">
      <a href="#/room/${p.room}" class="pill" style="justify-self:start">${icons.arrow} ${esc(roomOf(p.room).title)}</a>
      <div class="pdp-title">
        <h1 class="h-lg">${esc(p.name)}</h1>
        <p class="lead">${esc(p.summary)}</p>
      </div>
      <div class="pdp-price">${money(p.price)}</div>
      ${p.priceNote ? `<span class="dim" style="font-size:.78rem;margin-top:-.9rem">${esc(p.priceNote)}</span>` : ''}
      ${instLine(p.price)}
      <div class="spec-table">
        <div><span>${esc(U.width)}</span><span>${p.specs.width} ${esc(U.cm)}</span></div>
        <div><span>${esc(U.depth)}</span><span>${p.specs.depth} ${esc(U.cm)}</span></div>
        <div><span>${esc(U.height)}</span><span>${p.specs.height} ${esc(U.cm)}</span></div>
        <div><span>${esc(U.materials)}</span><span style="text-align:left">${p.materials.map(esc).join(' · ')}</span></div>
        ${p.includes ? `<div><span>بيتشمل</span><span style="text-align:left">${p.includes.map(esc).join(' · ')}</span></div>` : ''}
      </div>
      <button class="btn btn-ghost btn-block pv-open" data-preview="${p.id}">${esc(U.preview)} ${icons.ruler}</button>
      <div class="fitbox" data-fit data-w="${p.specs.width}" data-d="${p.specs.depth}" data-name="${esc(p.name)}">
        <div class="fit-head"><b>هل تناسب أوضتك؟</b><span class="dim">اكتب مقاس أوضتك بالسنتيمتر</span></div>
        <div class="fit-row">
          <label>عرض الأوضة<input type="number" inputmode="numeric" data-fw placeholder="340" min="100" max="900"></label>
          <label>عمق الأوضة<input type="number" inputmode="numeric" data-fd placeholder="320" min="100" max="900"></label>
        </div>
        <div class="fit-out" data-fitout>لسه مفيش مقاس — اكتب العرض والعمق.</div>
        <div class="fit-plan" data-fitplan hidden></div>
      </div>
      <div class="stack">
        <span style="font-size:.8rem;color:rgba(12,11,10,.55)">${esc(U.finishes)}</span>
        <div class="swatches" data-swatches>${p.finishes.map((f, i) => `<button class="swatch ${i === 0 ? 'on' : ''}" data-finish="${esc(f)}">${esc(f)}</button>`).join('')}</div>
      </div>
      ${materialsBlock(p)}
      ${warrantyStrip()}
      ${deliveryBlock()}
      ${sampleCta(p)}
      <div class="dim-draw">${dimSvg(p)}</div>
      <div class="buy-bar">
        <div class="qty"><button data-q="-1">−</button><span data-qty>1</span><button data-q="1">+</button></div>
        <button class="btn btn-dark" data-add="${p.id}" style="flex:1">${esc(U.addToCart)}</button>
        <a class="btn btn-ghost" href="#/measure" aria-label="${esc(U.measureNav || 'بالمقاس')}">${icons.ruler}</a>
      </div>
      <a class="share-wa" href="${shareLink(p)}" target="_blank" rel="noopener">${esc(U.shareWa || 'شارك القطعة على واتساب')}</a>
      <p style="font-size:.78rem;color:rgba(12,11,10,.5)">${esc(U.fromShowroom)} · ${esc(U.deliveryNote)} · ${esc(U.warranty)}</p>
      ${rel.length ? `<div class="stack" style="margin-top:1rem"><span class="eyebrow">${esc(U.seeAll)}</span>
        <div class="cards" style="grid-template-columns:repeat(3,1fr)">${rel.map(card).join('')}</div></div>` : ''}
    </div>
  </section>`;
}

export function viewCart() {
  const items = cart.getItems();
  if (!items.length) return `<section class="section" style="padding-top:8rem"><div class="shell center" style="display:grid;gap:1rem;justify-items:center">
    <h1 class="h-lg">${esc(U.cartEmpty)}</h1><p class="lead">${esc(U.cartEmptyHint)}</p>
    <a class="btn btn-dark" href="#/rooms">${esc(U.browseRooms)}</a></div></section>`;
  return `<section class="cart-wrap shell">
    <div>
      <h1 class="h-lg" style="margin-bottom:1.2rem">${esc(U.nav.cart)}</h1>
      ${items.map(i => `<div class="line">
        <img src="${i.image}" alt="">
        <div class="li"><b>${esc(i.name)}</b>
          <small>${[i.finish, i.size, i.room].filter(Boolean).map(esc).join(' · ')}</small>
          <span style="font-size:.85rem">${money(i.price)}</span>
          ${i.priceNote ? `<span class="est-note">${esc(i.priceNote)}</span>` : ''}
        </div>
        <div class="lr">
          <div class="qty"><button data-line-q="${i.key}" data-d="-1">−</button><span>${i.qty}</span><button data-line-q="${i.key}" data-d="1">+</button></div>
          <button class="line-del" data-line-del="${i.key}" aria-label="${esc(U.remove)}" title="${esc(U.remove)}">${icons.trash}</button>
        </div>
      </div>`).join('')}
      ${(() => {
        const sugg = brand.products.filter(p => p.price && !items.some(i => i.productId === p.id)).slice(0, 3);
        if (!sugg.length) return '';
        return `<div class="cross"><span class="eyebrow">كمّل الأوضة</span><div class="cards">${sugg.map(card).join('')}</div></div>`;
      })()}
    </div>
    <aside class="summary">
      <h3 class="h-md">${esc(U.orderSummary)}</h3>
      <div class="row" style="justify-content:space-between"><span>${esc(U.total)}</span><b>${money(cart.total())}</b></div>
      ${items.some(i => i.priceNote) ? `<p class="est-note" style="margin:-.4rem 0 .2rem">${esc(items.find(i => i.priceNote).priceNote)}</p>` : ''}
      ${instLine(cart.total())}
      ${warrantyStrip()}
      <p style="font-size:.78rem;opacity:.6">${esc(U.deliveryNote)} · ${esc(U.warranty)}</p>
      <a class="btn btn-dark btn-block" href="#/checkout">${esc(U.checkout)}</a>
      <a class="btn btn-ghost btn-block" href="#/rooms">${esc(U.continueShopping)}</a>
    </aside>
  </section>`;
}

export function viewCheckout() {
  const items = cart.getItems();
  if (!items.length) return viewCart();
  return `<section class="cart-wrap shell">
    <div class="stack" style="gap:1.2rem">
      <h1 class="h-lg">${esc(U.checkout)}</h1>
      <form class="stack" id="order-form" style="gap:1rem" novalidate>
        <div class="form-grid">
          <div class="field-line"><label>الاسم</label><input name="name" required autocomplete="name"><span class="err">اكتب الاسم</span></div>
          <div class="field-line"><label>الموبايل</label><input name="phone" inputmode="tel" required placeholder="01xxxxxxxxx" autocomplete="tel"><span class="err">رقم غير صحيح</span></div>
          <div class="field-line full">${deliveryBlock({ fieldName: 'city' })}<span class="err">اختار المحافظة</span></div>
          <div class="field-line"><label>العنوان بالتفصيل</label><input name="address" required><span class="err">اكتب العنوان</span></div>
          <div class="field-line full"><label>ملاحظات (اختياري)</label><textarea name="notes" rows="2"></textarea></div>
        </div>
        <div class="stack"><span style="font-size:.8rem;opacity:.6">${esc(U.delivery)}</span>
          <div class="pay-opts" data-delivery>
            <div class="pay-opt on" data-v="توصيل وتركيب"><i></i>توصيل وتركيب لحد البيت</div>
            <div class="pay-opt" data-v="استلام من المعرض"><i></i>استلام من المعرض</div>
          </div>
        </div>
        <div class="stack"><span style="font-size:.8rem;opacity:.6">${esc(U.payment)}</span>
          <div class="pay-opts" data-payment>
            <div class="pay-opt on" data-v="${esc(U.cod)}"><i></i>${esc(U.cod)}</div>
            <div class="pay-opt" data-v="واتساب"><i></i>${esc(U.whatsappOrder)}</div>
          </div>
        </div>
        <button class="btn btn-dark btn-block" type="submit">${esc(U.checkout)}</button>
        <p style="font-size:.75rem;opacity:.5">${esc(U.disclaimer)}</p>
      </form>
    </div>
    <aside class="summary">
      <h3 class="h-md">${esc(U.orderSummary)}</h3>
      ${items.map(i => `<div class="row" style="justify-content:space-between;font-size:.85rem"><span>${esc(i.name)} × ${i.qty}</span><span>${money(i.price * i.qty)}</span></div>`).join('')}
      <div class="row big" style="justify-content:space-between"><span>${esc(U.total)}</span><b>${money(cart.total())}</b></div>
      ${items.some(i => i.priceNote) ? `<p class="est-note">${esc(items.find(i => i.priceNote).priceNote)}</p>` : ''}
    </aside>
  </section>`;
}

export function viewAbout() {
  const a = brand.about;
  return `<section class="section" style="padding-top:clamp(6.5rem,9vw,8rem)">
    <div class="shell">
      <span class="eyebrow">${esc(a.kicker)}</span>
      <h1 class="h-xl" style="margin:.8rem 0 1.4rem">${esc(a.title)}</h1>
      <div style="display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(1.4rem,4vw,3.4rem);align-items:start">
        <div class="stack" style="gap:1rem">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:.6rem">
            <img src="${a.gallery[0]}" alt="" loading="lazy" style="border-radius:var(--radiusSm);object-fit:cover;aspect-ratio:1;width:100%;grid-column:span 2">
            <img src="${a.gallery[1]}" alt="" loading="lazy" style="border-radius:var(--radiusSm);object-fit:cover;aspect-ratio:1;width:100%">
            <img src="${a.gallery[2]}" alt="" loading="lazy" style="border-radius:var(--radiusSm);object-fit:cover;aspect-ratio:1;width:100%">
          </div>
          <div class="trust" style="grid-template-columns:1fr 1fr;padding:1.2rem">
            ${a.points.map(p => `<div><b>${esc(p.t)}</b><small>${esc(p.d)}</small></div>`).join('')}
          </div>
        </div>
        <div class="stack" style="gap:1rem">
          ${a.body.map(p => `<p class="lead">${esc(p)}</p>`).join('')}
          <div class="spec-table">
            <div><span>العنوان</span><span style="text-align:left">${esc(brand.contact.address)}</span></div>
            <div><span>المواعيد</span><span style="text-align:left">${esc(brand.contact.hours)}</span></div>
            <div><span>تليفون</span><span dir="ltr">${esc(brand.contact.phone)}</span></div>
            <div><span>واتساب</span><span dir="ltr">${esc(brand.contact.phone2)}</span></div>
            <div><span>إنستجرام</span><span dir="ltr">${esc(brand.contact.instagramHandle || "")}</span></div>
          </div>
          <div class="row"><a class="btn btn-dark" href="${waLink('مرحبًا، عايز أزور المعرض — إيه المواعيد المتاحة؟')}" target="_blank" rel="noopener">${esc(U.whatsappOrder)}</a>
          <a class="btn btn-ghost" href="${brand.contact.mapUrl}" target="_blank" rel="noopener">الموقع على الخريطة</a></div>
        </div>
      </div>
    </div>
  </section>`;
}

export function viewMeasure() {
  const steps = [['١', 'اكتب عرض وعمق أوضتك'], ['٢', 'اختار نوع القطعة'], ['٣', 'شوف بتناسب مكانها ولا لأ والسعر التقديري']];
  return `<section class="section" style="padding-top:clamp(6rem,8vw,7.5rem)">
    <div class="shell">
      <div class="page-head">
        <span class="eyebrow">${esc(brand.sections.measureKicker)}</span>
        <h1 class="h-xl">${esc(brand.sections.measureTitle)}</h1>
        <p class="lead">${esc(brand.sections.measureLead)}</p>
      </div>
      <div class="steps">${steps.map(([n, t]) => `<div class="step"><span>${n}</span><p>${esc(t)}</p></div>`).join('')}</div>
      ${measureHTML()}
      ${prepBlock()}
      <div class="close-band">
        <div>
          <span class="eyebrow">${esc(brand.delivery?.kicker || '')}</span>
          <b>القطعة بتتصنع على مقاسك، ومبتتحاسبش غير لما تشوفها.</b>
          <p class="dim">${esc(brand.delivery?.note || '')}</p>
        </div>
        <a class="btn btn-dark" href="${waLink('مرحبًا، عايز أطلب قطعة على مقاس أوضتي — المقاس اللي عندي: ')}" target="_blank" rel="noopener">كلّمنا على واتساب</a>
      </div>
    </div>
  </section>`;
}
