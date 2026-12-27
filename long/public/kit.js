// Shared drawing kit. Everything is a function of the time only. See .claude/skills/newton-long/kit.md
const Q = new URLSearchParams(location.search), W = 1920, H = 1080, cv = document.getElementById('c'); cv.width = +Q.get('w') || W; cv.height = +Q.get('h') || H;
const g = cv.getContext('2d'), K = cv.width / W, PI = Math.PI;
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = u => (u = cl(u), u * u * (3 - 2 * u)), mix = (a, b, u) => a + (b - a) * u, ramp = (t, a, b) => ease((t - a) / (b - a));
const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
let T, S = {}, tile;
const at = (n, w, k = 0) => { const s = S[n]; if (!w) return s.at; const h = s.words.filter(x => x[0].toLowerCase().replace(/[^a-z0-9]/g, '') === w); if (!h.length) throw Error(`the word "${w}" is not in the scene "${n}"`); return (h[k] || h[0])[1]; };
function makeTile() { const c = document.createElement('canvas'); c.width = c.height = 512; const p = c.getContext('2d'); for (let i = 0; i < 2600; i++) { const x = rnd(i) * 512, y = rnd(i + .3) * 512, r = .6 + rnd(i + .6) * 2.4; p.fillStyle = rnd(i + .8) > .5 ? 'rgba(255,240,215,.07)' : 'rgba(0,0,0,.12)'; for (const a of [0, -512]) for (const b of [0, -512]) { p.beginPath(); p.ellipse(x + a + (a ? 0 : 0), y + b, r * 2.2, r, 0, 0, 7); p.fill(); } } return c; }
// ---------- basic drawing ----------
const path = (pts, close = 1) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if (close) g.closePath(); };
const fill = c => { g.fillStyle = c; g.fill(); }, line = (c, w) => { g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
const seg = (pts, c, w) => { g.lineJoin = g.lineCap = 'round'; path(pts, 0); line(c, w); };
const box = (x, y, w, h, r, c) => { g.beginPath(); g.roundRect(x, y, w, h, r); fill(c); };
const dot = (x, y, r, c) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); fill(c); };
function joint(a, b, l, bend) { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy), 2 * l - .1) || 1, h = Math.sqrt(l * l - d * d / 4); return [(a[0] + b[0]) / 2 + bend * dy / d * h, (a[1] + b[1]) / 2 - bend * dx / d * h]; }
const COATS = ['#d9622b', '#2f7f86', '#c99a2e', '#5b6fa8', '#b5493f', '#4f8a57', '#8a6a4a', '#7b5a94', '#3f7fae'], SKIN = ['#e0a987', '#c98d6a', '#edbd9c', '#b57d5b'], HATS = ['#f3c12f', '#f4f1e8', '#ef8b2c'];
// a person. y is the floor under the feet. dir 1 looks right
function person(x, y, pose, o = {}) {
  const i = o.i || 0, d = o.dir || 1, t = o.t || 0, s = o.s || 1, b = Math.sin(t * 2 + i * 1.7) * 2; let hip, neck, head, f1, f2, h1, h2;
  if (pose === 'stand') { hip = [0, -150]; neck = [2, -258 + b]; head = [6, -298 + b]; f1 = [-24, 0]; f2 = [24, 0]; h1 = o.h1 || [-34, -148]; h2 = o.h2 || [40, -150]; }
  else if (pose === 'walk') { const p = t * 9 + i; hip = [0, -148 + Math.abs(Math.sin(p)) * 6]; neck = [14, -256]; head = [22, -296]; f1 = [Math.sin(p) * 62, Math.min(0, -Math.cos(p) * 34)]; f2 = [-Math.sin(p) * 62, Math.min(0, Math.cos(p) * 34)]; h1 = [-Math.sin(p) * 50 + 12, -170]; h2 = [Math.sin(p) * 50 + 20, -170]; }
  else if (pose === 'crouch') { hip = [-32, -92]; neck = [34, -150 + b]; head = [64, -168 + b]; f1 = [-50, 0]; f2 = [22, 0]; h1 = o.h1 || [58, -66]; h2 = o.h2 || [92, -84]; }
  else if (pose === 'run') { const p = t * 11 + i * 1.3; hip = [-30, -90 + Math.abs(Math.sin(p)) * 5]; neck = [40, -146]; head = [72, -162]; f1 = [-18 + Math.sin(p) * 60, Math.min(0, -Math.cos(p) * 30)]; f2 = [-18 - Math.sin(p) * 60, Math.min(0, Math.cos(p) * 30)]; h1 = [46 - Math.sin(p) * 48, -78]; h2 = [58 + Math.sin(p) * 48, -84]; }
  else if (pose === 'float') { const q = t * 1.6 + i; hip = [0, -150]; neck = [10, -256]; head = [16, -296]; f1 = [-46 + Math.sin(q) * 14, -34]; f2 = [34 - Math.sin(q) * 16, -14]; h1 = [-84, -236 + Math.sin(q * 1.3) * 22]; h2 = [98, -262 - Math.sin(q * 1.2) * 22]; }
  else if (pose === 'jump') { hip = [0, -150]; neck = [6, -258]; head = [10, -298]; f1 = [-34, -26]; f2 = [22, -8]; h1 = [-62, -318]; h2 = [74, -330]; }
  else if (pose === 'lie') { hip = [22, -32]; neck = [-86, -34]; head = [-134, -36]; f1 = [172, -14]; f2 = [172, -20]; h1 = [-20, -8]; h2 = [6, -12]; }
  else { hip = [0, -20]; neck = [-12, -118 + b]; head = [0, -156 + b]; f1 = [84, 0]; f2 = [66, 0]; h1 = o.h1 || [56, -66]; h2 = o.h2 || [48, -58]; }
  g.save(); g.translate(x, y); g.scale(d * s, s); const c = o.coat || COATS[i % 9], sk = SKIN[i % 4], leg = pose === 'sit' || pose === 'crouch' || pose === 'run' ? 72 : 78, pants = o.pants || '#2c3446', kn = 1;
  const limb = (a, e, l, bend, col, w) => { const m = joint(a, e, l, bend); seg([a, m, e], '#15120f', w + 7); seg([a, m, e], col, w); return m; }, sh = [neck[0], neck[1] + 14];
  limb(sh, h1, 58, -1, shade(c, -.25), 21); dot(h1[0], h1[1], 12, sk); limb(hip, f1, leg, kn, shade(pants, -.2), 27); box(f1[0] - 14, f1[1] - 15, 40, 16, 6, '#15120f');
  seg([hip, sh], '#15120f', 65); seg([hip, sh], c, 57); { const mx = mix(hip[0], sh[0], .45), my = mix(hip[1], sh[1], .45), a = Math.atan2(sh[1] - hip[1], sh[0] - hip[0]) + PI / 2; g.save(); g.translate(mx, my); g.rotate(a); if (!o.hair) { g.fillStyle = '#e8e4a0'; g.fillRect(-28, -5, 56, 9); } g.restore(); }
  limb(hip, f2, leg, kn, pants, 27); box(f2[0] - 14, f2[1] - 15, 40, 16, 6, '#1d1915');
  dot(head[0], head[1], 33, '#15120f'); dot(head[0], head[1], 29.5, sk);
  if (i % 3 !== 1) { g.beginPath(); g.arc(head[0], head[1], 29.5, .15, PI * .92); g.quadraticCurveTo(head[0] - 6, head[1] + 4, head[0] + 29, head[1] + 5); fill(['#3a2a20', '#7a5a3c', '#55504b'][i % 3]); }
  const blink = (t * .37 + i * .29) % 1 > .965; g.fillStyle = '#15120f'; if (blink) g.fillRect(head[0] + 8, head[1] - 4, 14, 3); else { dot(head[0] + 9, head[1] - 4, 3.6, '#15120f'); dot(head[0] + 21, head[1] - 4, 3.6, '#15120f'); }
  if (o.worry) seg([[head[0] + 11, head[1] + 14], [head[0] + 21, head[1] + 13]], '#5a2f25', 4);
  if (o.hair) { g.beginPath(); g.arc(head[0] - 3, head[1] - 5, 34, PI * .86, -.12); g.quadraticCurveTo(head[0] + 14, head[1] - 20, head[0] - 8, head[1] - 8); g.quadraticCurveTo(head[0] - 18, head[1] + 4, head[0] - 26, head[1] + (o.long ? 40 : 10)); g.closePath(); fill(o.hair); line('#15120f', 3.5); } else { const hat = o.hat || HATS[i % 3]; g.beginPath(); g.arc(head[0] - 1, head[1] - 9, 33, PI, 0); g.closePath(); fill(hat); line('#15120f', 3.5); seg([[head[0] - 36, head[1] - 9], [head[0] + 44, head[1] - 9]], '#15120f', 11); seg([[head[0] - 35, head[1] - 9], [head[0] + 43, head[1] - 9]], hat, 6); }
  limb(sh, h2, 58, -1, c, 21); dot(h2[0], h2[1], 12, sk);
  if (o.hold) o.hold(h2, h1);
  if (o.lamp !== 0) { const lx = head[0] + 33, ly = head[1] - 20, a = o.aim || .12; dot(lx, ly, 7, '#fffbe0'); g.save(); g.globalCompositeOperation = 'lighter'; g.translate(lx, ly); g.rotate(a); const R = o.beam || 420, q = g.createRadialGradient(0, 0, 4, 0, 0, R); q.addColorStop(0, 'rgba(255,236,170,.27)'); q.addColorStop(.4, 'rgba(255,226,150,.085)'); q.addColorStop(1, 'rgba(255,220,140,0)'); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, R, -.3, .3); g.closePath(); fill(q); g.restore(); }
  g.restore();
}
function shade(h, k) { const n = parseInt(h.slice(1), 16), f = v => Math.round(cl(k < 0 ? v * (1 + k) : v + (255 - v) * k, 0, 255)); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})`; }

const pop = (t, a, b = 1e9) => Math.min(cl((t - a) / .18), cl((b - t) / .15));
const C = (x, y, z) => ({ x, y, z }), cm = (a, b, k) => C(mix(a.x, b.x, k), mix(a.y, b.y, k), Math.exp(mix(Math.log(a.z), Math.log(b.z), k)));
const cur = t => { let s = T.scenes[0]; for (const q of T.scenes) if (t >= q.at - .06) s = q; return s; };
const sky = (v, a, b) => { const q = g.createLinearGradient(0, v.y0, 0, v.y1); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(v.x0 - 5, v.y0 - 5, v.x1 - v.x0 + 10, v.y1 - v.y0 + 10); };
const cloud = (x, y, k, c = 'rgba(255,255,255,.88)') => { for (const [a, b, r] of [[0, 0, 44], [50, 8, 34], [-48, 10, 32], [20, -22, 30]]) dot(x + a * k, y + b * k, r * k, c); };
const star = (x, y, r, c = '#ffd23c') => { const p = []; for (let i = 0; i < 16; i++) { const a = i / 16 * 2 * PI, q = i % 2 ? r * .5 : r; p.push([x + Math.cos(a) * q, y + Math.sin(a) * q]); } path(p); fill(c); line('#15120f', 5); };
// ---------- text ----------
const font = (s, w = 900) => { g.font = `${w} ${s}px M`; };
let V; const scr = (x, y) => [(x - V.x) * V.z + W / 2, (y - V.y) * V.z + V.cy];
function pill(x, y, s, o = {}) { const a = o.a ?? 1; if (a <= 0) return; const z = o.size || 42; g.save(); g.globalAlpha = cl(a); font(z, 800); const w = g.measureText(s).width + z * 1.1; g.translate(cl(x, w / 2 + 24, W - w / 2 - 24), y); const k = .7 + .3 * ease(a); g.scale(k, k); g.beginPath(); g.roundRect(-w / 2, -z * .82, w, z * 1.64, o.r ?? z * .4); g.fillStyle = o.bg || '#fff'; g.fill(); g.lineWidth = 6; g.strokeStyle = '#15120f'; g.stroke(); g.fillStyle = o.fg || '#15120f'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, z * .05); g.restore(); }
const tag = (x, y, s, o) => { const p = scr(x, y); pill(p[0], p[1], s, o); };
function big(s, y, z, c, a = 1, x = W / 2, mw = 1760) { if (a <= 0) return; g.save(); g.globalAlpha = cl(a); font(z); { const w = g.measureText(s).width; if (w > mw) { z *= mw / w; font(z); } } g.translate(x, y); const k = 1.2 - .2 * ease(a); g.scale(k, k); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = z * .2; g.strokeStyle = '#15120f'; g.strokeText(s, 0, 0); g.fillStyle = c; g.fillText(s, 0, 0); g.restore(); }
function arrow(a, b, c, w, two) { seg([a, b], '#15120f', w + 8); seg([a, b], c, w); const h = (p, q) => { const n = Math.atan2(q[1] - p[1], q[0] - p[0]), f = s => [q[0] - Math.cos(n + s) * w * 3.2, q[1] - Math.sin(n + s) * w * 3.2]; seg([f(.6), q, f(-.6)], '#15120f', w + 8); seg([f(.6), q, f(-.6)], c, w); }; h(a, b); if (two) h(b, a); }
function captions(t) {
  for (const s of T.scenes) { const n = s.words.length; let i = 0; while (i < n) { let j = i + 1, c = s.words[i][0].length; while (j < n && j - i < 7 && c + s.words[j][0].length < 34 && !/[.,?!]$/.test(s.words[j - 1][0].replace(/^(p|a)\.m\.,?$/, 'x'))) c += s.words[j++][0].length; const a = s.words[i][1] - .04, b = j < n ? s.words[j][1] - .04 : s.words[n - 1][2] + .3; if (t >= a && t < b) { font(52, 800); const ws = s.words.slice(i, j).map(w => [w[0].replace('*', ''), w[0].includes('*')]), sp = 14, tw = ws.reduce((q, w) => q + g.measureText(w[0]).width + sp, -sp), k = Math.min(1, 1700 / tw) * (.95 + .05 * ease((t - a) / .1)); g.save(); g.translate(W / 2, 1000); g.scale(k, k); let x = -tw / 2; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; for (const [w, y] of ws) { g.lineWidth = 13; g.strokeStyle = '#100d0b'; g.strokeText(w, x, 0); g.fillStyle = y ? '#ffd23c' : '#fff'; g.fillText(w, x, 0); x += g.measureText(w).width + sp; } g.restore(); return; } i = j; } }
}

function frame(t) {
  const q = scene(t), c = q.cam, k = q.shake || 0, sx = (Math.sin(t * 71) + Math.sin(t * 113)) * k * .5, sy = (Math.sin(t * 83) + Math.sin(t * 97)) * k * .5; V = { x: c.x + sx / c.z, y: c.y + sy / c.z, z: c.z, cy: 540 };
  g.setTransform(K, 0, 0, K, 0, 0); g.globalAlpha = 1; g.save(); g.translate(W / 2, V.cy); g.scale(V.z, V.z); g.translate(-V.x, -V.y); const v = { x0: V.x - W / 2 / V.z, x1: V.x + W / 2 / V.z, y0: V.y - V.cy / V.z, y1: V.y + (H - V.cy) / V.z };
  q.act(v); g.restore(); const m = g.createRadialGradient(W / 2, H / 2, 700, W / 2, H / 2, 1250); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, 'rgba(0,8,25,.45)'); g.fillStyle = m; g.fillRect(0, 0, W, H); q.top(); if (!Q.get('thumb')) captions(t);
}
window.HACK = { ready: false, draw: t => frame(t), info: () => ({ total: T.total }), jpeg: t => { frame(t); return cv.toDataURL('image/jpeg', .93); } };
(async () => { T = await (await fetch('/build/timing.json')).json(); for (const s of T.scenes) S[s.name] = s; await document.fonts.load('900 60px M'); await document.fonts.load('800 60px M'); tile = makeTile(); HACK.duration = T.total; HACK.ready = true; if (Q.get('play')) { const a = performance.now(); (function f() { frame((performance.now() - a) / 1000 % T.total); requestAnimationFrame(f); })(); } })();
