/* where the pictures live, and the language of the page */
const BASE = document.currentScript.src.replace(/luna\.js.*$/, ''), EN = document.documentElement.lang === 'en';

/* ===== SWITCH FOR THE STORE BUTTONS =====
   live false: shown disabled with "Bald verfügbar", no link.
   live true: links to the 2 addresses. */
const STORE = { live: false, apple: '', google: '' };

/* ===== JOKES ===== question, answer */
const JOKES = EN ? [
  ['Why do bees have sticky hair?', 'Because they use honeycombs!'],
  ['What do you call a sleeping dinosaur?', 'A dino-snore!'],
  ['What do you call a bear with no teeth?', 'A gummy bear!'],
  ['Why was the maths book sad?', 'It had too many problems.'],
  ['What do you call cheese that is not yours?', 'Nacho cheese!'],
  ['Why did the banana go to the doctor?', 'It was not peeling well.'],
] : [
  ['Warum gehen Bienen in die Schule?', 'Damit sie später richtig summen können.'],
  ['Was ist grün und klopft an die Tür?', 'Ein Klopfsalat!'],
  ['Was macht ein Pirat am Computer?', 'Er drückt die Enter-Taste!'],
  ['Wie nennt man einen Bumerang, der nicht zurückkommt?', 'Stock.'],
  ['Warum können Geister so schlecht lügen?', 'Weil man sie sofort durchschaut!'],
  ['Was sagt der große Stift zum kleinen Stift?', 'Wachs mal, Stift!'],
];

