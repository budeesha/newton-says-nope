// ---------- a stormy night road, y=0. The car is cut open, center x=0, 820 long ----------
const INK = '#15120f', ME = { i: 1, lamp: 0, hair: '#3a241a', coat: '#d9482f', pants: '#2f4a78' };
const SKYY = -1750, ANT = [-262, -640], ROOF = [-240, -500];
const SHELL = [[-392, -92], [-412, -262], [-362, -300], [-292, -498], [92, -508], [250, -312], [388, -276], [412, -108], [392, -92]];
const RIGHT = [ANT, ROOF, [92, -512], [254, -314], [392, -278], [416, -104], [330, -90], [300, -10]], LEFT = [ANT, ROOF, [-294, -502], [-366, -302], [-416, -264], [-396, -90], [-330, -90], [-300, -10]];
// a jagged line through points; it changes 12 times a second
function jag(pts, t, amp, step = 60, seed = 0) { const f = Math.floor(t * 12) * 7 + seed, o = [pts[0]]; let c = 0; for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(d / step)); for (let k = 1; k <= n; k++) { const u = k / n, e = i === pts.length - 1 && k === n ? 0 : (rnd(f + c++) - .5) * 2 * amp; o.push([mix(a[0], b[0], u) - (b[1] - a[1]) / d * e, mix(a[1], b[1], u) + (b[0] - a[0]) / d * e]); } } return o; }
function glow(p, w, a = 1) { g.save(); g.globalAlpha = a; seg(p, 'rgba(255,214,60,.22)', w * 4.2); seg(p, '#ffd23c', w * 1.9); seg(p, '#fffbe6', w * .9); g.restore(); }
function bolt(x, y, t, w = 20, a = 1, from = SKYY) { if (a <= 0) return; const h = y - from, m = q => mix(x + 150 * Math.sin(q * 5.1), x, q), p = [[m(0), from], [m(.2) - 70, from + h * .2], [m(.42) + 80, from + h * .42], [m(.64) - 60, from + h * .64], [m(.82) + 50, from + h * .82], [x, y]]; for (const [i, dx, dy] of [[1, -230, 260], [2, 260, 240], [3, -210, 220]]) glow(jag([p[i], [p[i][0] + dx * .5, p[i][1] + dy * .4], [p[i][0] + dx, p[i][1] + dy]], t, 20, 60, i), w * .4, a * .8); glow(jag(p, t, 26, 80), w, a); }
// part of a line, from 0 to k of its length
function part(p, k) { let L = 0; const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); const all = d.reduce((a, b) => a + b); L = all * cl(k); const o = [p[0]]; for (let i = 0; i < d.length; i++) { if (L <= d[i]) { const u = L / d[i]; o.push([mix(p[i][0], p[i + 1][0], u), mix(p[i][1], p[i + 1][1], u)]); return o; } L -= d[i]; o.push(p[i + 1]); } return o; }
function current(t, k, w = 12) { if (k <= 0) return; for (const [i, P] of [RIGHT, LEFT].entries()) { glow(jag(part(P, k), t, 9, 42, i * 40), w); if (k >= 1) for (let q = 0; q < 6; q++) { const e = part(P, (t * .55 + q / 6) % 1), z = e[e.length - 1]; dot(z[0], z[1], 15, INK); dot(z[0], z[1], 11, '#fff'); } } if (k >= 1) for (const x of [-300, 300]) for (const s of [-1, 0, 1]) glow(jag([[x, 4], [x + s * 90, 60], [x + s * 170, 130]], t, 10, 40, x + s), 7); }
function storm(v, t, o = {}) {
  sky(v, '#101a3a', '#3f4f7d'); const sp = o.sp || 0;
  for (let i = 0; i < 14; i++) { const x = -2300 + i * 350 + rnd(i) * 80, h = 150 + rnd(i) * 130; path([[x - 330, 0], [x, -h], [x + 330, 0]]); fill('#232f56'); }
  for (let i = 0; i < 12; i++) { const L = 4200, x = ((i * 350 + rnd(i) * 120 - sp * .6) % L + L) % L - L / 2, h = 300 + rnd(i + .4) * 170; seg([[x, 0], [x, -120]], INK, 26); path([[x - 95, -6], [x, -h], [x + 95, -6]]); line(INK, 10); fill('#1f4a46'); }
  for (let i = 0; i < 26; i++) cloud(-2300 + i * 185, SKYY + 40 + rnd(i) * 120, 3.2 + rnd(i + .2) * 1.6, i % 2 ? '#2b3355' : '#39436b'); g.fillStyle = '#2b3355'; g.fillRect(v.x0 - 5, SKYY - 2600, v.x1 - v.x0 + 10, 2600);
  g.fillStyle = INK; g.fillRect(v.x0 - 5, -8, v.x1 - v.x0 + 10, 3000); g.fillStyle = '#454c5e'; g.fillRect(v.x0 - 5, 0, v.x1 - v.x0 + 10, 3000); g.fillStyle = '#5a6275'; g.fillRect(v.x0 - 5, 0, v.x1 - v.x0 + 10, 16);
  for (let i = -8; i < 9; i++) { const x = i * 300 - sp % 300; box(x, 215, 150, 16, 4, '#8b8d84'); }
  for (let i = 0; i < 9; i++) { const x = -1400 + i * 340; g.beginPath(); g.ellipse(((x - sp) % 3060 + 4590) % 3060 - 1530, 80 + rnd(i) * 30, 90, 11, 0, 0, 7); fill('rgba(170,200,255,.28)'); }
}
function rain(v, t, sp = 0) { for (let i = 0; i < 90; i++) { const H0 = v.y1 - v.y0 + 200, q = (t * (1.5 + rnd(i) * .5) + rnd(i + .3)) % 1, x = v.x0 + rnd(i + .6) * (v.x1 - v.x0 + 200), y = v.y0 - 100 + q * H0; if (y < 10) seg([[x, y], [x - 12 - sp * .02, y + 46]], 'rgba(190,215,255,.42)', 4); } }
function wheel(x, t, o = {}) { const a = o.a || 0, f = o.flat || 0; g.save(); g.translate(x, -86 + f * 30); g.scale(1 + f * .1, 1 - f * .35); dot(0, 0, 92, INK); dot(0, 0, 84, '#33363f'); for (let i = 0; i < 14; i++) { const q = a + i / 14 * 2 * PI; seg([[Math.cos(q) * 72, Math.sin(q) * 72], [Math.cos(q) * 82, Math.sin(q) * 82]], INK, 8); } dot(0, 0, 52, INK); dot(0, 0, 45, '#cfd8e2'); for (let i = 0; i < 5; i++) { const q = a + i / 5 * 2 * PI; seg([[0, 0], [Math.cos(q) * 40, Math.sin(q) * 40]], '#6d7788', 12); } dot(0, 0, 14, INK); g.restore(); if (f) { for (const [d, r] of [[-70, .5], [60, -.4], [96, .2]]) { g.save(); g.translate(x + d, -10); g.rotate(r); box(-26, -9, 52, 18, 7, '#26282e'); g.restore(); } } }
// o: a wheel angle, soft cloth roof, win 0 open to 1 closed, glass 0 broken, melt 0..1, flat 0..1, hero options, hot: shell color
function car(t, o = {}) {
  const c = o.color || '#2f8fd6', win = o.win ?? 1;
  g.save(); path(SHELL); g.clip(); g.fillStyle = '#e9d9ba'; g.fillRect(-500, -600, 1000, 600);
  path([[-330, -308], [-268, -476], [78, -484], [220, -308]]); fill('#51648f'); path([[-330, -308], [-268, -476], [78, -484], [220, -308]]); for (let i = 0; i < 12; i++) { const q = (t * 1.6 + rnd(i)) % 1, x = -330 + rnd(i + .4) * 560; seg([[x, -500 + q * 200], [x - 8, -474 + q * 200]], 'rgba(200,222,255,.5)', 4); }
  if (win < 1) { g.fillStyle = '#26345c'; g.fillRect(-104, -500, 170, 190); } if (win > 0 && o.showwin) { g.fillStyle = 'rgba(160,225,255,.55)'; g.fillRect(-104, -310 - 180 * win, 170, 180 * win); box(-104, -314 - 180 * win, 170, 12, 4, '#dff6ff'); }
  g.fillStyle = INK; g.fillRect(-420, -314, 660, 9); for (const x of [-112, 70]) { g.fillStyle = INK; g.fillRect(x - 11, -520, 22, 210); g.fillStyle = '#cdbb98'; g.fillRect(x - 6, -520, 12, 210); }
  path([[214, -314], [420, -314], [420, -80], [250, -80], [250, -200]]); fill('#5d6675'); line(INK, 8); box(276, -240, 96, 92, 10, INK); box(284, -232, 80, 76, 8, '#98a3b3'); for (let i = 0; i < 3; i++) box(294, -222 + i * 22, 60, 9, 3, '#5d6675');
  g.fillStyle = INK; g.fillRect(-420, -132, 840, 60); g.fillStyle = '#6b5a48'; g.fillRect(-420, -124, 840, 60); g.restore();
  // seats: the back one empty, the front one with the hero
  for (const x of [-268, -72]) { g.save(); g.translate(x, -150); g.rotate(-.12); box(-34, -196, 54, 206, 20, INK); box(-27, -189, 40, 192, 15, '#7a4b35'); g.restore(); box(x - 38, -176, 150, 46, 18, INK); box(x - 31, -169, 136, 32, 13, '#935c41'); }
  path([[232, -300], [176, -286], [196, -238], [250, -214]]); fill('#4a4038'); line(INK, 7); person(-34, -172, 'sit', { ...ME, t, s: 1.24, h1: [96, -92], h2: [101, -108], ...o.me }); seg([[180, -262], [122, -290]], INK, 14); seg([[104, -338], [140, -246]], INK, 21); seg([[104, -338], [140, -246]], '#5a6170', 10);
  // the shell
  const S = SHELL, cl0 = o.hot || c, metal = p => { seg(p, INK, 44); }, paint = p => { seg(p, cl0, 30); };
  const roof = [S[3], S[4]], low = [S[5], S[6], S[7], [330, -92], [-330, -92], S[0], S[1], S[2]]; metal(low); if (!o.soft) metal(roof); const gl = [[S[4], S[5]], [S[2], S[3]]];
  gl.forEach((p, i) => { seg(p, INK, 26); if (i && o.glass === 0) { seg(p, '#26345c', 14); } else seg(p, '#bfeaff', 14); }); if (!o.soft) paint(roof); paint(low);
  if (o.soft) { const p = [[-372, -306], [-300, -486], [-230, -520], [-60, -532], [98, -508]]; seg(p, INK, 40); seg(p, '#8a5a36', 27); g.setLineDash([12, 16]); g.lineCap = 'butt'; path(p, 0); line('#e8c99a', 4); g.setLineDash([]); }
  box(396, -258, 30, 46, 10, INK); box(400, -252, 22, 34, 8, '#fff3b0'); box(-428, -254, 26, 46, 8, INK); box(-424, -248, 18, 34, 6, '#ff5a40'); box(-440, -122, 60, 34, 12, INK); box(384, -122, 60, 34, 12, INK);
  if (!o.soft) { const m = o.melt || 0, tip = [mix(ANT[0], ANT[0] - 62, m), mix(ANT[1], -566, m)], mid = [-251, mix(-572, -590, m)]; seg([ROOF, mid, tip], INK, 18); seg([ROOF, mid, tip], m > 0 ? '#ff7a3c' : '#cfd8e2', 9); if (m > 0) for (let i = 0; i < 4; i++) { const q = (t * 1.1 + i / 4) % 1; dot(tip[0] - 4 + i * 3, tip[1] + q * q * 210, 9 * (1 - q * .5), '#ff9a3c'); } }
  wheel(-300, t, { a: o.a, flat: o.flat }); wheel(300, t, { a: o.a });
}
const cross = (x, y, r, a) => { if (a <= 0) return; const k = r * ease(a); for (const [c, w] of [[INK, r * .62], ['#ff5a40', r * .38]]) { seg([[x - k, y - k], [x + k, y + k]], c, w); seg([[x + k, y - k], [x - k, y + k]], c, w); } };
const flash = (v, q) => { if (q > 0 && q < .6) { g.fillStyle = `rgba(255,250,225,${.62 * Math.exp(-q * 9)})`; g.fillRect(v.x0 - 5, v.y0 - 5, v.x1 - v.x0 + 10, v.y1 - v.y0 + 10); } };
function sparksAt(x, y, q, n = 22, k = 1) { if (q < 0 || q > .9) return; for (let i = 0; i < n; i++) { const a = -PI * rnd(i), sp = (180 + 420 * rnd(i + .4)) * k, X = x + Math.cos(a) * sp * q, Y = y + Math.sin(a) * sp * q + 700 * q * q; if (Y < 12) seg([[X, Y], [X - Math.cos(a) * 22, Y - Math.sin(a) * 22]], rnd(i + .7) > .5 ? '#ffd23c' : '#ff9a3c', 8 * (1 - q)); } }
// ---------- story ----------
function scene(t) {
  const s = cur(t), n = s.name, u = cl((t - s.at) / (s.len + .2)), A = (w, k) => at(n, w, k); let cam = C(0, -300, 1), shake = 0, act = () => { }, top = () => { };
  if (n === 'hook') {
    const k = A('hits') - .1, r = A('are') - .1, sp = Math.min(t, k) * 900 + (t > k ? 260 * (1 - Math.exp(-(t - k) * 3)) : 0); cam = cm(cm(C(20, -330, 1.55), C(20, -330, 1.42), cl(t / k)), cm(C(0, -470, 1.02), C(0, -400, 1.2), ramp(t, r, r + .8)), ramp(t, k - .25, k + .15)); shake = t > k ? 24 * Math.exp(-(t - k) * 3) : 3;
    act = v => { storm(v, t, { sp }); bolt(330, -150, t, 10, cl((.9 - t) * 4), -900); rain(v, t, 900); car(t, { a: sp / 86, me: { worry: 1 } }); if (t > k) { bolt(ANT[0], ANT[1], t, 24, t < k + 1.6 ? 1 : cl(1 - (t - k - 1.6) * 3)); sparksAt(ANT[0], ANT[1] + 20, t - k); flash(v, t - k); } };
    top = () => { big('LIGHTNING...', 230, 140, '#ffd23c', pop(t, -1, k)); big('HITS YOUR CAR!', 230, 124, '#ff5a40', pop(t, k, r)); big('ARE YOU SAFE?', 230, 134, '#fff', pop(t, r)); };
  }
  if (n === 'bolt') {
    const k = A('three') - .15, f = A('five') - .35, h = A('five') + .1, q = ramp(t, h, h + .6); cam = cm(C(0, -760, .82), C(0, -640, .9), u);
    act = v => { storm(v, t); rain(v, t); car(t); bolt(ANT[0], ANT[1], t, 30); if (t > f) { g.fillStyle = `rgba(8,12,34,${.8 * ramp(t, f, f + .3)})`; g.fillRect(v.x0 - 5, v.y0 - 5, v.x1 - v.x0 + 10, v.y1 - v.y0 + 10); } };
    top = () => { big('300,000,000', 215, 150, '#ffd23c', pop(t, k, f)); big('VOLTS', 365, 150, '#fff', pop(t, A('volts') - .15, f)); big('5x HOTTER', 215, 160, '#ff5a40', pop(t, h - .1));
      const a = ramp(t, f, f + .3); if (a > 0) { g.save(); g.globalAlpha = a; for (const [x, H1, c, i] of [[300, 176, '#ff9a3c', 0], [760, 880, '#ffd23c', 1]]) { const hh = H1 * (i ? mix(.2, 1, q) : 1); box(x - 78, 1230 - hh - 8, 156, hh + 16, 26, INK); box(x - 68, 1230 - hh, 136, hh, 20, c); } dot(300, 930 + 6 * Math.sin(t * 3), 98, INK); for (let i = 0; i < 12; i++) { const e = i * PI / 6 + t * .5, y = 930 + 6 * Math.sin(t * 3); seg([[300 + Math.cos(e) * 112, y + Math.sin(e) * 112], [300 + Math.cos(e) * 140, y + Math.sin(e) * 140]], '#ffd23c', 12); } dot(300, 930 + 6 * Math.sin(t * 3), 88, '#ffc23c'); glow(jag([[790, 1230 - 880 * mix(.2, 1, q) + 60], [720, 1000], [800, 960], [750, 1180]].map(p => [p[0], Math.max(p[1], 1230 - 880 * mix(.2, 1, q) + 40)]), t, 10, 60), 14); g.restore(); pill(300, 1300, "SUN'S SURFACE", { size: 44, a }); pill(760, 1300, 'LIGHTNING', { size: 44, a, bg: '#ffd23c' }); } };
  }
  if (n === 'tires') {
    const k = A('nope') - .08, m = A('the', 1) - .1, w = A('miles') - .15, i = A('a') - .1; const near = cm(C(-250, -190, 1.9), C(-262, -170, 2.15), cl((t - s.at) / 2));
    cam = t < m ? near : cm(cm(near, C(-120, -900, .6), ramp(t, m, m + .55)), C(-280, -130, 2.3), ramp(t, i - .1, i + .45)); shake = t > k && t < m ? 12 * Math.exp(-(t - k) * 4) : 0; const on = t > m;
    act = v => { storm(v, t); if (on && t < i + .3) bolt(ANT[0], ANT[1], t, 40); rain(v, t); car(t, { a: 0 }); if (t > i) { current(t, 1, 12); glow(jag([[-330, -170], [-315, -86], [-300, -4]], t, 14, 34), 20); arrow([-438, -92], [-438, 0], '#fff', 12, 1); } if (t < k) for (const q of [0, .5]) { const z = (t * .9 + q) % 1; g.beginPath(); g.arc(-300, -86, 96 + z * 70, 0, 7); line(`rgba(125,220,122,${1 - z})`, 10); } cross(-300, -86, 78, t > k && t < m + .2 ? cl((t - k) / .12) : 0); if (t > w && t < i) arrow([330, -40], [330, SKYY + 180], '#fff', 26, 1); };
    top = () => { big('RUBBER TIRES?', 230, 128, '#fff', pop(t, s.at + .1, k)); big('NOPE!', 240, 210, '#ff5a40', pop(t, k, m)); big('MILES OF AIR', 230, 140, '#8fe3ff', pop(t, w, i)); big('INCHES OF RUBBER', 230, 110, '#ffd23c', pop(t, A('inches') - .15)); };
  }
  if (n === 'cage') {
    const e = A('electricity') - .1, k = ramp(t, e, A('ground')), o = A('outside') - .15, G = A('ground') - .15; cam = cm(cm(C(0, -290, 1.15), C(0, -330, 1.24), ramp(t, s.at, e)), C(0, -230, 1.12), ramp(t, G - .4, G + .3)); shake = t > e ? 3 : 0;
    act = v => { storm(v, t); if (t > e) bolt(ANT[0], ANT[1], t, 22); rain(v, t); car(t, { hot: t < e ? (Math.sin(t * 12) > 0 ? '#8fe3ff' : '#2f8fd6') : 0, me: { h1: [40, -40], h2: [52, -44] } }); current(t, k); if (t > G) for (const x of [-300, 300]) arrow([x, 40 + 8 * Math.sin(t * 9)], [x, 190 + 8 * Math.sin(t * 9)], '#ffd23c', 20); };
    top = () => { big("IT'S THE METAL!", 230, 122, '#8fe3ff', pop(t, s.at + .05, o)); big('AROUND YOU', 230, 150, '#ffd23c', pop(t, o, G)); big('INTO THE GROUND', 230, 114, '#ffd23c', pop(t, G)); };
  }
  if (n === 'inside') {
    const k = A('cage') - .15, c = A('inside') - .1; cam = cm(C(-40, -330, 1.25), C(-20, -325, 1.85), ramp(t, k, c + .3));
    act = v => { storm(v, t); bolt(ANT[0], ANT[1], t, 20); rain(v, t); car(t, { me: { h1: [36, -38], h2: t > c ? [92, -150 + 10 * Math.sin(t * 8)] : [50, -42] } }); current(t, 1, 11); const a = cl((t - k) / .3) * (1 - .75 * ramp(t, c, c + .4)); if (a > 0) { g.save(); g.globalAlpha = a; path(SHELL); g.clip(); for (let x = -380; x < 400; x += 66) { seg([[x, -520], [x, -90]], INK, 15); seg([[x, -520], [x, -90]], '#dfe8f2', 8); } g.restore(); } };
    top = () => { big('A METAL CAGE', 230, 134, '#fff', pop(t, k, c)); big('CALM INSIDE', 230, 146, '#7ddc7a', pop(t, c)); };
  }
  if (n === 'damage') {
    const m = A('melt') - .12, b = A('shatter') - .12, f = A('destroy') - .1; cam = cm(cm(cm(C(-60, -330, 1.15), C(-240, -520, 1.75), ramp(t, m - .5, m)), C(-300, -400, 1.75), ramp(t, b - .3, b)), C(-280, -170, 2), ramp(t, f - .3, f)); shake = Math.max(...[m, b, f].map(q => t > q ? 16 * Math.exp(-(t - q) * 5) : 0));
    act = v => { storm(v, t); if (t < m + .7) bolt(ANT[0], ANT[1], t, 20); rain(v, t); car(t, { melt: ramp(t, m, m + .5), glass: t > b ? 0 : 1, flat: ramp(t, f, f + .15), me: { worry: 1, h1: [36, -38], h2: [50, -42] } }); sparksAt(ANT[0], ANT[1] + 40, t - m); if (t > b) { const q = t - b; for (let i = 0; i < 26; i++) { const w = rnd(i), x = -362 + 70 * w - (120 + 200 * rnd(i + .3)) * Math.min(q, 1.1), y = Math.min(-6 + rnd(i + .8) * 30, -300 - 190 * w + (rnd(i + .5) - .6) * 260 * q + 640 * q * q), r = 13 + 12 * rnd(i + .6), a = q * 5 * (rnd(i + .2) - .5) + i; path([0, 2.2, 4.1].map(z => [x + Math.cos(a + z) * r, y + Math.sin(a + z) * r])); fill('#bfeaff'); line(INK, 4); } if (q < .25) star(-330, -395, 85 * cl(q / .08)); } if (t > f && t < f + .4) star(-300, -80, 120 * cl((t - f) / .08)); sparksAt(-300, -60, t - f, 18, .8); for (let i = 0; t > f && i < 7; i++) { const q = (t - f) * .8 + i * .08; if (q < 1) dot(-300 - 90 * q + i * 16, -110 - 170 * q, 22 + 34 * q, `rgba(120,125,140,${.5 * (1 - q)})`); } };
    top = () => { big('YOUR CAR? OUCH', 230, 118, '#fff', pop(t, s.at + .1, m)); big('MELTED ANTENNA', 230, 116, '#ff9a3c', pop(t, m, b)); big('BROKEN WINDOW', 230, 118, '#8fe3ff', pop(t, b, f)); big('DEAD TIRE', 230, 160, '#ff5a40', pop(t, f)); };
  }
  if (n === 'rules') {
    const w = A('windows') - .3, d = A('and') - .05, k = A('touch') - .1; cam = cm(C(-10, -350, 1.75), C(60, -320, 1.95), ramp(t, d, k));
    act = v => { storm(v, t); rain(v, t); const q = ramp(t, w, w + .6), h = ramp(t, k + .1, k + .5); car(t, { showwin: 1, win: q, me: { h1: [mix(96, 34, h), mix(-92, -36, h)], h2: [mix(101, 50, h), mix(-108, -40, h)] } }); if (t > w && t < d + .3) arrow([-150, -330], [-150, -470], '#7ddc7a', 15); cross(126, -292, 46, cl((t - k) / .15)); };
    top = () => { big('WINDOWS CLOSED', 230, 116, '#7ddc7a', pop(t, w, k)); big("DON'T TOUCH METAL", 230, 104, '#ff5a40', pop(t, k)); };
  }
  if (n === 'soft') {
    const k = A('cloth') - .12, w = A('wont') - .12; cam = cm(C(0, -350, 1.12), C(-60, -390, 1.42), ramp(t, k - .2, k + .5)); shake = t > w ? 10 * Math.exp(-(t - w) * 4) : 0;
    act = v => { storm(v, t); bolt(-640, -20, t, 12, Math.sin(t * 5) > .55 ? .9 : 0); rain(v, t); car(t, { soft: 1, color: '#5a9c6a', me: { worry: 1, h1: [36, -38], h2: t > k ? [84, -172 + 5 * Math.sin(t * 10)] : [50, -42] } }); cross(200, -560, 62, cl((t - w) / .15)); };
    top = () => { big('CONVERTIBLE?', 230, 134, '#fff', pop(t, s.at + .1, k)); big('CLOTH = NO CAGE', 230, 112, '#ffd23c', pop(t, k, w)); big('NOT SAFE!', 230, 164, '#ff5a40', pop(t, w)); if (t > k) tag(-70, -590, 'CLOTH ROOF', { a: pop(t, k, 1e9), size: 46, bg: '#e8c99a' }); };
  }
  if (n === 'end') {
    const k = A('yep') - .08; cam = cm(C(0, -350, 1.05), C(-10, -330, 1.3), u); shake = t > k ? 12 * Math.exp(-(t - k) * 4) : 0;
    act = v => { storm(v, t); bolt(ANT[0], ANT[1], t, 22); rain(v, t); car(t, { me: { h1: [36, -38], h2: t > k ? [92, -158 + 12 * Math.sin(t * 9)] : [50, -42] } }); current(t, 1, 11); };
    top = () => { big('SAFE INSIDE?', 215, 130, '#fff', pop(t, s.at)); big('YEP!', 395, 190, '#7ddc7a', pop(t, k)); };
  }
  return { cam, shake, act, top };
}
