// ---------- the widest room of a space station, cut open from the side. 188 units are one meter: the room is 860 wide and high (15 feet), its middle is (0, 0) ----------
const INK = '#15120f', RED = '#d9482f', R = 430;
function face(x, y, m) {
  if (m === 'sleep') { for (const d of [6, 22]) { g.beginPath(); g.arc(x + d, y - 6, 7, .2, PI - .2); line(INK, 4); } seg([[x + 10, y + 14], [x + 20, y + 14]], '#5a2f25', 4); return; }
  for (const d of [5, 22]) { dot(x + d, y - 5, 9.5, INK); dot(x + d, y - 5, 7.6, '#fff'); dot(x + d + 2, y - 4, m === 'scared' ? 2.8 : 4, INK); }
  if (m === 'scared') { g.beginPath(); g.ellipse(x + 14, y + 16, 7, 9, 0, 0, 7); fill('#5a1f1a'); line(INK, 2.5); } else if (m === 'flat') seg([[x + 6, y + 15], [x + 22, y + 13]], '#5a2f25', 5); else { g.beginPath(); g.arc(x + 13, y + 8, 10, .15, PI - .15); g.closePath(); fill('#fff'); line(INK, 3); }
}
function shoe(x, y, a, s = 1) { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.lineJoin = 'round'; path([[-24, -22], [2, -22], [10, -8], [34, -2], [36, 12], [-24, 12]]); fill('#ffd23c'); line(INK, 7); seg([[-22, 13], [34, 13]], '#fff', 7); seg([[2, -12], [10, -4]], INK, 4); g.restore(); }
// a floating person, the middle of the body is at (x, y). h1 h2 hands, f1 f2 feet, sock: one shoe is off
function body(x, y, t, o = {}) {
  const s = o.s || 1, b = Math.sin(t * 2) * 2, hip = [0, 20], neck = [4, -88 + b], head = [8, -130 + b], sh = [4, -72 + b], c = o.coat || RED, pn = o.pants || '#2f4a78', sk = o.sk || '#c98d6a', h1 = o.h1 || [-84, -60 + 16 * Math.sin(t * 2)], h2 = o.h2 || [92, -74 - 16 * Math.sin(t * 1.8)], f1 = o.f1 || [-44 + 10 * Math.sin(t * 1.6), 140], f2 = o.f2 || [36 - 10 * Math.sin(t * 1.5), 158];
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale((o.dir || 1) * s, s);
  const limb = (a, e, l, k, col, w) => { const d = Math.hypot(e[0] - a[0], e[1] - a[1]), E = d > 2 * l - 2 ? [a[0] + (e[0] - a[0]) * (2 * l - 2) / d, a[1] + (e[1] - a[1]) * (2 * l - 2) / d] : e, m = joint(a, E, l, k); seg([a, m, E], INK, w + 8); seg([a, m, E], col, w); return E; };
  const foot = (f, sock) => sock ? (seg([[f[0] - 2, f[1] - 4], [f[0] + 18, f[1]]], INK, 27), seg([[f[0] - 2, f[1] - 4], [f[0] + 18, f[1]]], '#fff', 18), seg([[f[0] - 2, f[1] - 13], [f[0] - 2, f[1] + 4]], '#ff5a40', 6)) : shoe(f[0], f[1], 0, .92);
  const H1 = limb(sh, h1, 60, o.b1 ?? -1, shade(c, -.25), 22); dot(H1[0], H1[1], 15, INK); dot(H1[0], H1[1], 11.5, sk); foot(limb(hip, f1, 78, 1, shade(pn, -.22), 28)); seg([hip, sh], INK, 66); seg([hip, sh], c, 57); foot(limb(hip, f2, 78, 1, pn, 28), o.sock);
  if (o.bag) { box(-62, -62, 124, 262, 50, INK); box(-53, -53, 106, 244, 42, '#3f8f7a'); seg([[0, -40], [0, 176]], '#2c6a5a', 7); for (const Y of [10, 110]) { seg([[-84, Y], [84, Y]], INK, 20); seg([[-84, Y], [84, Y]], '#ffd23c', 10); } }
  if (o.wig) { dot(head[0] - 8, head[1] - 2, 48, INK); for (const [X, Y, q] of [[-36, -6, 24], [-42, 26, 23], [-36, 56, 21], [-10, -36, 30], [20, -34, 22]]) { dot(head[0] + X, head[1] + Y, q + 6, INK); } for (const [X, Y, q] of [[-36, -6, 24], [-42, 26, 23], [-36, 56, 21], [-10, -36, 30], [20, -34, 22], [-10, -4, 40]]) dot(head[0] + X, head[1] + Y, q, '#f1ede2'); }
  dot(head[0], head[1], 34, INK); dot(head[0], head[1], 30, sk); if (!o.wig) { g.beginPath(); g.arc(head[0] - 3, head[1] - 5, 34, PI * .86, -.12); g.quadraticCurveTo(head[0] + 14, head[1] - 20, head[0] - 8, head[1] - 8); g.quadraticCurveTo(head[0] - 18, head[1] + 4, head[0] - 26, head[1] + 10); g.closePath(); fill('#3a241a'); line(INK, 3.5); } else { g.beginPath(); g.arc(head[0] - 2, head[1] - 6, 33, PI * .9, -.2); g.quadraticCurveTo(head[0] + 4, head[1] - 22, head[0] - 22, head[1] + 2); g.closePath(); fill('#f1ede2'); }
  face(head[0], head[1], o.mood || 'flat'); if (!o.bag) { const H2 = limb(sh, h2, 60, o.b2 ?? -1, c, 22); if (o.hold) o.hold(H2); dot(H2[0], H2[1], 15, INK); dot(H2[0], H2[1], 11.5, sk); } if (o.wig) { dot(8, -66, 15, INK); dot(8, -66, 10, '#fff'); dot(2, -48, 13, INK); dot(2, -48, 8, '#fff'); } g.restore();
}
const arm = (a, r = 112) => [4 + Math.cos(a) * r, -72 + Math.sin(a) * r];
// arms and legs of somebody who swims
const stroke = (t, w = 6) => ({ h1: arm(-PI / 2 + Math.sin(t * w) * 1.25 - .2), h2: arm(-PI / 2 - Math.sin(t * w) * 1.25 + .2), f1: [-20 + 52 * Math.sin(t * w * 1.4), 158], f2: [20 - 52 * Math.sin(t * w * 1.4), 158] });
let noSpace = 0;
function space(v, t) { if (noSpace) return; sky(v, '#070a20', '#1b1f55'); for (let i = 0; i < 110; i++) dot(v.x0 + rnd(i) * (v.x1 - v.x0), v.y0 + rnd(i + .4) * (v.y1 - v.y0), (1.5 + rnd(i + .7) * 3) / V.z, `rgba(255,255,255,${.35 + .5 * Math.abs(Math.sin(t * 1.4 + i))})`); }
function earth(x, y, r, t) { dot(x, y, r * 1.035, 'rgba(120,200,255,.35)'); dot(x, y, r, '#2f8fd6'); g.save(); g.beginPath(); g.arc(x, y, r, 0, 7); g.clip(); for (let i = 0; i < 9; i++) { const X = x + ((((rnd(i) * 2.6 + t * .03) % 2.6) - 1.3) * r), Y = y - r * (.95 - .8 * rnd(i + .4)); g.beginPath(); g.ellipse(X, Y, r * (.1 + .14 * rnd(i + .2)), r * (.05 + .06 * rnd(i + .6)), .3, 0, 7); fill('#6fbf5a'); } for (let i = 0; i < 10; i++) { const X = x + ((((rnd(i + .1) * 2.6 + t * .05) % 2.6) - 1.3) * r), Y = y - r * (.97 - .7 * rnd(i + .9)); g.beginPath(); g.ellipse(X, Y, r * .15, r * .018, .1, 0, 7); fill('rgba(255,255,255,.8)'); } g.restore(); }
function fan(x, y, r, a, on = 1) { dot(x, y, r + 12, INK); dot(x, y, r, '#5b6b7a'); for (let i = 0; i < 4; i++) { const q = a + i * PI / 2; g.save(); g.translate(x, y); g.rotate(q); g.beginPath(); g.ellipse(r * .5, 0, r * .42, r * .2, .35, 0, 7); fill('#dfe8ee'); line(INK, 5); g.restore(); } dot(x, y, r * .2, INK); if (!on) { seg([[x - r, y - r], [x + r, y + r]], INK, 30); seg([[x + r, y - r], [x - r, y + r]], INK, 30); seg([[x - r, y - r], [x + r, y + r]], '#ff5a40', 18); seg([[x + r, y - r], [x - r, y + r]], '#ff5a40', 18); } }
// the room. o.fan: the fan turns, o.night, o.stop: the fan stands still
function room(v, t, o = {}) {
  space(v, t); const wall = '#c3d0da'; for (const d of [-1, 1]) { const X = d > 0 ? R - 10 : -R - 690; box(X, -215, 700, 430, 30, INK); box(X + 12, -203, 676, 406, 22, '#8fa1b1'); box(X, -150, 700, 300, 8, '#e9f0f4'); for (let i = 0; i < 6; i++) box(X + 30 + i * 112, -138, 96, 276, 10, '#d5e0e8'); }
  box(-R - 62, -R - 62, 2 * R + 124, 2 * R + 124, 96, INK); box(-R - 48, -R - 48, 2 * R + 96, 2 * R + 96, 84, '#f4f7fa'); box(-R - 20, -R - 20, 2 * R + 40, 2 * R + 40, 62, INK); box(-R - 8, -R - 8, 2 * R + 16, 2 * R + 16, 52, '#e6eef3');
  g.save(); g.beginPath(); g.roundRect(-R - 8, -R - 8, 2 * R + 16, 2 * R + 16, 52); g.clip(); for (let i = -2; i < 2; i++) for (let j = -2; j < 2; j++) { box(i * 205 + 8, j * 205 + 8, 189, 189, 16, '#d3dfe8'); box(i * 205 + 16, j * 205 + 16, 173, 173, 12, (i + j) % 2 ? '#dde7ee' : '#e3ecf2'); } g.restore();
  // the window with the Earth
  { const X = -270, Y = -306; dot(X, Y, 112, INK); dot(X, Y, 100, '#9aabba'); g.save(); g.beginPath(); g.arc(X, Y, 82, 0, 7); g.clip(); dot(X, Y, 90, '#0a0d28'); for (let i = 0; i < 12; i++) dot(X - 80 + 160 * rnd(i), Y - 80 + 80 * rnd(i + .5), 2.5, '#fff'); earth(X + 30, Y + 150, 150, t); g.restore(); g.beginPath(); g.arc(X, Y, 82, 0, 7); line(INK, 8); }
  // laptop, lamps, rails
  box(212, -322, 150, 104, 12, INK); box(222, -312, 130, 84, 6, '#1f5590'); for (let i = 0; i < 4; i++) box(232, -300 + i * 17, 40 + 60 * rnd(i + Math.floor(t * 2)), 8, 3, '#7dff9a'); for (const X of [-120, 120]) { box(X - 75, -R - 8, 150, 26, 8, INK); box(X - 67, -R - 4, 134, 15, 5, '#fff7c8'); }
  const rail = (a, b) => { seg([a, b], INK, 24); seg([a, b], '#3f8fe0', 13); }; rail([-280, R - 34], [-120, R - 34]); rail([120, R - 34], [280, R - 34]); 
  for (const d of [-1, 1]) { g.fillStyle = INK; g.fillRect(d > 0 ? R - 12 : -R - 60, -168, 72, 336); g.fillStyle = '#a9bac8'; g.fillRect(d > 0 ? R - 12 : -R - 60, -152, 72, 304); }
  for (const d of [-1, 1]) { box(d * (R - 14) - 16, -330, 32, 130, 10, INK); box(d * (R - 14) - 9, -323, 18, 116, 7, '#3f8fe0'); box(d * (R - 14) - 16, 190, 32, 150, 10, INK); box(d * (R - 14) - 9, 197, 18, 136, 7, '#3f8fe0'); }
  if (o.night) { g.fillStyle = 'rgba(15,20,70,.5)'; g.fillRect(v.x0 - 5, v.y0 - 5, v.x1 - v.x0 + 10, v.y1 - v.y0 + 10); }
}
function clock(x, y, r, s) { dot(x, y, r + 12, INK); dot(x, y, r, '#fff'); for (let i = 0; i < 12; i++) { const a = i * PI / 6; seg([[x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8], [x + Math.cos(a) * r * .9, y + Math.sin(a) * r * .9]], INK, 7); } const a = s / 60 * 2 * PI; g.beginPath(); g.moveTo(x, y); g.arc(x, y, r * .74, -PI / 2, a - PI / 2); g.closePath(); fill('rgba(255,210,60,.75)'); seg([[x, y], [x + Math.sin(a) * r * .72, y - Math.cos(a) * r * .72]], '#ff5a40', 12); dot(x, y, 12, INK); }
function dash(a, b, c) { g.save(); g.setLineDash([22, 24]); g.lineCap = 'butt'; path([a, b], 0); line(INK, 18); path([a, b], 0); line(c, 10); g.restore(); }
const apple = (x, y, r = 30) => { dot(x, y, r + 7, INK); dot(x, y, r, '#e0352c'); dot(x - r * .35, y - r * .35, r * .22, '#ff9a8a'); seg([[x, y - r], [x + 6, y - r - 16]], INK, 7); g.beginPath(); g.ellipse(x + 20, y - r - 12, 14, 7, -.4, 0, 7); fill('#5fb04a'); line(INK, 4); };
// ---------- story ----------
function scene(t) {
  const s = cur(t), n = s.name, u = cl((t - s.at) / (s.len + .2)), A = (w, k) => at(n, w, k); let cam = C(0, 0, 1.1), shake = 0, act = () => { }, top = () => { };
  if (n === 'hook') {
    const r = A('reach') - .3, k = A('are') - .1, w = A('wall') + .3; cam = cm(C(0, 0, 1.06), C(0, 0, 1.2), u); act = v => { room(v, t); const q = ramp(t, r, r + .3), a = Math.sin(t * 7) * .12; if (t > r) for (const d of [-1, 1]) { dash([d * 135, -72], [d * (R - 30), -72], '#ff5a40'); }
      body(0, 10 + 8 * Math.sin(t * 1.5), t, { rot: .3 * Math.sin(t * .9 + .9), mood: 'scared', ...(t > r ? { h1: arm(PI - a, 116), h2: arm(a, 116), f1: [-50 + 30 * Math.sin(t * 9), 150], f2: [46 - 30 * Math.sin(t * 9), 152] } : { ...stroke(t, 4) }) }); };
    top = () => { big('STUCK IN MID-AIR', 230, 120, '#ffd23c', pop(t, -1, r)); big("CAN'T REACH!", 230, 144, '#ff5a40', pop(t, r, k)); big('STUCK FOREVER?', 230, 126, '#fff', pop(t, k)); };
  }
  if (n === 'real') {
    const w = A('widest') - .15; cam = cm(C(0, 40, .44), C(0, 0, .74), ramp(t, s.at + .2, w + .4)); act = v => { space(v, t); earth(200, 2850, 2050, t); g.save(); const pan = (x, d) => { seg([[x, d * 190], [x, d * 1180]], INK, 40); seg([[x, d * 190], [x, d * 1180]], '#cfd8e2', 24); for (const e of [-1, 1]) { const X = e > 0 ? x + 24 : x - 264, Y = d > 0 ? 640 : -1160; box(X - 9, Y - 9, 258, 538, 8, INK); box(X, Y, 240, 520, 4, '#c98a2c'); for (let i = 1; i < 6; i++) seg([[X, Y + i * 87], [X + 240, Y + i * 87]], INK, 6); seg([[X + 120, Y], [X + 120, Y + 520]], INK, 6); } }; for (const x of [-800, 800]) pan(x, -1); g.restore();
      const V2 = { ...v }; g.save(); roomOnly(V2, t); g.restore(); body(0, 10 + 8 * Math.sin(t * 1.5), t, { mood: 'scared', rot: .25, ...stroke(t, 5) }); if (t > w) { arrow([-R + 20, 300], [R - 20, 300], '#ffd23c', 24, 1); } };
    top = () => { big('IT CAN HAPPEN!', 230, 130, '#fff', pop(t, s.at + .05, w)); big('THE WIDEST ROOM', 230, 116, '#ffd23c', pop(t, w)); tag(0, 375, '15 FEET', { size: 56, a: pop(t, w) }); };
  }
  if (n === 'swim') {
    const k = A('air') - .2, e = A('eight') - .12, z = A('so') - .1; if (t < k) { cam = C(0, -10, 1.5); act = v => { room(v, t); body(0, 0, t, { ...stroke(t, 9), rot: .3, mood: 'happy' }); }; }
    else { cam = C(0, 0, 1); const q = (t - k) / (s.at + s.len - k), st = stroke(t, 7); act = v => { g.fillStyle = '#1f78c4'; g.fillRect(v.x0, v.y0, v.x1 - v.x0, -v.y0 + 5); for (let i = 0; i < 330; i++) { const X = v.x0 + ((rnd(i) * 1100 - t * 20) % 1100 + 1100) % 1100, Y = -600 + 590 * rnd(i + .4); dot(X, Y, 9, 'rgba(160,220,255,.75)'); } for (let i = 0; i < 5; i++) { const a = (t * .7 + i / 5) % 1; dot(mix(-380, 300, q) - 150 - 120 * a, -290 + 60 * Math.sin(i * 2), 16 * (1 - a) + 4, 'rgba(255,255,255,.8)'); }
      g.fillStyle = '#e6eef3'; g.fillRect(v.x0, 0, v.x1 - v.x0, v.y1); for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) box(-540 + i * 140 + 5, 10 + j * 140, 130, 130, 14, (i + j) % 2 ? '#d9e4ec' : '#e0eaf0'); for (let i = 0; i < 7; i++) { const X = -480 + 960 * rnd(i + .1) + 12 * Math.sin(t * 3 + i), Y = 70 + 400 * rnd(i + .6); dot(X, Y, 13, INK); dot(X, Y, 9, '#8fe3ff'); } g.fillStyle = INK; g.fillRect(v.x0, -7, v.x1 - v.x0, 14);
      body(mix(-330, 330, ease(q)), -280, t, { ...st, rot: 1.45, mood: 'happy', s: 1.1 }); body(-250 + 14 * q, 270, t, { ...st, rot: 1.45, mood: 'scared', s: 1.1 }); if (t > z) { dash([-20, 270], [400, 270], '#ff5a40'); } }; }
    top = () => { big('JUST SWIM?', 230, 150, '#fff', pop(t, s.at + .05, k)); big('AIR: 800x THINNER', 230, 114, '#ffd23c', pop(t, e, z)); big('YOU GO NOWHERE', 230, 120, '#ff5a40', pop(t, z)); if (t > k) { pill(160, 400, 'WATER', { size: 52, a: pop(t, k), bg: '#8fe3ff' }); pill(130, 970, 'AIR', { size: 52, a: pop(t, k) }); } };
  }
  if (n === 'rule') {
    const k = A('newtons') - .1, p = A('one') - .15, y2 = A('you', 1) - .15, q = Math.max(0, t - p), q0 = ramp(t, A('push') - .1, A('push') + .15); cam = cm(C(0, 0, 1.08), C(0, 0, 1.2), u);
    act = v => { room(v, t); const X = 20 - 125 * q * .62, ang = t < p ? 2.9 + .1 * Math.sin(t * 5) : mix(2.9, -.1, cl(q / .12)); if (q) { const ax = 150 + 330 * q; if (ax < 900) apple(ax, -65 - 10 * q, 34); } body(t < p ? 20 : X, 10, t, { wig: 1, sk: '#edbd9c', coat: '#7b4a9a', pants: '#e8dcc0', mood: t > p ? 'happy' : 'flat', h2: t < p ? [96 + 10 * q0, -72] : arm(-.05), h1: [-70, -40], rot: -.08 * cl(q), hold: t < p ? h => apple(h[0] + 32, h[1] - 6, 34) : null });
      if (t > p) arrow([110, 255], [340, 255], '#ff5a40', 26); if (t > y2) arrow([-110, 255], [-340, 255], '#7ddc7a', 26); };
    top = () => { big('PUSH SOMETHING!', 230, 118, '#fff', pop(t, s.at + .05, k)); big("NEWTON'S RULE", 230, 128, '#ffd23c', pop(t, k, p)); big('IT GOES THIS WAY', 230, 112, '#ff5a40', pop(t, p, y2)); big('YOU GO THAT WAY', 230, 114, '#7ddc7a', pop(t, y2)); };
  }
  if (n === 'shoe') {
    const k = A('shoe') - .2, h = A('throw') - .08, q = Math.max(0, t - h); cam = cm(C(30, 0, 1.45), C(40, 0, 1.15), ramp(t, h - .1, h + .5)); shake = q ? 9 * Math.exp(-q * 5) : 0; act = v => { room(v, t); const off = t > k, x = -14 * q, grab = ramp(t, s.at, k), wind = ramp(t, k + .1, h - .1);
      const hand = !off ? [mix(92, 62, grab), mix(-74, 62, grab)] : t < h ? [mix(62, -78, wind), mix(62, -176, wind)] : arm(-.25, 116); if (q) { const X = 150 + 900 * q; if (X < 1100) { shoe(X, -95 - 40 * q, q * 9, 1.25); for (let i = 0; i < 3; i++) seg([[X - 60 - i * 10, -125 - 40 * q + i * 28], [X - 150 - i * 10, -125 - 40 * q + i * 28]], '#ff5a40', 9); } }
      body(x, 10, t, { mood: t > h ? 'happy' : 'flat', sock: off, h2: hand, b2: !off ? 1 : -1, f2: t < k + .3 ? [mix(36, 88, grab), mix(158, 92, grab)] : [40, 156], rot: q ? -.22 * cl(q) : .1, hold: off && t < h ? H => shoe(H[0] - 4, H[1] - 24, -.5, 1.15) : null }); };
    top = () => { big('ONE SHOE OFF', 230, 140, '#fff', pop(t, k - .1, h)); big('THROW IT!', 230, 176, '#ffd23c', pop(t, h)); };
  }
  if (n === 'drift') {
    const k = A('two') - .12, m = A('half') - .1, e = A('touch') - .1, q = ramp(t, s.at - .6, e + .1), x = mix(-20, -262, q), T1 = 30 * cl((t - s.at) / (e - s.at)); cam = cm(C(20, 0, 1.14), C(-70, 0, 1.25), u); shake = t > e ? 8 * Math.exp(-(t - e) * 5) : 0;
    act = v => { room(v, t); body(x, 10 + 5 * Math.sin(t * 1.5), t, { sock: 1, mood: t > e ? 'happy' : 'flat', rot: -.12, h1: t > e - .6 ? [mix(-90, -128, ramp(t, e - .6, e)), mix(-60, -185, ramp(t, e - .6, e))] : undefined, b1: 1 }); if (t < e) arrow([x - 150 + 60, 130], [x - 190, 130], '#7ddc7a', 22); else star(-R + 18, -195, 52 * cl((t - e) / .1) * (t < e + .5 ? 1 : 0)); clock(232, 40, 105, T1); font(54); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText(Math.round(T1) + ' sec', 232, 190); };
    top = () => { big('2 INCHES A SECOND', 230, 112, '#8fe3ff', pop(t, k, m)); big('30 SECONDS LATER', 230, 114, '#fff', pop(t, m, e)); big('THE WALL!', 230, 176, '#7ddc7a', pop(t, e)); };
  }
  if (n === 'fan') {
    const w = A('wait') - .1, f = A('fans') - .15, e = A('vent') - .2, q = ramp(t, f, e + .3), x = mix(-130, 205, q); cam = cm(C(-20, 0, 1.1), C(70, 0, 1.22), ramp(t, f, e)); act = v => { room(v, t); fan(R - 48, -72, 78, t * 9); if (t > f) for (let i = 0; i < 26; i++) { const a = (t * .42 + rnd(i)) % 1, X = mix(-R + 10, R - 60, a), Y = mix(-380 + 760 * rnd(i + .4), -72, a * a * a); if (Math.abs(X - x) > 0) { seg([[X - 46, Y - (Y + 72) * .0], [X, Y]], '#3f9fe8', 10); dot(X, Y, 10, '#3f9fe8'); } }
      body(x, 10 + 6 * Math.sin(t * 1.5), t, { sock: 1, rot: mix(.32 * Math.sin(t * 1.1 + .6), .08, q), mood: t > e ? 'happy' : 'flat', h1: t < f ? [66, -34] : undefined, h2: t > e - .2 ? [116, -80] : t < f ? [-44, -26] : undefined, b2: t < f ? 1 : -1, b1: 1, f1: [-30, 156], f2: [24, 158] }); };
    top = () => { big('NO SHOE?', 230, 160, '#ffd23c', pop(t, s.at + .05, w)); big('JUST WAIT', 230, 160, '#fff', pop(t, w, f)); big('A SMALL BREEZE', 230, 122, '#8fe3ff', pop(t, f, e)); big('FREE RIDE!', 230, 160, '#7ddc7a', pop(t, e)); };
  }
  if (n === 'breath') {
    const k = A('breath') - .15, b = A('bubble') - .2, q = ramp(t, k, b + .7); cam = cm(C(30, -20, 1.3), C(20, -70, 1.62), ramp(t, s.at, b)); act = v => { room(v, t, { night: 1 }); fan(250, -130, 76, 1, 0); body(-40, 40, t, { bag: 1, mood: 'sleep', s: 1.15, h1: [-20, 10], f1: [-10, 173], f2: [-4, 173] }); const X = -30, Y = -110, r = 30 + 112 * q + 4 * Math.sin(t * 2.2); if (t > k) { dot(X, Y, r + 5, 'rgba(21,18,15,.55)'); dot(X, Y, r, 'rgba(190,200,120,.5)'); for (let i = 0; i < 26; i++) { const a = rnd(i) * 6.28 + t * .5, d = (r - 16) * Math.sqrt(rnd(i + .5)); if (d > 46) { dot(X + Math.cos(a) * d, Y + Math.sin(a) * d, 9, INK); dot(X + Math.cos(a) * d, Y + Math.sin(a) * d, 6, '#c9d45a'); } } }
      for (let i = 0; i < 3; i++) { const a = (t * .45 + i / 3) % 1; font(34 + 34 * a); g.textAlign = 'center'; g.globalAlpha = 1 - a; g.fillStyle = '#fff'; g.fillText('Z', 90 + 60 * a + 16 * Math.sin(a * 9), -220 - 150 * a); g.globalAlpha = 1; } };
    top = () => { big('NO FANS?', 230, 170, '#ff5a40', pop(t, s.at + .05, k)); big('YOUR OWN BREATH', 230, 116, '#fff', pop(t, k, b)); big('A STALE BUBBLE', 230, 124, '#d8e36a', pop(t, b)); };
  }
  if (n === 'end') {
    const k = A('nope') - .08, w = A('now') - .1, h = A('shoe') - .05, q = Math.max(0, t - h); shake = t > h ? 14 * Math.exp(-q * 4) : t > k ? 14 * Math.exp(-(t - k) * 4) : 0; cam = cm(C(-60, 0, 1.15), C(-120, -40, 1.4), ramp(t, k, h)); act = v => { room(v, t); const X = -225; body(X, 10, t, { sock: 1, mood: t > h ? 'scared' : t > w ? 'flat' : 'happy', h1: [-166 + 20, -200], b1: 1, rot: -.05, h2: t > w && t < h ? arm(-1.2 + .15 * Math.sin(t * 9), 90) : undefined });
      const a = ramp(t, k - .2, h); const SX = t < h ? mix(330, X + 62, (t - k + .2) / (h - k + .2)) : X + 62 + 190 * q, SY = t < h ? -190 : -190 - 90 * q; if (t > k - .2) shoe(SX, SY, t * 5, 1.25); if (q && q < .45) star(X + 48, -165, 62 * cl(q / .08)); };
    top = () => { big('STUCK FOREVER?', 230, 126, '#fff', pop(t, s.at, k)); big('NOPE!', 240, 210, '#ff5a40', pop(t, k, w)); big('FIND YOUR SHOE', 230, 122, '#ffd23c', pop(t, w)); };
  }
  return { cam, shake, act, top };
}
// the room without its own stars, for the view from outside
function roomOnly(v, t) { noSpace = 1; room(v, t); noSpace = 0; }