(() => {
const $ = i => document.getElementById(i), all = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, root = document.documentElement;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, f) => a + (b - a) * f, smooth = f => f * f * (3 - 2 * f);

/* store buttons, written once in the page and repeated in the top bar and at the close */
all('[data-stores]').forEach(s => s.append(...[...$('stores').children].map(n => n.cloneNode(true))));
root.classList.toggle('live', STORE.live); root.classList.toggle('android', /Android/i.test(navigator.userAgent));
all('.store').forEach(a => { if (STORE.live) a.href = STORE[a.dataset.store]; else { a.setAttribute('role', 'link'); a.setAttribute('aria-disabled', 'true'); } });

/* leaves that pass by while the visitor moves through the jungle: height on the way, side, turn */
const DR = [[1.05, 0, 8], [1.75, 1, -14], [2.7, 1, 10], [3.3, 0, -16], [4.3, 0, 12], [4.9, 1, -8], [5.9, 1, 14], [6.5, 0, -10], [8.9, 0, 10], [9.4, 1, -12]];
$('drift').innerHTML = DR.map(() => '<div class="leaf" data-leaf="side"></div>').join('');
/* leaves in 3 lights */
all('[data-leaf]').forEach(e => e.innerHTML = ['', '-gold', '-night'].map((k, i) => `<img class="${['', 'g', 'n'][i]}" src="${BASE}img/${e.dataset.leaf}${k}.svg" alt="">`).join(''));

/* the figure of the day scene; she lives in a layer as tall as the page, which keeps her from widening it */
{ const lw = document.createElement('div'); lw.id = 'lw'; $('luna').before(lw); lw.append($('luna')); }
const E = [[155, 285, 57, 44, 13, -12], [355, 248, 67, 47.5, 20, -16]], im = (f, a = '') => `<image href="${BASE}img/${f}.webp" ${a} width="619" height="561"/>`;
$('luna').innerHTML = `<svg viewBox="0 0 619 561" aria-hidden="true"><defs><clipPath id="e0"><circle cx="155" cy="285" r="57"/></clipPath><clipPath id="e1"><circle cx="355" cy="248" r="67"/></clipPath></defs><g id="body">
<g id="hair"><image href="${BASE}img/hair.webp" x="180" width="200" height="110"/><image class="ln" href="${BASE}img/hair-night.webp" x="180" width="200" height="110"/></g>
${im('luna')}${im('luna-night', 'class="ln"')}${im('luna-gold', 'id="rg"')}${im('luna-moon', 'id="rm"')}
<g id="cheek" fill="#ff98cd"><ellipse cx="103" cy="372" rx="31" ry="20"/><ellipse cx="428" cy="350" rx="34" ry="21"/></g>
<g id="eyes">${E.map((e, i) => `<g clip-path="url(#e${i})"><circle class="ball" cx="${e[0]}" cy="${e[1]}" r="${e[2]}" fill="#fff"/><g class="pu"><circle cx="${e[0] + e[4]}" cy="${e[1] + e[5]}" r="${e[3]}" fill="#003870"/><circle cx="${e[0] + e[4] - e[3] * .3}" cy="${e[1] + e[5] - e[3] * .4}" r="${e[3] * .2}" fill="#fff"/></g><path class="lid" d="M${e[0] - 90} ${e[1] - e[2] - 200}h180V${e[1] - e[2] + 12}Q${e[0]} ${e[1] - e[2] - 24} ${e[0] - 90} ${e[1] - e[2] + 12}Z"/></g>`).join('')}<path id="lash" d="M108 300Q155 335 202 286M300 268Q358 305 412 246" stroke="#003870" stroke-width="8" stroke-linecap="round" fill="none"/></g>
<path id="smile" d="M196 390 C226 440 324 455 349 371" stroke="#003870" stroke-width="8" stroke-linecap="round" fill="none"/>
<g id="mouth"><path d="M6 4 Q70 22 134 4 Q140 4 138 14 C130 66 104 90 70 90 C36 90 10 66 2 14 Q0 4 6 4Z" fill="#003870"/><ellipse cx="70" cy="76" rx="34" ry="17" fill="#ff98cd"/></g>
<g id="cap"><path d="M118 168 C140 44 262 -62 398 -52 C506 -42 586 34 596 132 C548 62 496 66 482 164 Q300 40 118 168Z" fill="#2f57c4"/><path d="M398 -52 C506 -42 586 34 596 132 C566 92 532 78 508 100 C500 40 462 -20 398 -52Z" fill="#2446a3"/><g fill="#ffd95e"><path id="st" d="M0 -19 5 -6 19 -6 8 3 12 17 0 9 -12 17 -8 3 -19 -6 -5 -6Z" transform="translate(250 42)"/><use href="#st" transform="translate(110 -42) scale(.95)"/><use href="#st" transform="translate(190 60) scale(.9)"/></g><path d="M112 182 Q300 48 496 178" stroke="#f3f6ff" stroke-width="46" stroke-linecap="round" fill="none"/><circle id="pom" cx="598" cy="146" r="34" fill="#f3f6ff"/></g></g></svg><span class="z">z</span><span class="z">z</span><span class="z">z</span>`;

/* light of the day scene: h, sky centre, middle, edge, dock, bubble, page | gold night part sunX sunY moonX moonY rays pollen flies stars cap drowsy */
const K = [
[0,'#2f5da8','#12295a','#070f28','#081430','#1b4a7a','#0c1a3c',0,1,1,-160,980,338,268,0,0,1,1,1,.42],
[4.5,'#2f5da8','#12295a','#070f28','#081430','#1b4a7a','#0c1a3c',0,1,1,60,900,336,238,0,0,.8,1,1,.34],
[5.7,'#b9698a','#3d3f70','#0f2138','#0b1d2e','#1d5166','#332b52',.3,.6,.9,120,480,470,190,.1,.2,.3,.3,0,.2],
[6.6,'#ffb765','#8a7a52','#12402f','#0b3022','#0b6a45','#6b4a35',1,.0,.75,165,262,470,190,.8,1,0,0,0,0],
[8,'#f4d46c','#4d9a52','#0f4a2e','#0b3523','#05703f','#2c6b3c',.75,0,.55,190,205,470,190,1,1,0,0,0,0],
[10,'#5fae5c','#1d6a3c','#0b3a24','#0b2e1d','#036b3b','#1a5737',.25,0,.1,230,-40,470,300,.35,.4,0,0,0,0],
[11.5,'#1d6a45','#12482F','#0b2e1d','#0b2e1d','#036b3b','#12482F',0,0,0,260,-200,470,400,0,0,.25,0,0,0],
[16,'#1d6a45','#12482F','#0b2e1d','#0b2e1d','#036b3b','#12482F',0,0,0,400,-140,470,400,0,0,.25,0,0,0],
[18,'#ff9d57','#8a5a45','#1b3a2c','#12291f','#1a6045','#6f4032',.8,.1,.7,275,215,470,400,.45,.5,.2,0,0,0],
[19.4,'#e0688a','#5b3f74','#142243','#101d35','#25506c','#4a2f58',.3,.65,.95,335,720,470,390,0,.1,.7,.35,0,.12],
[20.5,'#4a5fae','#1f2c63','#0a1533','#09152f','#1e4a76','#162450',0,1,1,360,900,345,305,0,0,1,.9,0,.25],
[21.3,'#2f5da8','#12295a','#070f28','#081430','#1b4a7a','#0c1a3c',0,1,1,360,980,338,268,0,0,1,1,1,.42],
[24,'#2f5da8','#12295a','#070f28','#081430','#1b4a7a','#0c1a3c',0,1,1,360,980,338,268,0,0,1,1,1,.42]];
const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), KK = K.map(k => k.map(v => typeof v == 'string' ? hex(v) : v));
const mixA = (a, b, f) => a.map((v, i) => Math.round(lerp(v, b[i], f))), rgb = (a, o = 1) => `rgba(${a},${o})`;
const at = h => { h = (h % 24 + 24) % 24; let i = 0; while (KK[i + 1][0] < h) i++; const a = KK[i], b = KK[i + 1], f = smooth((h - a[0]) / (b[0] - a[0])); return a.map((v, j) => Array.isArray(v) ? mixA(v, b[j], f) : lerp(v, b[j], f)); };

