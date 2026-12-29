// ---------- space above the Earth. The ship is cut open on the left, its hatch at x=0. y=0 is the middle of the hero ----------
const INK = '#15120f', RED = '#d9482f', ME = { i: 1, lamp: 0, hair: '#3a241a', coat: RED, pants: '#2f4a78' };
function space(v, t, o = {}) {
  sky(v, '#0a0d28', '#231a52'); for (let i = 0; i < 130; i++) dot(v.x0 + rnd(i) * (v.x1 - v.x0), v.y0 + rnd(i + .4) * (v.y1 - v.y0), (1.4 + rnd(i + .7) * 3) / V.z, `rgba(255,255,255,${.35 + .5 * Math.abs(Math.sin(t * 1.4 + i))})`);
  if (o.noearth) return; const X = 500, Y = 3150 - (o.lift || 0), R = 2500; dot(X, Y, R + 90, 'rgba(120,190,255,.14)'); dot(X, Y, R + 45, 'rgba(120,190,255,.25)'); dot(X, Y, R, '#2f86cf'); g.save(); g.beginPath(); g.arc(X, Y, R, 0, 7); g.clip();
  for (const [a, r, q] of [[-2.05, 330, 0], [-1.75, 260, 60], [-1.42, 380, 40], [-1.12, 300, 0]]) { const b = a + t * .006; g.beginPath(); g.ellipse(X + Math.cos(b) * (R - 170 - q), Y + Math.sin(b) * (R - 170 - q), r, 130, b + PI / 2, 0, 7); fill('#6fae62'); }
  for (let i = 0; i < 12; i++) { const b = -2.3 + i * .14 + t * .012, r = R - 60 - rnd(i) * 420; g.beginPath(); g.ellipse(X + Math.cos(b) * r, Y + Math.sin(b) * r, 150 + 90 * rnd(i + .2), 26, b + PI / 2, 0, 7); fill('rgba(255,255,255,.75)'); } g.restore();
}
// a face over the kit's face. hx, hy: the head in the person's units
function face(hx, hy, m, t) {
  const L = [hx + 5, hy - 5], Rr = [hx + 22, hy - 5];
  if (m === 'out') { box(hx - 3, hy - 13, 34, 16, 7, '#e9b48c'); for (const p of [L, Rr]) seg([[p[0] - 5, p[1]], [p[0] + 5, p[1] + 2]], INK, 3.5); seg([[hx + 9, hy + 14], [hx + 19, hy + 14]], '#5a2f25', 4); return; }
  for (const p of [L, Rr]) { dot(p[0], p[1], 9.5, INK); dot(p[0], p[1], 7.6, '#fff'); dot(p[0] + (m === 'calm' ? 1 : 2), p[1] + (m === 'scared' ? 0 : 1), m === 'scared' ? 2.8 : 4, INK); }
  if (m === 'scared') { g.beginPath(); g.ellipse(hx + 14, hy + 16, 6, 8, 0, 0, 7); fill('#5a1f1a'); line(INK, 2.5); }
  if (m === 'calm') { g.beginPath(); g.arc(hx + 13, hy + 8, 10, .15, PI - .15); g.closePath(); fill('#fff'); line(INK, 3); }
  if (m === 'puff') { for (const x of [-6, 28]) dot(hx + x, hy + 12, 8, '#e88f78'); dot(hx + 13, hy + 15, 3.4, '#5a1f1a'); }
}
// the hero, middle of the body at x, y. fat 0..1, mood, rot, s, suit
function me(x, y, t, o = {}) {
  const s = o.s || 1, f = o.fat || 0, pose = o.pose || 'float', hx = pose === 'float' ? 16 : 6, hy = pose === 'float' ? -296 : -298 + Math.sin(t * 2 + 1.7) * 2;
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s * (1 + .3 * f), s * (1 + .12 * f)); g.translate(0, 165);
  if (o.suit) { box(-62, -262, 60, 130, 18, INK); box(-55, -255, 50, 116, 14, '#b9c4d2'); }
  person(0, 0, pose, { ...ME, ...(o.suit ? { coat: '#f4f7fa', pants: '#dfe6ee' } : {}), t, h1: o.h1, h2: o.h2 });
  if (f > 0) { const w = 34 + 34 * f; g.beginPath(); g.ellipse(4, -198, w, 60 + 8 * f, 0, 0, 7); fill(RED); line(INK, 5); g.beginPath(); g.ellipse(4 + w * .35, -222, w * .2, 14, .5, 0, 7); fill('rgba(255,255,255,.3)'); }
  if (o.mood) face(hx, hy, o.mood, t);
  if (o.suit) { dot(hx, hy + 2, 50, 'rgba(160,220,255,.25)'); g.beginPath(); g.arc(hx, hy + 2, 50, 0, 7); line(INK, 13); line('#f4f7fa', 7); g.beginPath(); g.arc(hx, hy + 2, 38, -1.2, -.4); line('rgba(255,255,255,.9)', 5); box(-14, -200, 40, 24, 5, INK); box(-10, -196, 14, 16, 3, '#ff5a40'); box(8, -196, 14, 16, 3, '#7ddc7a'); }
  g.restore();
}
// the ship. open: 0 closed to 1 hatch open
function ship(t, open, o = {}) {
  path([[-2100, -420], [-120, -420], [40, -300], [40, 300], [-120, 420], [-2100, 420]]); fill('#dfe5ec'); g.lineJoin = 'round'; line(INK, 14); path([[-2100, -350], [-140, -350], [-30, -265], [-30, 215], [-2100, 215]]); fill('#f3e7cf'); line(INK, 9);
  g.fillStyle = '#8693a3'; g.fillRect(-2100, 219, 2068, 60); g.fillStyle = INK; g.fillRect(-2100, 211, 2070, 10); for (let i = 0; i < 9; i++) box(-1980 + i * 200, 320, 110, 50, 10, '#b7c1cd');
  box(-760, -240, 300, 190, 30, INK); box(-748, -228, 276, 166, 22, '#0f1640'); for (let i = 0; i < 9; i++) dot(-730 + rnd(i) * 240, -212 + rnd(i + .3) * 130, 3, '#fff');
  box(-410, -250, 150, 210, 14, INK); box(-402, -242, 134, 194, 10, '#4d5866'); for (let i = 0; i < 9; i++) box(-388 + i % 3 * 40, -226 + (i / 3 | 0) * 50, 28, 28, 6, ['#ff5a40', '#7ddc7a', '#ffd23c'][(i + Math.floor(t * 4 + i * .7)) % 3]);
  box(-1010, 0, 40, 215, 14, '#33507e'); box(-1010, 110, 170, 40, 14, '#3e6196');
  // the hole and the door
  g.fillStyle = '#0c1030'; g.fillRect(-42, -205, 94, 405); for (const y of [-212, 200]) { box(-52, y - 8, 112, 24, 8, INK); box(-46, y - 2, 100, 12, 4, '#ffd23c'); }
  if (open < 1 && open >= 0) { g.save(); g.translate(5, 0); g.globalAlpha = open > 0 ? 1 - open : 1; box(-24, -200, 48, 400, 10, INK); box(-16, -192, 32, 384, 7, '#ff9a3c'); dot(0, 0, 20, INK); g.restore(); }
  if (open > 0) { g.save(); g.translate(56, -205); g.rotate(-mix(0, .6, open)); box(-6, -16, 330, 44, 12, INK); box(2, -8, 314, 28, 8, '#ff9a3c'); dot(270, 6, 18, INK); g.restore(); }
}
function air(t, k, n = 40) { for (let i = 0; i < n; i++) { const q = (t - k) * (.9 + rnd(i) * .8) - rnd(i + .2) * .7; if (q > 0 && q < 1.2) { const x = -260 + q * 1300, y = (rnd(i + .5) - .5) * (300 + q * 500); seg([[x, y], [x + 70, y * 1.05]], `rgba(190,232,255,${.85 * (1 - q / 1.2)})`, 9); } } }
function friend(x, y, t, reach) { person(x, y, 'stand', { i: 4, lamp: 0, hair: '#c98a3c', long: 1, coat: '#5a9c7a', pants: '#2c3446', t, s: 1.05, h1: reach ? [66, -200] : undefined, h2: reach ? [100, -196] : undefined }); }
function bubbles(cx, cy, w, h, t, n, r = 9) { for (let i = 0; i < n; i++) { const q = (t * (.7 + rnd(i) * .6) + rnd(i + .3)) % 1, x = cx + (rnd(i + .5) - .5) * w, y = cy + h * (.5 - q); g.beginPath(); g.arc(x, y, r * (.5 + q), 0, 7); fill(`rgba(210,242,255,${.75 * Math.sin(q * PI)})`); line(`rgba(21,18,15,${.7 * Math.sin(q * PI)})`, 2.5); } }
const ring4 = (cx, cy, r0, r1, n, c, w, off = 0) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + off; arrow([cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1], c, w); } };
// a big head seen from the side, cut open: the mouth. x, y is the middle of the head
function head(t, o = {}) {
  const skin = '#e9b48c'; box(-150, 230, 210, 500, 60, INK); box(-138, 220, 186, 500, 50, skin); path([[-520, 640], [-160, 440], [90, 440], [420, 640], [460, 1500], [-560, 1500]]); fill(RED); line(INK, 14);
  const P = () => { g.beginPath(); g.moveTo(-60, -340); g.bezierCurveTo(140, -350, 255, -250, 252, -110); g.lineTo(330, 15); g.quadraticCurveTo(345, 50, 262, 58); g.lineTo(272, 92); g.lineTo(120, 104); g.lineTo(262, 236); g.quadraticCurveTo(250, 330, 120, 345); g.bezierCurveTo(-240, 360, -340, 180, -335, -40); g.bezierCurveTo(-330, -240, -210, -340, -60, -340); g.closePath(); };
  P(); fill(skin); line(INK, 16);
  path([[262, 84], [90, 92], [-40, 150], [60, 238], [246, 232]]); fill('#7a241f'); line(INK, 9); box(170, 78, 84, 32, 8, '#fff'); 
  g.beginPath(); g.moveTo(-10, 232); g.quadraticCurveTo(60, 120, 200, 150); g.quadraticCurveTo(330, 160, 372, 226); g.quadraticCurveTo(372, 268, 300, 252); g.quadraticCurveTo(180, 216, 120, 262); g.closePath(); fill('#ff7f86'); line(INK, 9); seg([[90, 186], [200, 178], [310, 212]], '#d9535f', 7);
  dot(150, -90, 56, INK); dot(150, -90, 47, '#fff'); dot(168 + 5 * Math.sin(t * 3), -72, 21, INK); dot(175 + 5 * Math.sin(t * 3), -80, 7, '#fff'); seg([[84, -188], [150, -212], [214, -190]], '#3a241a', 22);
  g.beginPath(); g.moveTo(-345, 60); g.bezierCurveTo(-420, -330, -120, -480, 120, -400); g.quadraticCurveTo(230, -360, 256, -236); g.quadraticCurveTo(120, -300, -40, -216); g.quadraticCurveTo(-160, -120, -170, 40); g.closePath(); fill('#3a241a'); line(INK, 12); g.beginPath(); g.ellipse(-130, 20, 46, 66, 0, 0, 7); fill(skin); line(INK, 9); seg([[-150, -8], [-118, 10], [-136, 44]], '#b5764e', 8);
  bubbles(290, 130, 190, 200, t, 22, 20);
}
// chest cut open with lungs. k 1 = normal size, burst 0/1
function chest(t, k, tear) {
  box(-90, -480, 180, 200, 40, INK); box(-78, -490, 156, 210, 34, '#e9b48c'); path([[-430, -210], [-110, -320], [110, -320], [430, -210], [470, 700], [-470, 700]]); fill(RED); g.lineJoin = 'round'; line(INK, 16);
  g.save(); g.beginPath(); g.roundRect(-330, -230, 660, 640, 120); fill('#7a2a26'); line(INK, 12); g.clip(); for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(0, -60 + i * 130, 330, 60, 0, PI * .08, PI * .92); line('rgba(255,240,215,.25)', 26); } g.restore();
  seg([[0, -470], [0, -130]], INK, 52); seg([[0, -470], [0, -130]], '#cfeaf5', 36); for (const d of [-1, 1]) { seg([[0, -130], [d * 90, -40]], INK, 42); seg([[0, -130], [d * 90, -40]], '#cfeaf5', 26); }
  for (const d of [-1, 1]) { g.save(); g.translate(d * 60, 40); g.scale(d * k, k); if (tear) g.rotate(Math.sin(t * 40 + d) * .02); g.beginPath(); g.moveTo(10, -120); g.bezierCurveTo(80, -190, 190, -20, 190, 150); g.bezierCurveTo(190, 220, 90, 190, 20, 150); g.bezierCurveTo(0, 90, 40, 0, 10, -120); g.closePath(); fill(tear ? '#ff8f8f' : '#ffb3ae'); line(INK, 11 / k); if (tear) { const z = [[150, -30], [105, 5], [140, 40], [90, 75], [130, 120]]; seg(z, INK, 20); seg(z, '#fff', 8); } g.restore(); }
  for (let i = 0; i < 34; i++) { const d = i % 2 ? 1 : -1, a = rnd(i) * 6.3, r = Math.sqrt(rnd(i + .4)); dot(d * (60 + k * (105 + Math.cos(a) * 62 * r)) + 5 * Math.sin(t * 6 + i), 40 + k * (50 + Math.sin(a) * 95 * r) + 5 * Math.cos(t * 5 + i * 2), 9, INK); dot(d * (60 + k * (105 + Math.cos(a) * 62 * r)) + 5 * Math.sin(t * 6 + i), 40 + k * (50 + Math.sin(a) * 95 * r) + 5 * Math.cos(t * 5 + i * 2), 6, '#dff6ff'); }
}
// ---------- story ----------
function scene(t) {
  const s = cur(t), n = s.name, u = cl((t - s.at) / (s.len + .2)), A = (w, k) => at(n, w, k); let cam = C(0, 0, 1), shake = 0, act = () => { }, top = () => { };
  if (n === 'hook') {
    const k = A('flies') - .1, z = A('no') - .2, e = A('explode') - .3, q = t - k, x = t < k ? -190 : -190 + 950 * (1 - Math.exp(-q * 1.5)), rot = t < k ? 0 : 5.9 * (1 - Math.exp(-q * 1.1)) + .1;
    cam = cm(cm(C(-60, -20, 1.25), C(300, 0, .98), ramp(t, k, k + .8)), C(x, -10, 2.1), ramp(t, e - .3, e + .4)); shake = t > k ? 18 * Math.exp(-q * 2.5) : 0;
    act = v => { space(v, t); ship(t, t < k ? 0 : ramp(t, k, k + .25)); if (t > k) air(t, k); if (t > e) { const r = 165 + 22 * Math.sin(t * 16); g.save(); g.globalAlpha = .82 + .15 * Math.sin(t * 16); star(x, 0, r * 1.35, '#ff5a40'); star(x, 0, r, '#ffd23c'); g.restore(); } me(x, t < k ? 32 : 0, t, { mood: 'scared', rot: t < k ? 0 : t > e ? (rot - 2 * PI) * .6 : rot, pose: t < k ? 'stand' : 'float' }); };
    top = () => { big('NO SPACESUIT!', 230, 134, t < z ? '#fff' : '#ffd23c', pop(t, -1, e)); big('DO YOU EXPLODE?', 230, 122, '#ff5a40', pop(t, e)); };
  }
  if (n === 'skin') {
    const r = A('real') - .25, k = A('nope') - .08, h = A('skin') - .1, b = A('do') - .05; cam = t < r ? C(0, 0, 1.15) : cm(C(0, -10, 1.9), C(0, -10, 2.25), ramp(t, k, h)); shake = t > b && t < r ? 14 * Math.exp(-(t - b) * 4) : t > k ? 12 * Math.exp(-(t - k) * 4) : 0;
    act = v => {
      if (t < r) { sky(v, '#1b1220', '#2c1a2c'); g.fillStyle = 'rgba(255,240,190,.10)'; path([[-60, 1100], [-420, -300], [420, -300], [60, 1100]]); g.fill(); box(-424, -314, 848, 628, 18, INK); box(-404, -294, 808, 588, 8, '#fff6dc'); box(-388, -278, 776, 556, 4, '#2a2358'); for (let i = 0; i < 30; i++) dot(-380 + rnd(i) * 760, -270 + rnd(i + .4) * 540, 3, '#fff');
        if (t < b) me(0, 10, t, { fat: ramp(t, s.at - .2, b), mood: 'scared', s: 1.15 }); else { const q = cl((t - b) / .12); star(0, 0, 250 * q, '#ff5a40'); star(0, 0, 165 * q, '#ffd23c'); }
        for (let i = 0; i < 7; i++) { const x = -420 + i * 140, y = 560 + 26 * (i % 2); dot(x, y, 58, '#0c0810'); box(x - 82, y + 50, 164, 400, 50, '#0c0810'); } }
      else { space(v, t, { lift: 330 }); const q = cl((t - h) / .3); if (q > 0) { g.save(); g.globalAlpha = q * (.55 + .25 * Math.sin(t * 7)); g.lineCap = 'round'; g.beginPath(); g.ellipse(5, -5, 135, 205, 0, 0, 7); line('#8fe3ff', 16); g.restore(); ring4(5, -5, 192, 150, 8, '#8fe3ff', 9, PI / 8); } me(0, 0, t, { mood: t > k ? 'calm' : 'scared' }); }
    };
    top = () => { big('IN THE MOVIES', 230, 134, '#ffd23c', pop(t, s.at, r)); big('NOPE!', 240, 210, '#ff5a40', pop(t, k, h)); big('SKIN HOLDS YOU', 230, 122, '#8fe3ff', pop(t, h)); };
  }
  if (n === 'puff') {
    const p = A('pressing') - .1, w = A('water') - .1, k = A('puff') - .1, z = A('twice') - .15, f = .15 * ramp(t, w, w + 1) + .85 * ramp(t, k, z + .4); cam = cm(C(0, -10, 1.75), C(0, -10, 1.95), u); shake = t > k && t < z + .5 ? 3 : 0;
    act = v => { space(v, t, { lift: 330 }); const a = 1 - ramp(t, p + .35, p + .8); if (a > 0) { g.save(); g.globalAlpha = a; ring4(5, -5, 235 + 60 * (1 - a), 165 + 60 * (1 - a), 8, '#8fe3ff', 12, PI / 8); g.restore(); } if (t > k) for (const d of [-1, 1]) arrow([d * 175, -20], [d * (215 + 10 * Math.sin(t * 9)), -20], '#ff9a3c', 13); me(0, 0, t, { fat: f, mood: f > .4 ? 'puff' : 'scared' }); if (t > w) bubbles(5, -30, 60 + 70 * f, 120, t, 16, 9);
      if (t > z) { g.save(); g.globalAlpha = .9 * cl((t - z) / .2); g.setLineDash([14, 14]); g.beginPath(); g.ellipse(5, -34, 38, 72, 0, 0, 7); line('#fff', 6); g.setLineDash([]); g.restore(); } };
    top = () => { big('NO AIR PUSHING', 230, 122, '#8fe3ff', pop(t, p, w)); big('WATER TURNS TO GAS', 230, 100, '#fff', pop(t, w, k)); big('UP TO 2x!', 230, 180, '#ff9a3c', pop(t, z)); };
  }
  if (n === 'tongue') {
    const k = A('boils') - .1, c = A('heat') - .3, p = A('pressure') - .15; cam = cm(cm(C(60, 40, 1.05), C(150, 40, 1.22), ramp(t, k - .3, k + .5)), C(100, 60, 1.12), ramp(t, c, c + .6)); shake = t > k ? 3 : 0;
    act = v => { space(v, t, { noearth: 1 }); head(t); };
    top = () => { big('IT BOILS!', 230, 170, '#ff5a40', pop(t, k, c)); big('NOT HOT', 230, 170, '#8fe3ff', pop(t, c, p)); big('NO PRESSURE', 230, 142, '#ffd23c', pop(t, p)); };
  }
  if (n === 'freeze') {
    const k = A('nope') - .08, h = A('no') - .1, w = A('away') - .3; cam = cm(C(0, -10, 1.75), C(0, -10, 1.95), ramp(t, k, k + .6)); shake = t > k ? 14 * Math.exp(-(t - k) * 4) : 0;
    act = v => { space(v, t, { lift: 330 }); if (t > k) for (let i = 4; i > 0; i--) { g.beginPath(); g.ellipse(5, -5, 100 + i * 24, 170 + i * 22 + 5 * Math.sin(t * 4 + i), 0, 0, 7); fill(`rgba(255,140,50,${.13 * ramp(t, k + .2, k + .9)})`); } me(0, 0, t, { mood: t > k ? 'calm' : 'scared' });
      const X = [[-150, -205], [110, -215], [165, -150], [160, 190], [100, 215], [-140, 205], [-170, 130]]; if (t < k) { g.save(); g.globalAlpha = .75 * ramp(t, s.at, s.at + .5); path(X); fill('rgba(150,215,255,.75)'); line('#e8f8ff', 12); seg([[-110, -150], [-60, -170]], '#fff', 12); seg([[-120, -90], [-20, -150]], '#fff', 9); g.restore(); } else { const q = t - k; if (q < 1) for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, r = 130 + q * 700, x = Math.cos(a) * r, y = Math.sin(a) * r * 1.2; g.save(); g.translate(x, y); g.rotate(a + q * 5); g.globalAlpha = 1 - q; path([[-26, 20], [0, -30], [28, 16]]); fill('#bfe9ff'); line('#fff', 5); g.restore(); } }
      if (t > h) for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI + PI / 6, r = 178 + 22 * Math.abs(Math.sin(t * 5 + i)); g.save(); g.globalAlpha = ramp(t, h, h + .3); const p = [Math.cos(a) * r, Math.sin(a) * r * 1.15]; arrow([p[0] * .8, p[1] * .8], p, '#ff9a3c', 10); g.restore(); } };
    top = () => { big('FROZEN SOLID?', 230, 136, '#8fe3ff', pop(t, s.at + .1, k)); big('NOPE!', 240, 210, '#ff5a40', pop(t, k, h)); big('HEAT LEAVES SLOWLY', 230, 100, '#ff9a3c', pop(t, h)); };
  }
  if (n === 'breath') {
    const k = A('expands') - .1, r = A('tear') - .1, q = ramp(t, k, r); cam = cm(C(0, -50, 1.1), C(0, -60, 1.2), u); shake = t > r ? 20 * Math.exp(-(t - r) * 3.5) : q * 4;
    act = v => { space(v, t, { noearth: 1 }); chest(t, mix(.82, 1.32, q) + .02 * Math.sin(t * 5), t > r); if (t > k) for (const d of [-1, 1]) for (const y of [20, 160]) arrow([d * 300, y], [d * (385 + 8 * Math.sin(t * 9)), y], '#ffd23c', 16); if (t > r && t < r + .35) for (const d of [-1, 1]) star(d * 200, 120, 110 * cl((t - r) / .08)); };
    top = () => { big("DON'T HOLD IT!", 230, 126, '#ffd23c', pop(t, A('hold') - .25, k)); big('AIR EXPANDS', 230, 146, '#8fe3ff', pop(t, k, r)); big('LUNGS TEAR', 230, 156, '#ff5a40', pop(t, r)); };
  }
  if (n === 'clock') {
    const o = A('oxygen') - .2, k = A('within') - .1, b = A('black') - .1, q = cl((t - k) / (b - k)), sec = Math.round(15 * q); cam = cm(C(0, -25, 1.6), C(0, -30, 1.85), u);
    act = v => { space(v, t, { lift: 260 }); me(0, 40, t, { mood: t > b ? 'out' : 'scared', rot: .25 * ramp(t, b, b + .8) }); const m = 1 - Math.max(0, q); for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI + t * .5, on = i / 12 < m; if (on) { const x = Math.cos(a) * 200, y = 30 + Math.sin(a) * 235; dot(x, y, 29, INK); dot(x, y, 24, '#8fe3ff'); font(26); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = INK; g.fillText('O₂', x, y + 1); } } if (t > b) { g.fillStyle = `rgba(4,5,18,${.55 * ramp(t, b, b + .5)})`; g.fillRect(v.x0 - 5, v.y0 - 5, v.x1 - v.x0 + 10, v.y1 - v.y0 + 10); } };
    top = () => { big('NO OXYGEN', 230, 156, '#8fe3ff', pop(t, o, k)); big(`${sec} SECONDS`, 230, 150, t > b ? '#ff5a40' : '#ffd23c', pop(t, k)); };
  }
  if (n === 'rescue') {
    const p = A('pulls') - .1, k = A('ninety') - .15, e = A('survive') - .15, q = ramp(t, p, k + .5), x = mix(470, -225, q), y = mix(-20, 20, q); cam = cm(C(130, 0, .98), C(-300, -10, 1.35), ramp(t, p + .3, k + .7));
    act = v => { space(v, t); ship(t, t < k + .7 ? 1 : 1 - ramp(t, k + .7, k + 1)); friend(-430, 211, t, 1); if (q < 1) { const m = [-325, 5]; seg([m, [(m[0] + x) / 2, 40 * (1 - q)], [x - 30, y - 10]], INK, 19); seg([m, [(m[0] + x) / 2, 40 * (1 - q)], [x - 30, y - 10]], '#ffd23c', 10); } me(x, t > e ? 46 : y, t, { mood: t > e ? 'calm' : 'out', pose: t > e ? 'stand' : 'float', rot: t > e ? 0 : .25 * (1 - q), h2: [60, -210] }); if (t > k + .9) for (let i = 0; i < 26; i++) dot(-900 + rnd(i) * 830 + 12 * Math.sin(t * 3 + i), -330 + rnd(i + .4) * 500 + 12 * Math.cos(t * 2 + i), 6, 'rgba(120,190,240,.8)'); };
    top = () => { big('PULL!', 230, 180, '#ffd23c', pop(t, p, k)); big('90 SECONDS', 230, 156, '#ffd23c', pop(t, k, e)); big('YOU MAY LIVE', 230, 140, '#7ddc7a', pop(t, e)); };
  }
  if (n === 'end') {
    const k = A('nope') - .08, w = A('suit') - .35, X = 620; cam = cm(C(X - 40, -10, 1.35), C(X, -10, 1.95), ramp(t, k - .2, w)); shake = t > k ? 12 * Math.exp(-(t - k) * 4) : 0;
    act = v => { space(v, t, { lift: 200 }); if (t > w && t < w + .35) star(X, 0, 330 * cl((t - w) / .12), '#fff'); me(X, 0, t, { mood: t > k ? 'calm' : 'scared', suit: t > w + .08, rot: .06 * Math.sin(t * 2) }); };
    top = () => { big('DO YOU EXPLODE?', 230, 122, '#fff', pop(t, s.at, k)); big('NOPE!', 240, 210, '#ff5a40', pop(t, k, w)); big('BRING THE SUIT!', 230, 122, '#7ddc7a', pop(t, w)); };
  }
  return { cam, shake, act, top };
}
