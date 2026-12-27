// ---------- the lake, cut open. Water surface y=0. The dock ends at x=0, deck at y=-60 ----------
const INK = '#15120f', DK = -60, ME = { i: 1, lamp: 0, hair: '#3a241a', coat: '#d9482f', pants: '#2f4a78' };
const wave = (x, t) => Math.sin(x * .021 + t * 2.4) * 5 + Math.sin(x * .047 - t * 1.7) * 3;
function back(v, t) {
  sky(v, '#4fa9e6', '#f6ead0'); dot(v.x0 + (v.x1 - v.x0) * .82, -720, 95, 'rgba(255,240,170,.55)'); dot(v.x0 + (v.x1 - v.x0) * .82, -720, 68, '#ffe98a');
  for (let i = 0; i < 16; i++) cloud(-2600 + i * 420 + ((t * 12) % 420), -560 - rnd(i) * 420, 1 + rnd(i + .3) * .8);
  for (const [c, h, q, w] of [['#8fb9b0', 210, 1, 330], ['#5f9c7c', 120, 2.3, 210]]) { const p = [[v.x0 - 9, 10]]; for (let x = Math.floor(v.x0 / 30) * 30 - 30; x < v.x1 + 40; x += 30) p.push([x, -h - Math.sin(x / w + q) * h * .35 - Math.sin(x / w * 2.3) * 18]); p.push([v.x1 + 40, 10]); path(p); fill(c); }
  for (let i = 0; i < 40; i++) { const x = -3000 + i * 175 + rnd(i) * 90, s = .7 + rnd(i + .5) * .5; path([[x - 34 * s, -50], [x, -190 * s], [x + 34 * s, -50]]); fill('#2f6f55'); }
}
function fish(x, y, s, c, t) { g.save(); g.translate(x, y); g.scale(s, Math.abs(s)); const w = Math.sin(t * 9) * 9; path([[-34, 0], [-68, -24 + w], [-60, w * .4], [-68, 24 + w]]); fill(c); line(INK, 6); g.beginPath(); g.ellipse(0, 0, 44, 24, 0, 0, 7); fill(c); line(INK, 6); dot(24, -5, 5, INK); g.restore(); }
function water(v, t, a = .62) {
  const top = []; for (let x = Math.floor(v.x0 / 14) * 14 - 14; x < v.x1 + 28; x += 14) top.push([x, wave(x, t)]);
  const q = g.createLinearGradient(0, 0, 0, 900); q.addColorStop(0, `rgba(48,150,205,${a})`); q.addColorStop(1, `rgba(10,58,110,${Math.min(1, a + .3)})`); path([...top, [v.x1 + 40, 2600], [v.x0 - 40, 2600]]); fill(q); seg(top, '#e9fbff', 7);
}
function deep(v, t) {
  const q = g.createLinearGradient(0, 0, 0, 900); q.addColorStop(0, '#58b9dd'); q.addColorStop(1, '#15558f'); g.fillStyle = q; g.fillRect(v.x0 - 5, 0, v.x1 - v.x0 + 10, 2600);
  const p = [[v.x0 - 9, 2600]]; for (let x = Math.floor(v.x0 / 40) * 40 - 40; x < v.x1 + 60; x += 40) p.push([x, 760 + Math.sin(x / 170) * 40]); p.push([v.x1 + 60, 2600]); path(p); fill('#c9a566'); line(INK, 8);
  for (let i = 0; i < 26; i++) { const x = -2600 + i * 210 + rnd(i) * 80, y = 770, s = []; for (let k = 0; k < 8; k++) s.push([x + Math.sin(t * 1.5 + k * .7 + i) * k * 5, y - k * 30]); seg(s, INK, 20); seg(s, '#3f8f58', 11); }
  for (let i = 0; i < 12; i++) { const L = 5200, d = i % 2 ? 1 : -1, x = ((rnd(i) * L + d * t * 70) % L + L) % L - 2600; fish(x, 260 + rnd(i + .4) * 380, d * (.9 + rnd(i + .2) * .5), ['#f3a63a', '#e86a4a', '#f5d565'][i % 3], t + i); }
}
function dock(v) {
  for (let x = -90; x > -1900; x -= 300) { box(x - 24, DK, 48, 860, 4, INK); box(x - 17, DK, 34, 860, 3, '#7a5535'); }
  box(-2000, DK - 4, 2006, 44, 6, INK); for (let x = -1996; x < 0; x += 66) box(x + 2, DK + 3, 61, 30, 3, (x / 66 & 1) ? '#b98650' : '#a87643');
}
const splash = (x, q, k = 1) => { if (q < 0 || q > 1.1) return; for (let i = 0; i < 26; i++) { const a = -PI * (.12 + .76 * rnd(i)), sp = (330 + 420 * rnd(i + .4)) * k, y = Math.sin(a) * sp * q + 800 * k * q * q; if (y < 14) { dot(x + Math.cos(a) * sp * q, y, (15 - 9 * q) * (.6 + rnd(i + .7)) * k + 3, INK); dot(x + Math.cos(a) * sp * q, y, (15 - 9 * q) * (.6 + rnd(i + .7)) * k, '#dff6ff'); } } };
// a hole of air in the water around a foot
function hole(x, d, w, o = 1) { if (d < 4) return; g.beginPath(); g.moveTo(x - w * 1.35 * o, -2); g.bezierCurveTo(x - w * o, d * .3, x - w * 1.1 * o, d, x, d); g.bezierCurveTo(x + w * 1.1 * o, d, x + w * o, d * .3, x + w * 1.35 * o, -2); g.closePath(); fill('#f2fbff'); line('#e9fbff', 6); }
// the basilisk, about 420 long at size 1. y is the water. f1, f2: feet from the hip's ground point
function lizard(x, y, s, f1, f2, t) {
  g.save(); g.translate(x, y); g.scale(s, s); const G = '#4fb04a', D = '#2f7f3a', L = '#c9e27a', b = Math.sin(t * 9) * 3, hip = [0, -104 + b];
  const leg = (f, c) => { const m = joint(hip, f, 66, -1); seg([hip, m, f], INK, 33); seg([hip, m, f], c, 21); for (const [a, e] of [[34, -8], [42, 2], [30, 9]]) seg([f, [f[0] + a, f[1] + e]], INK, 16); for (const [a, e] of [[34, -8], [42, 2], [30, 9]]) seg([f, [f[0] + a, f[1] + e]], c, 8); };
  const arm = (d, c) => { const p = [[62, -178 + b], [92 + d, -150 + b], [118 + d, -164 + b + d]]; seg(p, INK, 21); seg(p, c, 12); };
  leg(f1, D); arm(12, D);
  const tail = []; for (let k = 0; k <= 12; k++) tail.push([-k * 21, -104 + b - Math.sin(k / 12 * 2.4) * 46 + Math.sin(t * 9 - k * .5) * k * 1.3]);
  tail.forEach((p, k) => dot(p[0], p[1], 31 - k * 2 + 4, INK)); 
  // the sail on the back
  path([[-60, -140 + b], [-38, -196 + b], [-6, -176 + b], [12, -226 + b], [36, -200 + b], [58, -238 + b], [84, -206 + b], [40, -140 + b]]); line(INK, 12); fill('#8fd45a');
  seg([hip, [78, -188 + b]], INK, 74); seg([[78, -188 + b], [112, -212 + b]], INK, 52);
  tail.forEach((p, k) => dot(p[0], p[1], 31 - k * 2, G)); seg([hip, [78, -188 + b]], G, 62); seg([[12, -88 + b], [84, -168 + b]], L, 24); seg([[78, -188 + b], [112, -212 + b]], G, 40);
  path([[92, -232 + b], [66, -304 + b], [122, -286 + b], [140, -244 + b]]); line(INK, 12); fill('#8fd45a');
  g.beginPath(); g.ellipse(136, -222 + b, 52, 29, .12, 0, 7); line(INK, 12); fill(G); seg([[124, -206 + b], [180, -207 + b]], INK, 5); dot(143, -232 + b, 12, '#ffe36a'); dot(146, -232 + b, 6, INK); dot(179, -221 + b, 3, INK);
  for (const [a, e] of [[-24, -118], [8, -132], [34, -164], [-66, -132]]) dot(a, e + b, 7, D);
  leg(f2, G); arm(-6, G); g.restore();
}
const step = (p, dip = 34) => [12 + Math.sin(p) * 74, Math.cos(p) > 0 ? -Math.cos(p) * 52 : -Math.cos(p) * dip];
const run = (x, y, t, o = {}) => { g.save(); g.translate(x, y); g.rotate(o.lean ?? .13); person(0, 0, 'walk', { ...ME, t: t * 1.75, ...o }); g.restore(); };
// ---------- the laboratory: a pool, a beam and a harness. Floor y=60, water y=0 ----------
function lab(v, t, moon) {
  if (moon) { g.fillStyle = '#0b1026'; g.fillRect(v.x0 - 5, v.y0 - 5, v.x1 - v.x0 + 10, v.y1 - v.y0 + 10); for (let i = 0; i < 110; i++) dot(v.x0 + rnd(i) * (v.x1 - v.x0), v.y0 + rnd(i + .4) * (150 - v.y0), 1.5 + rnd(i + .7) * 3, `rgba(255,255,255,${.4 + .5 * Math.abs(Math.sin(t * 1.5 + i))})`); g.save(); g.translate(-122, 6); g.scale(.82, .82); dot(-250, -640, 104, INK); dot(-250, -640, 97, '#3c8fd0'); g.save(); g.beginPath(); g.arc(-250, -640, 97, 0, 7); g.clip(); for (const [a, b, r] of [[-290, -680, 38], [-262, -640, 26], [-205, -610, 40], [-180, -690, 24]]) dot(a, b, r, '#6fae62'); cloud(-240, -665, .6); g.restore(); g.restore(); const p = [[v.x0 - 9, 2600]]; for (let x = Math.floor(v.x0 / 40) * 40 - 40; x < v.x1 + 60; x += 40) p.push([x, 62 - 40 * Math.abs(Math.sin(x / 260)) * (Math.abs(x) > 500 ? 1 : 0)]); p.push([v.x1 + 60, 2600]); path(p); fill('#b9bcc6'); line(INK, 8); for (let i = 0; i < 16; i++) { g.beginPath(); g.ellipse(-900 + i * 125, 260 + rnd(i) * 420, 40 + rnd(i + .3) * 40, 14 + 10 * rnd(i + .3), 0, 0, 7); fill('#8f929e'); } g.beginPath(); g.arc(0, 60, 520, PI, 0); g.closePath(); fill('rgba(170,220,255,.2)'); line(INK, 20); line('#dfe9f2', 9); }
  else { g.fillStyle = '#3d5a78'; g.fillRect(v.x0 - 5, v.y0 - 5, v.x1 - v.x0 + 10, v.y1 - v.y0 + 10); for (let x = -1500; x < 1500; x += 150) { g.fillStyle = 'rgba(255,255,255,.05)'; g.fillRect(x, v.y0, 74, 4000); } box(-460, -560, 200, 200, 14, INK); box(-452, -552, 184, 184, 10, '#0b1026'); dot(-360, -460, 66, '#d5d7de'); dot(-385, -480, 14, '#a9acb8'); dot(-340, -440, 19, '#a9acb8'); dot(-350, -495, 9, '#a9acb8'); g.fillStyle = INK; g.fillRect(v.x0 - 5, 56, v.x1 - v.x0 + 10, 3000); g.fillStyle = '#8a97a6'; g.fillRect(v.x0 - 5, 64, v.x1 - v.x0 + 10, 3000); for (let x = -1500; x < 1500; x += 170) seg([[x * .8, 66], [x * 1.9, 900]], 'rgba(0,0,0,.14)', 6); }
}
const beam = () => { for (const x of [-430, 430]) { box(x - 24, -800, 48, 870, 4, INK); box(x - 16, -792, 32, 856, 3, '#f0b429'); } box(-470, -840, 940, 64, 8, INK); box(-462, -832, 924, 48, 6, '#f0b429'); box(-60, -790, 120, 52, 10, INK); box(-52, -784, 104, 40, 8, '#c3ccd6'); dot(0, -736, 27, INK); dot(0, -736, 18, '#c3ccd6'); };
function pool(t, front) { if (!front) { box(-350, -14, 700, 90, 30, INK); box(-340, -4, 680, 74, 24, '#2f86b8'); return; } const p = []; for (let x = -330; x <= 330; x += 15) p.push([x, wave(x * 2, t * 2) * .7]); path([...p, [330, 40], [-330, 40]]); fill('rgba(70,170,220,.72)'); seg(p, '#e9fbff', 6); box(-372, 14, 744, 62, 31, INK); box(-364, 22, 728, 46, 23, '#ff8a5c'); for (let x = -330; x < 330; x += 110) box(x, 24, 52, 42, 8, '#fff'); }
function runner(t, y, o = {}) {   // on the spot, with fins and harness
  const p = t * 9 * 1.35 + 1, yy = o.still ? y : y - Math.abs(Math.sin(p)) * 14, F = [[Math.sin(p) * 62, Math.min(0, -Math.cos(p) * 34)], [-Math.sin(p) * 62, Math.min(0, Math.cos(p) * 34)]], fin = f => { path([[f[0] - 22, yy + f[1] - 9], [f[0] + 66, yy + f[1] - 6], [f[0] + 74, yy + f[1] + 9], [f[0] - 22, yy + f[1] + 4]]); line(INK, 10); fill('#7ddc3a'); };
  if (o.rope !== 0) { seg([[4, -736], [4, yy - 262]], INK, 13); seg([[4, -736], [4, yy - 262]], '#f4f1e8', 6); }
  if (o.fins !== 0) fin(F[0]); if (o.still) person(0, yy, 'float', { ...ME, t, ...o }); else person(0, yy, 'walk', { ...ME, t: t * 1.35, ...o }); if (o.fins !== 0) fin(F[1]);
  if (o.rope !== 0) { for (const a of [[[4, yy - 262], [-24, yy - 226]], [[4, yy - 262], [38, yy - 226]], [[-28, yy - 176], [30, yy - 172]], [[-24, yy - 226], [30, yy - 172]]]) { seg(a, INK, 14); seg(a, '#ffd23c', 7); } }
}
// ---------- story ----------
function scene(t) {
  const s = cur(t), n = s.name, u = cl((t - s.at) / (s.len + .2)), A = (w, k) => at(n, w, k); let cam, shake = 0, act = () => { }, top = () => { };
  const lake = (v, mid, o = {}) => { back(v, t); deep(v, t); if (o.dock !== 0) dock(v); mid(); water(v, t, o.a ?? .5); };
  if (n === 'hook') {
    const k = A('could') - .15, x = t < k ? -70 - (k - t) * 330 : -70 + Math.min(250, (t - k) * 210) + (t - k) * 26, y = t < k ? DK : DK - 130 * Math.sin(cl((t - k) / 1.4) * PI * .62);
    cam = cm(cm(C(x + 90, -190, 1.55), C(x + 90, -190, 1.4), cl(t / k)), C(330, -110, .98), ramp(t, k - .1, k + .8)); shake = t < k ? 2 : 0;
    act = v => { lake(v, () => { t < k ? run(x, y, t) : person(x, y, 'jump', { ...ME, t, worry: 1 }); for (let i = 0; t < k && i < 5; i++) { const q = (t * 3 + i / 5) % 1; seg([[x - 90 - q * 120, y - 60 - i * 48], [x - 150 - q * 120, y - 60 - i * 48]], `rgba(255,255,255,${.8 * (1 - q)})`, 7); } }); const c = A('across') - .15; if (t > c) { const q = ramp(t, c, c + .5); for (let i = 0; i < 7 * q; i++) { const a = 330 + i * 78; seg([[a, -70 - 40 * Math.abs(Math.sin(i))], [a + 34, -70 - 40 * Math.abs(Math.sin(i))]], INK, 20); seg([[a, -70 - 40 * Math.abs(Math.sin(i))], [a + 34, -70 - 40 * Math.abs(Math.sin(i))]], '#ffd23c', 11); } } };
    top = () => { big('RUN ON WATER?', 230, 128, '#fff', pop(t, -1, k)); big('ACROSS THE LAKE?', 230, 112, '#ffd23c', pop(t, k)); };
  }
  if (n === 'lizard') {
    const k = A('slaps') - .1, a = A('air') - .15, X = q => 1500 + (q - s.at) * 420, pk = (k - s.at) * 17, ph = t < k ? PI * 3 - pk + (t - s.at) * 17 : PI * 3 + Math.min(.5, (t - k) * .22), x = t < k ? X(t) : X(k) + (t - k) * 14, f2 = step(ph, 66), f1 = step(ph + PI, 30);
    if (t > k) { f2[1] = 62 * ramp(t, k - .05, k + .25); }
    cam = cm(C(x + 0, -130, 1.75), C(x + 10, -62, 2.3), ramp(t, k - .2, k + .4)); shake = t > k ? 14 * Math.exp(-(t - k) * 4) : 1.5;
    act = v => { back(v, t); deep(v, t); water(v, t, .35); if (t > k) { const d = 66 + 46 * ramp(t, k, a + .3); hole(x + f2[0] + 14, d * ramp(t, k - .05, k + .2), 62); } else for (const f of [f1, f2]) if (f[1] > 0) hole(x + f[0], f[1] + 8, 34); lizard(x, 0, 1, f1, f2, t < k ? t : k + (t - k) * .15); if (t < k) for (let i = 0; i < 4; i++) splash(X(s.at + i * .185) + 30, t - s.at - i * .185, .4); else splash(x + f2[0], (t - k) * .55, .5); };
    top = () => { big('THIS LIZARD CAN!', 230, 120, '#7ddc7a', pop(t, s.at + .1, k)); big('SLAP!', 240, 190, '#ff5a40', pop(t, k, a)); big('AIR POCKET', 230, 145, '#8fe3ff', pop(t, a)); if (t > a) tag(x + f2[0] + 118, 88, 'AIR', { a: pop(t, a), size: 48 }); };
  }
  if (n === 'lift') {
    const p = A('pulls') - .1, c = A('closes') - .1, x = 2700, up = ramp(t, s.at + .1, p), out = ramp(t, p, c - .15), f2 = [mix(-10, 58, out) - 6 * up, mix(62, -62, out)], f1 = [mix(60, 34, out), mix(-54, -30, out)];
    cam = cm(C(x + 10, -62, 2.3), C(x + 10, -80, 2.05), ramp(t, p, c)); shake = t > c ? 9 * Math.exp(-(t - c) * 4) : 0;
    act = v => { back(v, t); deep(v, t); water(v, t, .35); const o = 1 - ramp(t, c - .1, c + .22); if (o > .02) hole(x + 4, 112 * (.4 + .6 * o), 62, o); lizard(x, -12 * up - 14 * out, 1, f1, f2, t * .4); splash(x + 4, t - c - .1, .55); const w = 8 * Math.sin(t * 9); if (t < p) for (const q of [-120, 130]) arrow([x + q, 60 + w], [x + q, 60 + w - 115 * cl(up * 2 + .2)], '#7ddc7a', 14); else if (t < c) arrow([x + 130, 30], [x + 130, 30 - 110 * cl(out * 2 + .15)], '#ffd23c', 14); };
    top = () => { big('PUSHED UP', 230, 150, '#7ddc7a', pop(t, A('up') - .35, p)); big('FOOT OUT FAST', 230, 128, '#ffd23c', pop(t, p, c)); big('HOLE CLOSES', 230, 138, '#8fe3ff', pop(t, c)); };
  }
  if (n === 'heavy') {   // a see-saw on the dock
    const k = A('hundreds') - .15, q = t < k ? 0 : cl((t - k) / .28), a = mix(.2, -.2, q * q) + (t > k + .28 ? .03 * Math.exp(-(t - k - .28) * 5) * Math.sin((t - k) * 26) : 0), x = -700, py = DK - 74, fy = t < k ? (k - t) * (k - t) * 900 : 0;
    cam = cm(C(x, -170, 1.22), C(x, -190, 1.36), u); shake = t > k + .2 ? 20 * Math.exp(-(t - k - .2) * 4) : 0;
    act = v => { lake(v, () => { path([[x - 62, DK], [x, py], [x + 62, DK]]); line(INK, 12); fill('#8a97a6'); g.save(); g.translate(x, py); g.rotate(a); box(-330, -15, 660, 30, 8, INK); box(-323, -8, 646, 16, 5, '#ffd23c'); g.save(); g.translate(255, -15); g.scale(-1, 1); lizard(0, 0, .27, [-20, -5], [30, -5], t * .3); g.restore(); if (t >= k) person(-240, -14, 'stand', { ...ME, t }); g.restore(); if (t < k) person(x - 240, py - Math.sin(-.2) * 0 - 60 - fy, 'jump', { ...ME, t }); }); };
    top = () => { big('100s OF TIMES HEAVIER', 230, 100, '#ff5a40', pop(t, k)); };
  }
  if (n === 'speed') {
    const k = A('sixty') - .15, m = Math.round(65 * cl((t - s.at - .3) / (k - s.at - .2))), x = 3600 + (t - s.at) * 60, hit = cl((t - k) / .1);
    cam = cm(C(x, -190, 1.75), C(x + 10, -160, 1.95), ramp(t, s.at, k)); shake = t > k ? 18 * Math.exp(-(t - k) * 3) : 2 + 3 * u;
    act = v => { back(v, t); deep(v, t); if (t > k) hole(x + 8, 74 * hit, 46); if (t < k) run(x, -4, t * 1.25, { worry: 1 }); else person(x, 40 * hit - 40 + 18, 'stand', { ...ME, t, worry: 1, h1: [-60, -200], h2: [84, -220] }); water(v, t, .32); if (t > k) splash(x + 6, (t - k) * .6, .8); for (let i = 0; t < k && i < 6; i++) splash(3600 + i * 34, ((t - s.at) - i * .5), .4); const w = 7 * Math.sin(t * 10); arrow([x + 128, -190 + w], [x + 128, -24 + w], '#ffd23c', 17); };
    top = () => { pill(W / 2, 200, 'FOOT SPEED', { size: 50, a: pop(t, s.at + .1) }); big('~' + m + ' MPH', 370, 180, t > k ? '#ff5a40' : '#fff', pop(t, s.at + .2)); };
  }
  if (n === 'power') {   // fifteen of you in a pyramid
    const k = A('fifteen') - .15, x0 = -900; cam = cm(C(x0 - 200, -190, 1.9), C(x0, -350, 1.08), ramp(t, k - .3, k + .5)); shake = 1.5;
    act = v => { lake(v, () => { let i = 14; const c = ['#3e7cc2', '#f0a63a', '#5a9c6a', '#8a63a8', '#c99a2e']; for (let r = 4; r >= 0; r--) for (let q = 4 - r; q >= 0; q--, i--) { const a = ease((t - k - i * .07) / .14); if (i === 0 || a > 0) { const x = x0 + (q - (4 - r) / 2) * 158, y = DK - r * 158 - (i ? (1 - a) * 60 : 0); g.globalAlpha = i ? cl(a) : 1; person(x, y, 'stand', { ...ME, t: t + i, s: .53, coat: i ? c[i % 5] : ME.coat, h1: [-62, -300 + 8 * Math.sin(t * 7 + i)], h2: [66, -300 + 8 * Math.sin(t * 7 + i)], worry: 1 }); g.globalAlpha = 1; } } }); };
    top = () => big('15x YOUR POWER', 230, 124, '#ff5a40', pop(t, k));
  }
  if (n === 'sink') {
    const k = A('splash') - .08, o = A('one') - .1, q = t - k; let x, y; if (t < o) { x = -40 - (o - t) * 330; y = DK; } else if (t < k) { const w = (t - o) / (k - o); x = mix(-40, 150, w); y = DK - 95 * Math.sin(w * PI) + 60 * w; } else { x = 150 + 30 * (1 - Math.exp(-q * 3)); y = 400 * (1 - Math.exp(-q * 3.2)); }
    cam = cm(C(60, -160, 1.4), C(170, 130, 1.45), ramp(t, k - .1, k + .5)); shake = q > 0 ? 18 * Math.exp(-q * 4) : 0;
    act = v => { lake(v, () => { t < o ? run(x, y, t) : person(x, y, t < k ? 'jump' : 'float', { ...ME, t: t * 2, worry: 1 }); }, { a: .28 }); splash(150, q * .8, 1.1); if (q > 0) for (let i = 0; i < 18; i++) { const p = (q * .7 + rnd(i)) % 1, by = y - 200 - p * 260; if (by > 14) { g.beginPath(); g.arc(x + (rnd(i + .3) - .5) * 170 + Math.sin(t * 6 + i) * 8, by, 6 + rnd(i + .6) * 11, 0, 7); fill('rgba(235,250,255,.5)'); line('#fff', 3); } } };
    top = () => { big('ONE STEP...', 230, 140, '#fff', pop(t, o, k)); big('SPLASH!', 240, 200, '#8fe3ff', pop(t, k)); };
  }
  if (n === 'moon') {
    const gr = A('gravity') - .1, h = A('scientists') - .1, m = A('weighed') - .1, y = mix(12, -60, ramp(t, A('harness') - .1, m)); if (t < h) { cam = cm(C(170, 150, 1.45), C(170, 170, 1.6), u * 2); act = v => { lake(v, () => person(180, 400, 'float', { ...ME, t, worry: 1 }), { a: .28 }); if (t > gr - .2) for (const q of [10, 350]) arrow([q, 160 + 8 * Math.sin(t * 9)], [q, 160 + 190 * cl((t - gr + .2) / .25) + 8 * Math.sin(t * 9)], '#ff5a40', 22); }; }
    else { cam = cm(C(0, -330, .98), C(0, -260, 1.3), ramp(t, h + .3, m + .6)); act = v => { lab(v, t); beam(); pool(t); runner(t, y, { still: 1, fins: 0 }); pool(t, 1); const l = mix(1, .3, ramp(t, m, m + .8)); arrow([190, -230], [190, -230 + 190 * l], '#ff5a40', 18); if (t > A('harness') - .1) arrow([-150, -130], [-150, -300], '#7ddc7a', 18); }; }
    top = () => { big('GRAVITY!', 230, 180, '#ff5a40', pop(t, gr, h)); big('PULLED UP', 230, 150, '#7ddc7a', pop(t, A('harness') - .1, m)); big('MOON WEIGHT', 230, 140, '#ffd23c', pop(t, m)); };
  }
  if (n === 'fins') {
    const k = A('stayed') - .15; cam = cm(C(20, -90, 2.1), C(0, -170, 1.55), ramp(t, A('running') - .1, A('running') + .7));
    act = v => { lab(v, t); beam(); pool(t); runner(t, 6); pool(t, 1); for (let i = 0; i < 4; i++) { const w = .3, q = (t + i * w / 2) % (w * 2); splash(i % 2 ? 55 : -45, q, .34); } };
    top = () => { tag(150, -44, 'FINS', { a: pop(t, A('fins') - .1, k), size: 50, bg: '#7ddc3a' }); big('RUNNING IN PLACE', 230, 108, '#fff', pop(t, A('running') - .1, k)); big('MOST STAYED UP!', 230, 122, '#7ddc7a', pop(t, k)); };
  }
  if (n === 'end') {
    const k = A('nope') - .05, m = A('in') - .08, y = A('maybe') - .1; if (t < m) { cam = cm(C(170, -30, 1.5), C(170, -20, 1.65), u); shake = t > k ? 12 * Math.exp(-(t - k) * 4) : 0; act = v => lake(v, () => person(190, 190 + Math.sin(t * 3) * 10, 'float', { ...ME, t: t * 1.5, worry: 1 }), { a: .42 }); }
    else { cam = cm(C(0, -190, 1.0), C(0, -190, 1.22), ramp(t, m, m + 1.6)); act = v => { lab(v, t, 1); pool(t); runner(t * .75, 4, { rope: 0 }); pool(t, 1); for (let i = 0; i < 2; i++) splash(i ? 55 : -45, (t * .8 + i * .4) % .8, .45); }; }
    top = () => { big('RUN ON WATER?', 215, 122, '#fff', pop(t, s.at, k)); big('EARTH: NOPE!', 230, 140, '#ff5a40', pop(t, k, m)); big('ON THE MOON...', 230, 124, '#fff', pop(t, m, y)); big('MAYBE!', 240, 200, '#7ddc7a', pop(t, y)); };
  }
  return { cam, shake, act, top };
}
// x