/* ===== THE DAY =====
   The page opens at the local time of the visitor. From there the clock only ever runs forward:
   whoever arrives at 22:00 scrolls through the rest of the night into the next morning. */
const now = new Date, forced = /^#um-(\d\d)(\d\d)$/.exec(location.hash);
let startH = forced ? +forced[1] + forced[2] / 60 : now.getHours() + now.getMinutes() / 60, manual = null, manualY = 0;
const perches = all('[data-perch]').map(sec => { const sp = sec.querySelector('[data-spot]') || sec; return { sec, sp, phone: sp.classList.contains('phone'), front: 'front' in sp.dataset, base: +sec.dataset.time || 0 }; });
let hour, S, W = 1, H = 1, mobile = false, light = { x: 0, y: 0, w: 300 };
function times() { /* unwrapped hours, always rising */
  /* the hero keeps the live time of the visitor, the day with Luna always starts in the morning with the first scene (Chris 27.12) */
  perches.forEach((p, i) => p.t = i ? p.base : startH);
}
function layout() {
  W = innerWidth; H = innerHeight; mobile = W <= 820;
  const y0 = scrollY;
  all('.bubble').forEach(b => { b.style.width = ''; const r = document.createRange(); r.selectNodeContents(b); const st = getComputedStyle(b), w = Math.max(...[...r.getClientRects()].map(q => q.width)); b.style.width = Math.ceil(w + parseFloat(st.paddingLeft) * 2 + 10) + 'px'; });
  perches.forEach(p => {
    const r = p.sec.getBoundingClientRect(); p.top = r.top + y0; p.h = r.height;
    if (p.phone) { /* place on the screen where the picture shows her, tilt included */
      const st = getComputedStyle(p.sp), v = n => parseFloat(st.getPropertyValue(n)), w = p.sp.offsetWidth, h = p.sp.offsetHeight, a = v('--tilt') * Math.PI / 180;
      let ox = 0, oy = 0, e = p.sp; while (e) { ox += e.offsetLeft; oy += e.offsetTop; e = e.offsetParent; }
      const dx = (v('--cx') / 100 - .5) * w, dy = (v('--chin') / 100 - .5) * h; p.w = w * v('--lw') / 100;
      p.rot = v('--tilt'); p.x = ox + w / 2 + dx * Math.cos(a) - dy * Math.sin(a); p.y = oy + h / 2 + dx * Math.sin(a) + dy * Math.cos(a);
      p.focus = clamp(p.y - p.w * .9 + (h * (1 - v('--chin') / 100) + p.w * .9) / 2 - H / 2 , p.top, p.top + Math.max(0, p.h - H * .6));
    } else { const q = p.sp.getBoundingClientRect(); p.w = q.width; p.x = q.left + q.width / 2; p.y = q.bottom + y0; p.rot = 0; p.focus = p.top + (p.sec.id == 'verlass' ? p.h / 2 - H / 2 : 0); }
  });
  const n = perches.find(p => p.sec.id == 'nacht'), hold = n.sec.firstElementChild, sp = n.sp;
  n.x = W / 2; n.stick = sp.offsetTop + sp.offsetHeight; n.w = sp.offsetWidth; n.focus = n.top;
  const c = perches.at(-1), max = root.scrollHeight - H; c.focus = Math.min(c.top + (c.h - H) / 2, max - 4);
  const ft = document.querySelector('footer'); if (ft) footTop = ft.getBoundingClientRect().top + y0; shown = '';
  size();
}
const pose = (p, y) => { let py = p.y - y; if (p.stick) { const rel = clamp(y - p.top, 0, p.h - H); py = p.top + rel - y + p.stick; } return [p.x, py, p.w, p.rot]; };

