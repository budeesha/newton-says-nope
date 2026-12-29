// ---------- an indoor pool cut open from the side. The surface is y=0, the floor y=BOT, the left wall x=0 ----------
const INK = '#15120f', RED = '#d9482f', BOT = 470, ME = { i: 1, lamp: 0, hair: '#3a241a', coat: RED, pants: '#2f4a78' };
const WATER = ['#3f9fe0', '#2467ad'], SYRUP = ['#d98a1c', '#8a4310'], GOO = ['#a5d04a', '#5c8f2a'];
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), blend = (a, b, u) => { const p = hex(a), q = hex(b); return `#${p.map((z, i) => Math.round(mix(z, q[i], cl(u))).toString(16).padStart(2, '0')).join('')}`; };
const rgba = (c, a) => `rgba(${hex(c).join(',')},${a})`;
function hall(v) {
  sky(v, '#cfe9ee', '#f4ead2'); g.fillStyle = '#e3d6b8'; g.fillRect(v.x0 - 5, -150, v.x1 - v.x0 + 10, 160);
  for (let i = Math.floor(v.x0 / 520) - 1; i < v.x1 / 520 + 1; i++) { const x = i * 520; box(x + 60, -820, 330, 460, 30, INK); box(x + 72, -808, 306, 436, 22, '#8fd0f0'); path([[x + 110, -390], [x + 210, -790], [x + 260, -790], [x + 160, -390]]); fill('rgba(255,255,255,.35)'); g.fillStyle = INK; g.fillRect(x + 219, -808, 12, 436); }
  for (let i = Math.floor(v.x0 / 80) - 1; i < v.x1 / 80 + 1; i++) { g.fillStyle = 'rgba(120,95,60,.22)'; g.fillRect(i * 80, -150, 4, 160); } g.fillStyle = INK; g.fillRect(v.x0 - 5, -156, v.x1 - v.x0 + 10, 9);
}
// the solid parts and the back wall of the pool
function basin(v, col, len = 2600) {
  g.fillStyle = '#8d8578'; g.fillRect(v.x0 - 5, -26, v.x1 - v.x0 + 10, 3000); for (let i = 0; i < 90; i++) dot(v.x0 + rnd(i) * (v.x1 - v.x0), BOT + 90 + rnd(i + .3) * 900, 7 + 9 * rnd(i + .6), i % 2 ? '#7a7266' : '#a39a8b');
  g.fillStyle = INK; g.fillRect(-14, -34, len + 28, BOT + 62); g.fillStyle = '#f2f7f8'; g.fillRect(-4, -34, len + 8, BOT + 52); g.fillStyle = '#dfeef2'; g.fillRect(14, -34, len - 28, BOT + 34);
  for (let x = 14; x < len; x += 72) { if (x > v.x0 - 80 && x < v.x1 + 80) { g.fillStyle = '#b5d3dc'; g.fillRect(x, -26, 4, BOT + 26); } } for (let y = 40; y < BOT; y += 72) { g.fillStyle = '#b5d3dc'; g.fillRect(14, y, len - 28, 4); }
  for (const [a, b] of [[v.x0 - 5, 0], [len, v.x1 + 5]]) if (b > a) { g.fillStyle = INK; g.fillRect(a, -46, b - a, 34); g.fillStyle = '#5fb3c4'; g.fillRect(a, -38, b - a, 18); }
}
const wave = (x, t, th) => Math.sin(x * .014 + t * (th ? 1.2 : 2.6)) * (th ? 6 : 8) + Math.sin(x * .031 - t * (th ? .8 : 3.4)) * (th ? 3 : 5);
function liquid(v, t, c, o = {}) {
  const th = o.thick, len = o.len || 2600, a = Math.max(14, v.x0 - 20), b = Math.min(len - 14, v.x1 + 20), p = []; for (let x = a; x <= b + 19; x += 20) { const X = Math.min(x, b), d = o.dip ? Math.abs(X - o.dip[0]) : 1e9; p.push([X, wave(X, t, th) + (d < 260 ? o.dip[1] * Math.cos(d / 260 * PI / 2) : 0)]); }
  const q = g.createLinearGradient(0, 0, 0, BOT); q.addColorStop(0, rgba(c[0], .62)); q.addColorStop(1, rgba(c[1], .9)); path([...p, [b, BOT], [a, BOT]]); fill(q); seg(p, INK, 14); seg(p, blend(c[0], '#ffffff', .45), 7);
  for (let i = 0; i < 16; i++) { const x = ((i * 190 + 60 * Math.sin(i)) % len), y = 70 + rnd(i) * 360, w = 50 + 60 * rnd(i + .4); if (x > a && x + w < b) seg([[x, y + 4 * Math.sin(t * 2 + i)], [x + w, y + 4 * Math.sin(t * 2 + i + 1)]], 'rgba(255,255,255,.22)', 7); }
}
function eyes(hx, hy, m) { for (const d of [5, 22]) { dot(hx + d, hy - 5, 9.5, INK); dot(hx + d, hy - 5, 7.6, '#fff'); dot(hx + d + 2, hy - 4, m === 'scared' ? 2.8 : 4, INK); } if (m === 'scared') { g.beginPath(); g.ellipse(hx + 14, hy + 16, 6, 8, 0, 0, 7); fill('#5a1f1a'); line(INK, 2.5); } else { g.beginPath(); g.arc(hx + 13, hy + 8, 10, .15, PI - .15); g.closePath(); fill('#fff'); line(INK, 3); } }
// front crawl to the right. x, y: middle of the body
function swimmer(x, y, t, o = {}) {
  const s = o.s || 1, w = o.w || 6, a = t * w, c = o.coat || RED, sk = o.skin || '#e9b48c', L = o.snake ? 330 : 0, fur = o.gorilla || 0;
  g.save(); g.translate(x, y); g.scale(s, s); g.rotate(o.rot ?? -.05);
  const arm = (q, dark) => { const S = [52, 0], R = 104 * (1 + .25 * fur), h = [S[0] + Math.cos(q) * R, S[1] + Math.sin(q) * R], e = [S[0] + Math.cos(q - .45) * R * .55, S[1] + Math.sin(q - .45) * R * .55], W = 24 + 36 * fur, col = fur > .5 ? (dark ? '#2a2422' : '#3d3531') : (dark ? shade(c, -.25) : c); seg([S, e, h], INK, W + 9); seg([S, e, h], col, W); if (fur > .5) { for (let i = 0; i < 9; i++) { const u = i / 8, X = u < .5 ? mix(S[0], e[0], u * 2) : mix(e[0], h[0], u * 2 - 1), Y = u < .5 ? mix(S[1], e[1], u * 2) : mix(e[1], h[1], u * 2 - 1); seg([[X, Y], [X - 9, Y + 12]], '#5d524c', 5); } } dot(h[0], h[1], 15 + 14 * fur, INK); dot(h[0], h[1], 11 + 13 * fur, fur > .5 ? '#6b5f58' : sk); return h; };
  arm(a + PI, 1);
  if (!L) for (const d of [0, 1]) { const k = Math.sin(t * w * 2.2 + d * PI) * 22, m = [-128, 4 + k * .5], f = [-196, 4 + k]; seg([[-62, 4], m, f], INK, 35); seg([[-62, 4], m], d ? '#2f4a78' : shade('#2f4a78', -.2), 27); seg([m, f], sk, 21); path([[f[0] + 6, f[1] - 9], [f[0] - 34, f[1] + 3], [f[0] + 6, f[1] + 11]]); fill(sk); line(INK, 4); }
  if (L) { const p = []; for (let i = 0; i <= 26; i++) p.push([50 - i / 26 * (120 + L), Math.sin(i * .42 - t * 7) * i * 1.35]); const n = p.length; for (let i = n - 1; i > 0; i--) seg([p[i], p[i - 1]], INK, 68 - i * 1.9); for (let i = n - 1; i > 0; i--) seg([p[i], p[i - 1]], i % 4 < 2 ? '#5fae4c' : '#d8c24a', 58 - i * 1.9); }
  else { seg([[-58, 2], [50, 0]], INK, 66); seg([[-58, 2], [50, 0]], c, 57); seg([[-66, 2], [-52, 2]], '#2f4a78', 57); }
  dot(104, -18, 36, INK); dot(104, -18, 32, sk); g.beginPath(); g.arc(101, -23, 36, PI * .8, -.3); g.quadraticCurveTo(108, -34, 84, -18); g.quadraticCurveTo(78, -2, 74, 2); g.closePath(); fill(o.hair || '#3a241a'); line(INK, 4); seg([[78, -22], [134, -22]], INK, 8); g.beginPath(); g.ellipse(121, -21, 14, 11, 0, 0, 7); fill('#8fe3ff'); line(INK, 5); dot(125, -20, 4.5, INK); if (o.happy === 0) seg([[116, 3], [128, 2]], '#5a2f25', 5); else { g.beginPath(); g.arc(120, -4, 9, .1, PI - .2); line('#5a2f25', 5); }
  const h = arm(a, 0); g.restore(); return [x + h[0] * s, y + h[1] * s];
}
function splash(x, t, c, k = 1, n = 9) { for (let i = 0; i < n; i++) { const q = (t * 1.5 + rnd(i)) % 1, d = (rnd(i + .4) - .5) * 190 * k, X = x + d * (1 + q), Y = -150 * k * rnd(i + .2) * 4 * q * (1 - q); dot(X, Y, 13 * (1 - q * .5), INK); dot(X, Y, 9 * (1 - q * .5), c); } }
function burst(x, q, c, n = 34) { if (q < 0 || q > 1.3) return; for (let i = 0; i < n; i++) { const vx = (rnd(i) - .5) * 900, vy = -500 - 700 * rnd(i + .4), X = x + vx * q, Y = vy * q + 1500 * q * q; if (Y < 20) { dot(X, Y, 21 * (1 - .4 * q), INK); dot(X, Y, 16 * (1 - .4 * q), c); } } }
// Newton with a wig, y: under the feet
function newton(x, y, t, o = {}) {
  g.save(); g.translate(x, y); g.scale(o.s || 1, o.s || 1); person(0, 0, 'stand', { i: 1, lamp: 0, hair: '#d8d2c8', coat: '#6a3f7a', pants: '#4a3a2c', t, dir: 1, h1: o.h1, h2: o.h2 }); const b = Math.sin(t * 2 + 1.7) * 2, hy = -298 + b;
  path([[-10, -262 + b], [30, -262 + b], [34, -222], [10, -204], [-12, -222]]); fill('#fff'); line(INK, 4); for (let i = 0; i < 2; i++) seg([[-4, -246 + i * 16], [26, -246 + i * 16]], '#c9c9c9', 4);
  for (const [a, c, r] of [[-26, -20, 20], [-34, 6, 20], [-34, 32, 20], [-28, 56, 17], [-10, -36, 22], [12, -40, 20], [28, -30, 14]]) { dot(6 + a, hy + c, r + 4, INK); } for (const [a, c, r] of [[-26, -20, 20], [-34, 6, 20], [-34, 32, 20], [-28, 56, 17], [-10, -36, 22], [12, -40, 20], [28, -30, 14]]) { dot(6 + a, hy + c, r, '#e4ded2'); g.beginPath(); g.arc(6 + a, hy + c, r * .55, 0, 4.4); line('#a89f90', 3.5); }
  eyes(6, hy, o.mood || 'calm'); if (o.mood === 'no') { box(10, hy + 7, 22, 16, 5, '#e9b48c'); seg([[13, hy + 16], [26, hy + 13]], '#5a2f25', 5); } g.restore();
}
function bubble(x, y, w, h, a, draw) { if (a <= 0) return; g.save(); g.translate(x, y); g.scale(ease(a), ease(a)); path([[-w * .32, h / 2 - 10], [-w * .42, h / 2 + 70], [-w * .12, h / 2 - 10]]); fill('#fff'); line(INK, 9); box(-w / 2 - 6, -h / 2 - 6, w + 12, h + 12, 50, INK); box(-w / 2, -h / 2, w, h, 44, '#fff'); path([[-w * .31, h / 2 - 14], [-w * .39, h / 2 + 50], [-w * .13, h / 2 - 14]]); fill('#fff'); draw(); g.restore(); }
function bottle(x, y, t, a) { g.save(); g.translate(x, y); g.rotate(a); box(-105, -330, 210, 350, 60, INK); box(-94, -319, 188, 328, 50, '#b5651d'); box(-94, -210, 188, 130, 0, '#fff3d6'); font(50); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#8a4310'; g.fillText('SYRUP', 0, -142); path([[-60, 12], [60, 12], [32, 84], [-32, 84]]); fill('#b5651d'); line(INK, 10); box(-40, 80, 80, 40, 10, INK); box(-32, 86, 64, 28, 6, '#ffd23c'); g.restore(); }
const crossOut = (x, y, r, a) => { if (a <= 0) return; const k = r * ease(a); for (const [c, w] of [[INK, r * .56], ['#ff5a40', r * .34]]) { seg([[x - k, y - k], [x + k, y + k]], c, w); seg([[x + k, y - k], [x - k, y + k]], c, w); } };
function sack(x, y, a, t, i) { g.save(); g.translate(x, y); g.rotate(a); path([[-78, -110], [78, -110], [92, 90], [-92, 90]]); g.lineJoin = 'round'; fill('#e8d5a8'); line(INK, 10); dot(0, -5, 58, '#fff6dc'); font(38); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.translate(0, -5); g.rotate(-a); g.fillText('GOO', 0, 0); g.restore(); }
// two pools in one picture, screen halves. X: how far the swimmers are, 0 to 1
function lane(v, t, y, h, c, X, o = {}) {
  g.save(); g.beginPath(); g.rect(-560, y - h * .52, 1120, h); g.clip(); g.fillStyle = '#efe3c6'; g.fillRect(-560, y - h, 1120, 2 * h); for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(120,95,60,.18)'; g.fillRect(-540 + i * 150, y - h, 5, h); } g.fillStyle = '#dfeef2'; g.fillRect(-470, y - 20, 940, h); for (let i = 0; i < 14; i++) { g.fillStyle = '#b5d3dc'; g.fillRect(-470 + i * 72, y, 4, h); }
  const x = mix(-300, 260, X), sw = () => { swimmer(x, y - 4, t, { s: 1.08, w: 7, ...o }); }; sw(); const p = []; for (let q = -470; q <= 470; q += 20) p.push([q, y + wave(q, t, o.thick)]); const gr = g.createLinearGradient(0, y, 0, y + h * .5); gr.addColorStop(0, rgba(c[0], .6)); gr.addColorStop(1, rgba(c[1], .92)); path([...p, [470, y + h], [-470, y + h]]); fill(gr); seg(p, INK, 13); seg(p, blend(c[0], '#ffffff', .45), 6); g.save(); g.translate(0, y); splash(x - 200, t, blend(c[0], '#ffffff', .4), .6, 7); g.restore();
  for (const d of [-1, 1]) { box(d * 520 - 56, y - 34, 112, h, 8, INK); box(d * 520 - 47, y - 26, 94, h, 6, '#5fb3c4'); } g.restore(); g.strokeStyle = INK; g.lineWidth = 14; g.strokeRect(-560, y - h * .52, 1120, h);
}
function watch(x, y, r, a, txt, c = '#fff') { box(x - 14, y - r - 34, 28, 34, 6, INK); dot(x, y, r + 10, INK); dot(x, y, r, c); for (let i = 0; i < 12; i++) { const q = i * PI / 6; seg([[x + Math.cos(q) * r * .84, y + Math.sin(q) * r * .84], [x + Math.cos(q) * r * .93, y + Math.sin(q) * r * .93]], INK, 6); } if (txt) { font(r * .62); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText(txt, x, y + 3); } else { seg([[x, y], [x + Math.sin(a) * r * .72, y - Math.cos(a) * r * .72]], '#ff5a40', 9); dot(x, y, 10, INK); } }
// ---------- story ----------
function scene(t) {
  const s = cur(t), n = s.name, u = cl((t - s.at) / (s.len + .2)), A = (w, k) => at(n, w, k), q0 = t - s.at; let cam = C(0, 0, 1), shake = 0, act = () => { }, top = () => { };
  if (n === 'hook') {
    const h = A('syrup') - .35, j = A('jump') - .15, w = A('can') - .1, q = cl((t - j) / (h - j)), x = mix(-70, 330, q), y = -46 - Math.sin(q * PI) * 250 + 40 * q, sx = 360 + Math.max(0, t - w) * 150;
    cam = cm(cm(C(230, -190, .98), C(300, -80, 1.1), ramp(t, j, h)), C(sx + 10, -40, 1.6), ramp(t, w - .3, w + .4)); shake = t > h ? 18 * Math.exp(-(t - h) * 4) : 0;
    act = v => { hall(v); basin(v, SYRUP); const pour = t < w + .5; if (t < h) { person(x, y, t < j ? 'stand' : 'jump', { ...ME, t }); eyes(t < j ? 6 : 10, 0, 'calm'); } else if (t < w - .25) { const d = t - h; person(330, 240 + 90 * Math.exp(-d * 2) * Math.sin(d * 5) - 40 * d, 'jump', { ...ME, t }); } else swimmer(sx, 6, t, { w: 5 });
      liquid(v, t, SYRUP, { thick: 1, dip: t > h ? [330, 60 * Math.exp(-(t - h) * 4) * Math.cos((t - h) * 9)] : 0 }); burst(330, t - h, '#f0a63a'); if (t > w) splash(sx - 190, t, '#f0a63a', .7);
      if (pour) { seg([[570, -470], [574, -200], [570, 10 + 5 * Math.sin(t * 9)]], INK, 56); seg([[570, -470], [574, -200], [570, 10]], '#d98a1c', 42); seg([[560, -450], [564, -30]], '#ffc65c', 9); bottle(672, -545, t, 2.25); } };
    top = () => { big('A POOL OF SYRUP!', 230, 118, '#ffd23c', pop(t, -1, w)); big('AS FAST AS WATER?', 230, 112, '#fff', pop(t, w)); };
  }
  if (n === 'guess') {
    const k = A('newton') - .15, w = A('change') - .1; cam = cm(C(-20, -190, 1.25), C(-30, -240, 1.45), u);
    act = v => { hall(v); basin(v, SYRUP); swimmer(270 + q0 * 8, 6, t, { w: 3.4, happy: 0 }); liquid(v, t, SYRUP, { thick: 1 }); newton(-190, -46, t, { s: 1.1, mood: t > w ? 'no' : 'calm', h2: t > k ? [100 + 8 * Math.sin(t * 5), -225] : undefined }); 
      bubble(50, -515, 370, 190, pop(t, w), () => { g.save(); g.scale(.72, .72); swimmer(-25, 8, t * .3, { w: 4, happy: 0 }); g.restore(); arrow([150, 58], [62, 58], '#ff5a40', 12); }); };
    top = () => { big('SOUNDS CRAZY!', 230, 134, '#fff', pop(t, s.at + .1, k)); big('ISAAC NEWTON', 230, 134, '#ffd23c', pop(t, k, w)); big('"THICK = SLOW!"', 230, 124, '#ff5a40', pop(t, w)); };
  }
  if (n === 'test') {
    const k = A('almost') - .1, z = A('twice') - .15, m = A('made') - .2, mixu = ramp(t, s.at + .6, z + .4); cam = cm(C(560, -130, .92), C(560, -60, 1.02), u);
    act = v => { hall(v); const len = 1120; basin(v, 0, len); const c = [blend(WATER[0], GOO[0], mixu), blend(WATER[1], GOO[1], mixu)];
      for (let i = 0; i < 46; i++) { const a = rnd(i) * 6.3 + t * (.5 + rnd(i + .2)), r = 60 + 330 * rnd(i + .4); if (mixu > rnd(i + .7) * .8) dot(560 + Math.cos(a) * r * 1.25, 235 + Math.sin(a) * r * .5, 17, '#c9e87a'); } liquid(v, t, c, { len, thick: mixu > .5 });
      for (const [i, X] of [250, 560, 870].entries()) { const a = 2.35 + .06 * Math.sin(t * 9 + i), y = -330 + 14 * Math.sin(t * 3 + i), on = t > s.at + .3 + i * .2; if (on && t < z + 1.2) { for (let p = 0; p < 22; p++) { const e = (t * 1.6 + rnd(p + i * 30)) % 1; dot(X + 62 + (rnd(p + .3) - .5) * 60 * (1 + e), y + 90 + e * (230 - 14), 8, '#fff6dc'); } } sack(X, y, a, t, i); } if (t > z) for (let i = 0; i < 9; i++) { const e = (t * .6 + rnd(i)) % 1, X = 90 + i * 118; dot(X, 10 - 26 * Math.sin(e * PI), 30 * Math.sin(e * PI), INK); dot(X, 10 - 26 * Math.sin(e * PI), 24 * Math.sin(e * PI), '#c9e87a'); } };
    top = () => { big('A POOL OF GOO', 230, 130, '#c9e87a', pop(t, s.at + .15, k)); big('683 POUNDS', 230, 156, '#ffd23c', pop(t, k, z)); big('2x AS THICK', 230, 154, '#c9e87a', pop(t, z)); };
  }
  if (n === 'race') {
    const k = A('same') - .2, X = cl((t - s.at) / (k + .15 - s.at)); cam = C(0, 0, .97); shake = t > k ? 8 * Math.exp(-(t - k) * 4) : 0;
    act = v => { g.fillStyle = '#2b3355'; g.fillRect(v.x0 - 5, v.y0 - 5, v.x1 - v.x0 + 10, v.y1 - v.y0 + 10); lane(v, t, -290, 500, WATER, X, { coat: '#2f8f7a', hair: '#c98a3c' }); lane(v, t, 225, 500, GOO, X, { thick: 1 }); watch(-395, -440, 62, (t - s.at) * 2.2); watch(-395, 75, 62, (t - s.at) * 2.2); if (t > k) for (const y of [-450, 65]) star(400, y, 60 * cl((t - k) / .1)); };
    top = () => { big('WATER VS GOO', 230, 134, '#fff', pop(t, s.at + .05, k)); big('SAME SPEED!', 230, 150, '#7ddc7a', pop(t, k)); tag(-10, -450, 'WATER', { size: 46, bg: '#8fe3ff' }); tag(-10, 65, 'GOO', { size: 46, bg: '#c9e87a' }); };
  }
  if (n === 'drag' || n === 'push' ) {
    const D = n === 'drag', k = D ? A('back') - .25 : A('forward') - .2, z = D ? 1e9 : A('cancels') - .1, x = (D ? 500 : 900) + q0 * 70; cam = cm(C(x + 15, -30, D ? 1.7 : 1.95), C(x + 15, 0, D ? 1.95 : 1.6), D ? u : ramp(t, z - .4, z + .2));
    act = v => { hall(v); basin(v, GOO); const H = swimmer(x, 6, t, { w: D ? 5 : 6, happy: D ? 0 : 1 }); liquid(v, t, GOO, { thick: 1 }); splash(x - 195, t, '#c9e87a', .6);
      if (!D && t < z) for (let i = 0; i < 12; i++) { const e = (t * 1.6 + rnd(i)) % 1; dot(x + 50 - e * 200, 90 + 40 * rnd(i + .3), 9 * (1 - e) + 3, '#e6f7b8'); }
      const w = 7 * Math.sin(t * 9); if (D ? t > k : t > z) for (const y of D ? [70, 165, 260] : [170]) arrow([x + (D ? 215 : -20), y], [x + (D ? 75 : -200) + w, y], '#ff5a40', D ? 17 : 26); if (!D && t > k) for (const y of t > z ? [170] : [160, 235]) arrow([x + (t > z ? 20 : -60), y], [x + (t > z ? 200 : 110) - w, y], '#7ddc7a', t > z ? 26 : 19); };
    top = () => { if (D) big('MORE DRAG', 230, 160, '#ff5a40', pop(t, k)); else { big('PUSH THE GOO', 230, 134, '#c9e87a', pop(t, A('hands') - .1, k)); big('MORE PUSH', 230, 160, '#7ddc7a', pop(t, k, z)); big('IT CANCELS OUT!', 230, 124, '#ffd23c', pop(t, z)); } };
  }
  if (n === 'shape') {
    const k = A('snake') - .15, r = A('gorilla') - .15, x = 900 + q0 * 60; cam = cm(C(x, -20, 1.75), cm(C(x - 90, -20, 1.45), C(x - 60, -20, 1.6), ramp(t, r, r + .4)), ramp(t, k - .3, k)); shake = t > r ? 12 * Math.exp(-(t - r) * 4) : 0;
    act = v => { hall(v); basin(v, WATER); swimmer(x, 6, t, { w: 5, snake: t > k, gorilla: t > r ? 1 : 0 }); liquid(v, t, WATER); splash(x - (t > k ? 330 : 195), t, '#d8f0ff', .7); if (t < k) for (let i = 0; i < 7; i++) { const e = (t * .9 + i / 7) % 1, d = i % 2 ? 1 : .55; seg([[x + 230 - e * 420, 60 + 80 * d * Math.sin(e * PI)], [x + 180 - e * 420, 60 + 80 * d * Math.sin(Math.min(1, e + .12) * PI)]], 'rgba(255,255,255,.75)', 8); } if (t > k && t < k + .25) star(x - 100, 10, 200 * cl((t - k) / .1), '#fff'); if (t > r && t < r + .2) star(x + 50, 0, 200 * cl((t - r) / .1), '#fff'); };
    top = () => { big('SHAPE MATTERS', 230, 130, '#8fe3ff', pop(t, A('shape') - .2, A('perfect') - .1)); big('PERFECT SWIMMER?', 230, 112, '#fff', pop(t, A('perfect') - .1, k)); big('SNAKE BODY', 230, 150, '#7ddc7a', pop(t, k, r)); big('GORILLA ARMS', 230, 138, '#ffd23c', pop(t, r)); };
  }
  if (n === 'thick') {
    const k = A('five') - .15, z = A('eleven') - .2, X = cl((t - s.at) / (z - .2 - s.at)); cam = C(0, 0, .97);
    act = v => { g.fillStyle = '#4a2a18'; g.fillRect(v.x0 - 5, v.y0 - 5, v.x1 - v.x0 + 10, v.y1 - v.y0 + 10); const c = { coat: '#e8b52a', hair: '#26211e' }; lane(v, t, -290, 500, WATER, X, c); lane(v, t, 225, 500, SYRUP, X * mix(1, .89, 1), { ...c, thick: 1, w: 6.3 }); const d = t > z; watch(-395, -440, 62, q0 * 2.2, d ? '9.8' : 0, d ? '#8fe3ff' : '#fff'); watch(-395, 75, 62, q0 * 2, d ? '10.9' : 0, d ? '#ffc65c' : '#fff'); };
    top = () => { big('500x THICKER!', 230, 144, '#ffc65c', pop(t, k, z)); big('ONLY 11% SLOWER', 230, 116, '#7ddc7a', pop(t, z)); tag(-10, -450, 'WATER', { size: 46, bg: '#8fe3ff' }); tag(-10, 65, 'SYRUP', { size: 46, bg: '#ffc65c' }); };
  }
  if (n === 'end') {
    const k = A('yep') - .08, w = A('newton') - .35, x = 165 + q0 * 25; cam = cm(C(70, -170, 1.12), C(60, -160, 1.22), u); shake = t > k ? 10 * Math.exp(-(t - k) * 4) : 0;
    act = v => { hall(v); basin(v, SYRUP); swimmer(x + 90, 6, t, { w: 7 }); liquid(v, t, SYRUP, { thick: 1 }); splash(x - 100, t, '#f0a63a', .8); newton(-205, -46, t, { mood: t > k ? 'scared' : 'no', s: 1.05, h1: t > w ? [-46, -290] : undefined, h2: t > w ? [44, -330] : undefined }); };
    top = () => { big('FAST IN SYRUP?', 215, 124, '#fff', pop(t, s.at, k)); big('YEP!', 235, 210, '#7ddc7a', pop(t, k, w)); big('SORRY, NEWTON!', 230, 124, '#ffd23c', pop(t, w)); };
  }
  return { cam, shake, act, top };
}