/* sky */
const sky = $('sky').getContext('2d'), stars = $('stars'), sx = stars.getContext('2d');
let shown = '';
function paint(lx, ly) {
  const key = hour.toFixed(3) + blend.toFixed(3) + (lx | 0) + ',' + (ly | 0) + (scrollY + H > footTop); if (key == shown) return; shown = key;
  const [, a, b, c, d, bub, , gold, night] = S, px = lx / W * 96, py = ly / H * 64, g = sky.createRadialGradient(px, py, 0, px, py, mobile ? 62 : 58);
  g.addColorStop(0, rgb(a)); g.addColorStop(mobile ? .42 : .4, rgb(b)); g.addColorStop(1, rgb(c)); sky.fillStyle = g; sky.fillRect(0, 0, 96, 64);
  const st = root.style; st.setProperty('--bub', rgb(bub)); st.setProperty('--edge', rgb(c)); st.setProperty('--gold', gold.toFixed(3)); st.setProperty('--night', night.toFixed(3));
  const ec = '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
  /* the browser UI colour follows the page, so no lighter band shows under the footer on a phone (Chris 26.12) */
  const bg = scrollY + H > footTop ? '#04140f' : ec;
  if (bg != edgeC) { edgeC = bg; tc && tc.setAttribute('content', bg); }
  if (bg != pageC) st.backgroundColor = pageC = bg;
  lns.forEach(e => e.style.opacity = night); $('rg').style.opacity = gold; $('rm').style.opacity = night; $('cheek').style.opacity = .15 + gold * .5;
  const lc = rgb(mixA([212, 210, 255], [157, 164, 245], night)); lids.forEach(e => e.setAttribute('fill', lc));
  const m = Math.round(hour * 60) % 1440; $('clk').textContent = String(m / 60 | 0).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0');
  if (document.activeElement != $('t') || manual == null) $('t').value = m < 300 ? m + 1440 : m;
  const isN = night > .5; if (isN !== knob) { knob = isN; root.style.setProperty('--knob', `url("data:image/svg+xml,${encodeURIComponent(isN ? '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#2f57c4" stroke="#fff" stroke-width="2"/><path d="M19 7A9.500 9.500 0 1 0 25 20 8 8 0 0 1 19 7Z" fill="#fff3c4"/></svg>' : '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><g stroke="#ffd95e" stroke-width="3" stroke-linecap="round"><path d="M16 2v28M2 16h28M6 6l20 20M26 6 6 26"/></g><circle cx="16" cy="16" r="9.500" fill="#ffd95e" stroke="#fff" stroke-width="2"/></svg>')}")`); }
}
let knob = null, edgeC = '', pageC = '', footTop = 1e9;
const tc = document.querySelector('meta[name=theme-color]');
const R = s => { const x = Math.sin(s * 127.1) * 43758.5; return x - Math.floor(x); };
const ST = Array.from({ length: 170 }, (_, i) => [R(i), R(i + .3), .6 + R(i + .6) * 1.5, R(i + .9) * 6]), PA = Array.from({ length: 46 }, (_, i) => [R(i + 200), R(i + 300), R(i + 400) * 6, .6 + R(i + 500)]);
const spr = c => { const k = document.createElement('canvas'); k.width = k.height = 48; const x = k.getContext('2d'), g = x.createRadialGradient(24, 24, 1, 24, 24, 24); g.addColorStop(0, '#fff'); g.addColorStop(.16, c); g.addColorStop(.3, c + '77'); g.addColorStop(1, c + '00'); x.fillStyle = g; x.fillRect(0, 0, 48, 48); return k; }, sG = spr('#ffe27a'), sM = spr('#b9f56a');
function size() { const d = Math.min(devicePixelRatio || 1, 1.5), h = stars.clientHeight || H; stars.width = W * d; stars.height = h * d; sx.setTransform(d, 0, 0, d, 0, 0); }
let clean = false;
function draw(t, y) {
  const st = S[17], fl = S[16], po = S[15], n = mobile ? .5 : 1; if (st + fl + po < .02) { if (!clean) sx.clearRect(0, 0, W, H + 200); clean = true; return; } clean = false; sx.clearRect(0, 0, W, H + 200);
  if (st > .01) { sx.fillStyle = '#fff'; for (let i = 0; i < ST.length * n; i++) { const s = ST[i], sy = ((s[1] * H - y * .06) % H + H) % H; sx.globalAlpha = st * (.4 + .55 * Math.sin(t * 1.4 + s[3]) ** 2); sx.beginPath(); sx.arc(s[0] * W, sy, s[2], 0, 7); sx.fill(); }
    const q = t % 9; if (q < .9 && st > .8 && !still) { const k = q / .9, px = W * (.95 - k * .6), py = H * (.07 + k * .24); sx.globalAlpha = Math.sin(k * 3.14); const g = sx.createLinearGradient(px, py, px + 150, py - 62); g.addColorStop(0, '#fff'); g.addColorStop(1, '#fff0'); sx.strokeStyle = g; sx.lineWidth = 3; sx.beginPath(); sx.moveTo(px, py); sx.lineTo(px + 150, py - 62); sx.stroke(); } }
  PA.forEach((p, i) => { if (i > PA.length * n) return; const Y = ((p[1] * H - t * 16 * p[3] - y * .35) % H + H) % H, x = p[0] * W + Math.sin(t * .5 + p[2]) * 26, e = Math.min(1, Y / 90, (H - Y) / 90);
    if (po > .01) { const z = 17 * p[3]; sx.globalAlpha = clamp(po * e * .9); sx.drawImage(sG, x - z / 2, Y - z / 2, z, z); }
    if (fl > .01 && i % 2) { const z = 34 * p[3], X = x + Math.sin(t * .4 * p[3] + p[2]) * 60; sx.globalAlpha = clamp(fl * e * Math.max(0, Math.sin(t * 1.1 * p[3] + p[2] * 3))); sx.drawImage(sM, X - z / 2, Y - z / 2, z, z); } });
}

/* Luna lives */
const L = $('luna'), lids = all('.lid'), pus = all('.pu'), balls = all('.ball'), lns = all('.ln');
let talk = 0, giggle = 0, idle = 0, blink = 2, gx = 0, gy = 0, tx = 0, ty = 0, lid = 0, open = 0, cap = null, awake = 0, mx = null, my = null, box = [0, 0, 100, 0];
function luna(t, dt, sleepy) {
  if (talk > 0) talk -= dt; if (awake > 0) awake -= dt; idle += dt;
  const talking = talk > 0, nap = sleepy > .97 && awake <= 0;
  blink -= dt; if (blink < -.2) blink = 2.2 + Math.random() * 2.6; const bl = blink < 0 && !still ? 1 : 0;
  let want = awake > 0 || talking ? .05 : Math.max(S[19], sleepy); if (bl) want = 1; lid += (want - lid) * Math.min(1, dt * (bl || talking ? 26 : 5)); if (still) lid = want;
  if (mx != null && idle < 4) { tx = clamp((mx - box[0]) / (W * .3), -1, 1); ty = clamp((my - box[1] + box[2] * .45) / (H * .35), -1, 1); } else if (!still) { tx = Math.sin(t * .5) * .6; ty = Math.sin(t * .37) * .4; }
  const f = still ? 1 : Math.min(1, dt * 8); gx += (tx - gx) * f; gy += (ty - gy) * f;
  pus.forEach((e, i) => { const q = E[i]; e.setAttribute('transform', `translate(${gx > 0 ? gx * 15 : gx * (15 + q[4] * 1.5)} ${gy < 0 ? gy * 15 : gy * (15 - q[5] * 1.6)})`); });
  const l = clamp(lid); lids.forEach((e, i) => e.setAttribute('transform', `translate(0 ${E[i][2] * 2.1 * l - 10 * (1 - l)}) rotate(${(i ? 11 : -11) * Math.min(1, l * 4)} ${E[i][0]} ${E[i][1] - E[i][2]})`));
  $('lash').style.opacity = l > .86 ? 1 : 0; balls.forEach(e => e.style.opacity = l > .96 ? 0 : 1); pus.forEach(e => e.style.opacity = l > .96 ? 0 : 1);
  open += ((talking ? .25 + .75 * Math.abs(Math.sin(t * 9) * Math.sin(t * 5.3 + 1)) : 0) - open) * Math.min(1, dt * 22);
  $('mouth').style.opacity = talking ? 1 : 0; $('smile').style.opacity = talking ? 0 : 1; $('mouth').setAttribute('transform', `translate(205 378) rotate(-7) scale(1 ${.14 + open * .86})`);
  const br = still ? 0 : Math.sin(t * (nap ? 1.1 : 1.65)); giggle *= Math.exp(-dt * 4); const sq = still ? 0 : giggle * Math.cos(t * 22) * .1;
  const lean = still ? 0 : br * 1.6 + (nap ? 5 : 0);
  $('body').setAttribute('transform', `translate(309 ${561 - br * 7}) rotate(${lean}) scale(${1 + sq} ${1 - sq}) translate(-309 -561)`);
  $('hair').setAttribute('transform', `rotate(${-br * 5} 280 110)`);
  const cw = S[18] > .5 ? 1 : 0; cap = cap == null || still ? cw : cap + (cw - cap) * Math.min(1, dt * 5);
  $('cap').style.opacity = Math.min(1, cap * 2.5); $('cap').setAttribute('transform', `translate(0 ${-(1 - cap) * 190}) rotate(${(1 - cap) * -18 + br * 1.2} 300 170)`); $('pom').setAttribute('cy', 146 + br * 7);
  L.classList.toggle('zz', nap && l > .9 && !still);
}

/* 1 frame: where is the visitor, what time is it, where does she sit */
let last = 0, front = null, greet = '', pinned = null, lastTf = '';
function frame(n) {
  const t = n / 1000, real = Math.min(.4, t - last || .016), dt = Math.min(.05, real); last = t; const y = scrollY, N = perches.length;
  let i = 0; while (i < N - 1 && y >= perches[i + 1].focus) i++;
  const a = perches[i], b = perches[Math.min(N - 1, i + 1)], a1 = a.stick ? a.top + a.h - H : a.focus, f = b === a ? 0 : clamp((y - a1) / Math.max(1, b.focus - a1));
  if (manual != null && Math.abs(y - manualY) > H * .3) manual = null;
  /* a part has its own time of day before its first line is read */
  const q1 = clamp((y - perches[1].top + H * .95) / (H * .7)), in1 = still ? +(q1 > .5) : smooth(q1), day = in1 >= .5;
  let story = perches[1].t; for (let k = 2; k < N; k++) { const q = clamp((y - perches[k].top + H * .95) / (H * .7)); story += (perches[k].t - perches[k - 1].t) * (still ? +(q > .5) : smooth(q)); }
  let want = manual ?? (day ? story : perches[0].t);
  if (hour == null) hour = want;
  /* no race through the hours between the hero and the first scene: the clock steps, the light blends */
  if (day !== wasDay) { wasDay = day; root.classList.toggle('day', day); if (manual == null) hour = want; }
  while (want - hour > 12 && (manual != null || released)) hour += 24; while (hour - want > 12) hour -= 24;
  hour = still || Math.abs(want - hour) < .004 ? want : hour + (want - hour) * Math.min(1, real * 7); if (Math.abs(want - hour) < .05 && manual == null) released = false;
  S = at(hour); blend = manual == null && in1 > 0 && in1 < 1 ? in1 : -1;
  if (blend >= 0) { const s0 = at(perches[0].t), s1 = at(story); S = s0.map((v, j) => Array.isArray(v) ? mixA(v, s1[j], in1) : lerp(v, s1[j], in1)); }
  /* she leaves late and lands early, so she is with a scene as long as it is read */
  const j = smooth(clamp((f - (!mobile ? .36 : a.sec.id == 'verlass' ? .5 : .1)) / .3)), A = pose(a, y), B = pose(b, y);
  /* phone: she leaves when her screen is in the upper part of the display and lands when the next one comes in */
  const fly = mobile && !still && b !== a, ay = a.stick ? a.top + a.h - H + a.stick : a.y, by = b.stick ? b.top + b.stick : b.y, y1 = Math.min(by - H * .82, b.focus), y0 = Math.min(Math.max(a1, ay - H * .42), y1 - 60);
  const go = fly ? clamp((y - y0) / (y1 - y0)) : still ? +(f >= .5) : j;
  const p = A.map((v, k) => lerp(v, B[k], go)); if (fly) { const k = Math.sin(go * Math.PI); p[0] += k * (W - 46 - p[0]) * .94; p[2] *= 1 - .6 * k; p[3] += k * 10; }
  else if (!still) { const hop = Math.sin(go * Math.PI); p[1] -= hop * H * .1; p[3] += hop * 10 * Math.sign(B[0] - A[0] || 1); }
  box = p; const s = p[2] / 619;
  /* in the page, so the browser scrolls her with the scene; on the glass only while the night scene is pinned */
  const pin = !!a.stick && go == 0 && y > a.top && y < a.top + a.h - H, py = pin ? p[1] : Math.round((p[1] + y) * 100) / 100, tf = `translate3d(${p[0]}px,${py}px,0) rotate(${p[3]}deg) scale(${s}) translate(-309.500px,-561px)`;
  if (pin !== pinned) { pinned = pin; L.style.position = pin ? 'fixed' : 'absolute'; } if (tf != lastTf) L.style.transform = lastTf = tf;
  const fr = fly && !a.stick && go > .04 && go < .96 ? true : go < (mobile ? .04 : .5) ? a.front : go > (mobile ? .96 : .5) && b.front; if (fr !== front) { front = fr; L.classList.toggle('front', fr); L.parentNode.classList.toggle('front', fr); }
  const sleepSec = a.stick ? clamp((y - a.top) / ((a.h - H) * .6)) : a.sec.id == 'verlass' ? 1 - smooth(clamp((f - .35) / .3)) : 0, sleepy = hour % 24 > 20 || hour % 24 < 5 ? (a.stick && f > 0 ? 1 : sleepSec) : 0;
  root.classList.toggle('asleep', !!a.stick && f < .25 && sleepSec > .5); root.classList.toggle('moved', y > H * .5);
  /* sun and moon keep their place beside her, a little slower than she moves */
  const lx = p[0], ly = p[1] - p[2] * .45, k = still ? 1 : Math.min(1, real * 5); if (!light.on) light = { x: lx, y: ly, w: p[2], on: 1 }; light.x += (lx - light.x) * k; light.y += (ly - light.y) * k; light.w += (p[2] - light.w) * k;
  const u = clamp(light.w / 182, 1.1, 2.4), hero = clamp(1 - y / H * 2), M = p => p.phone ? [.8, -.42] : p.sec.id == 'verlass' ? [1, .05] : [.79, .2], ma = M(a), mb = M(b);
  const mdx = Math.min(lerp(ma[0], mb[0], go) * 182 * u, W - light.x - 36), mdy = (lerp(ma[1], mb[1], go) * 182 + (S[13] - 268)) * u - (mobile ? 128 * u * lerp(+!(a.phone || a.sec.id == 'verlass'), +!(b.phone || b.sec.id == 'verlass'), go) : 0);
  const sdx = (S[10] - 195) * u * (mobile ? 1 : 1 + 1.9 * lerp(+!a.phone, +!b.phone, go) * (S[10] > 195 ? 1 : clamp((S[11] - 225) / 90))), sdy = (S[11] - 232) * u * (mobile && S[11] > 232 ? 1 - .8 * hero : 1);
  $('sun').style.transform = `translate(${light.x + sdx}px,${light.y + sdy}px) scale(${u * .72})`; $('sun').style.opacity = (1 - lerp(+(a.sec.id == 'verlass'), +(b.sec.id == 'verlass'), go)) * smooth(clamp(S[9] * 4)) * (1 - smooth(clamp((S[8] - .65) / .3))) * (mobile ? 1 - .8 * smooth(clamp((sdy - 10) / 130)) : 1);
  $('moon').style.transform = `translate(${light.x + mdx}px,${light.y + mdy}px) scale(${u * .5})`; $('moon').style.opacity = smooth(clamp((S[8] - .35) / .45));
  $('rays').style.opacity = S[14]; $('rays').style.transform = `translate(${light.x}px,${light.y - H * .35}px) rotate(${still ? 0 : Math.sin(t * .25) * 4}deg)`;
  paint(light.x, light.y); draw(still ? 1.5 : t, y);
  const pt = S[9], w = still ? 0 : 1, away = clamp(y / H);
  const lf = (e, o, r, fx) => e.style.transform = `translateY(${-(26 * pt + 14 * away)}%) scale(${fx * (1 + .12 * pt)},${1 + .12 * pt}) rotate(${w * Math.sin(t * .7 + o) * r}deg)`;
  lf(tl, 0, .8, 1); lf(tr, 1.3, .8, -1); bl.style.transform = `translateY(${w * Math.sin(y * .002) * 5}%) rotate(${w * Math.sin(t * .8 + 1) * 1.6}deg)`; br.style.transform = `translateY(${w * Math.cos(y * .002) * 5}%) scaleX(-1) rotate(${w * Math.sin(t * .75 + 2) * 1.6}deg)`;
  dr.forEach((e, k) => { const [at, side, r] = DR[k], Y = (at * H - y * 1.25 * (perches.at(-1).focus / H > 12 ? .9 : 1)) + H * .2, on = Y > -H * .8 && Y < H * 1.1; e.style.visibility = on ? '' : 'hidden'; if (on) e.style.transform = `translate3d(${side ? W - e.offsetWidth * (mobile ? .5 : .84) : -e.offsetWidth * (mobile ? .5 : .16)}px,${Y}px,0) scaleX(${side ? -1 : 1}) rotate(${r}deg)`; });
  luna(still ? 1 : t, dt, sleepy);
  const h = (startH % 24 + 24) % 24, g = h >= 4.5 && h < 10.5 ? 'morgen' : h < 16.8 && h >= 10.5 ? 'tag' : h >= 16.8 && h < 21.5 ? 'abend' : 'nacht';
  if (g != greet) { greet = g; all('.greet').forEach(e => e.classList.toggle('on', e.dataset.when == g)); }
  requestAnimationFrame(frame);
}
const [tl, tr, bl, br] = ['.tl', '.tr', '.bl', '.br'].map(s => document.querySelector(s));
const dr = all('#drift .leaf');
let released = false, wasDay = null, blend = -1;

/* hands on */
const laugh = () => { idle = 0; awake = 3; giggle = 1; talk = 1.1; };
L.onclick = laugh;
addEventListener('click', e => { if (front || e.target.closest('a,button,input,.store')) return; const [x, y, w] = box; if (Math.hypot(e.clientX - x, e.clientY - (y - w * .43)) < w * .44) laugh(); });
addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; idle = 0; }, { passive: true });
$('t').oninput = e => { const v = e.target.value / 60; if (scrollY < H * .4) { startH = v % 24; times(); hour = hour == null ? v : hour; released = true; } else { manual = v; manualY = scrollY; released = true; } };
let jk = 0; ($('joke') || {}).onclick = () => { const [q, a] = JOKES[jk++ % JOKES.length], b = $('jokebub'); b.style.minHeight = b.offsetHeight + 'px'; b.classList.add('joking'); b.dataset.part = 'witz'; b.dataset.role = 'luna'; b.textContent = q; const em = document.createElement('em'); em.textContent = a; em.style.visibility = 'hidden'; b.append(em); talk = 1.6; idle = 0; clearTimeout(jt); jt = setTimeout(() => { em.style.visibility = ''; laugh(); }, still ? 0 : 1900); };
let jt;

times(); layout(); requestAnimationFrame(frame);
addEventListener('resize', layout); addEventListener('load', layout); document.fonts?.ready.then(layout); new ResizeObserver(layout).observe(document.body);
})();
