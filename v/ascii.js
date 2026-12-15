import { D, esc, reduced } from '../data.js';
import { STAND, JUMP } from './art.js';

/* ---------- point-cloud builders: each project as 3D primitives ---------- */
const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s], len: a => Math.hypot(a[0], a[1], a[2]),
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
};
const J = (j, k) => [j[k][0] * 1.25, (-j[k][1] - .4) * 1.25, 0];
const BONES = [['ls', 'le', .06], ['le', 'lw', .055], ['rs', 're', .06], ['re', 'rw', .055], ['lh', 'lk', .07], ['lk', 'la', .06], ['rh', 'rk', .07], ['rk', 'ra', .06], ['ls', 'rs', .07], ['lh', 'rh', .07], ['ls', 'lh', .1], ['rs', 'rh', .1]];
function body(P, j) {
  BONES.forEach(([a, b, r]) => P.cap(J(j, a), J(j, b), r, 1, r > .08 ? 1 : 0));
  P.sph(J(j, 'hd'), .15, 1.2, 2);
  for (const k of ['lw', 'rw', 'le', 're', 'lk', 'rk', 'la', 'ra']) P.sph(J(j, k), .045, .12, 2);
}
const edges = (P, c, s, r, w, col) => { const [x, y, z] = c, [a, b, d] = s;
  for (const sy of [-1, 1]) for (const sz of [-1, 1]) P.cap([x - a, y + sy * b, z + sz * d], [x + a, y + sy * b, z + sz * d], r, w, col);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) P.cap([x + sx * a, y - b, z + sz * d], [x + sx * a, y + b, z + sz * d], r, w, col);
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) P.cap([x + sx * a, y + sy * b, z - d], [x + sx * a, y + sy * b, z + d], r, w, col); };

const SH = {
  pose: { name: 'roger.pose', pal: ['#f4f4f4', '#cfcfcf', '#9be7ff'], f(P) { body(P, STAND); P.tor([0, -1.02, 0], .7, .015, .6, 0); } },
  jump: { name: 'ukiyo.jump', pal: ['#f4f4f4', '#cfcfcf', '#8ef0c0'], bob: 1, f(P) { body(P, JUMP); P.tor([0, -1.05, 0], .55, .02, .5, 2); } },
  arm: { name: 'gofa.arm', pal: ['#f4f4f4', '#bdbdbd', '#ffd27a'], f(P) {
    P.cap([0, -1, 0], [0, -.8, 0], .32, 1.2, 1); P.cap([0, -.8, 0], [.12, .05, 0], .13, 1.6, 0); P.cap([.12, .05, 0], [.78, .38, 0], .1, 1.3, 0);
    P.cap([.78, .38, 0], [.98, .08, 0], .07, .6, 1); for (const p of [[0, -.8, 0], [.12, .05, 0], [.78, .38, 0]]) P.sph(p, .16, .5, 2);
    P.cap([.9, .02, -.08], [.9, -.12, -.08], .025, .1, 2); P.cap([1.06, .02, .08], [1.06, -.12, .08], .025, .1, 2); P.tor([0, -1, 0], .75, .015, .4, 2); } },
  browser: { name: 'stelee.redact', pal: ['#a3a3a3', '#e5e5e5', '#ff4d6d'], f(P) {
    P.rect([0, 0, 0], 2.1, 1.4, 2, 0); P.rect([0, .6, -.02], 2.1, .18, .5, 1);
    P.rect([.35, .3, -.03], 1.1, .09, .2, 1); P.rect([.2, .1, -.03], .8, .09, .3, 2); P.rect([.3, -.1, -.03], 1, .09, .2, 1);
    P.rect([-.3, -.35, -.03], 1.2, .09, .3, 2); P.rect([-.45, -.52, -.03], .9, .09, .2, 1); P.sph([-.65, .15, -.05], .22, .6, 2, [1, 1, .2]); } },
  drop: { name: 'aqua.drop', pal: ['#e8f4ff', '#cfcfcf', '#7cc8ff'], f(P) {
    P.sph([0, -.3, 0], .55, 2.2, 0); P.cone([0, .85, 0], [0, -.05, 0], .5, 1.4, 1); P.tor([0, -.95, 0], .85, .02, .5, 2); P.tor([0, -.95, 0], 1.15, .015, .4, 2); } },
  pages: { name: 'coe.site', pal: ['#a3a3a3', '#cfcfcf', '#c3a6ff'], f(P) {
    P.rect([-.3, -.25, .35], 1.6, 1.05, 1, 0); P.rect([0, 0, 0], 1.6, 1.05, 1, 1); P.rect([.3, .25, -.35], 1.6, 1.05, 1.3, 2);
    P.rect([.45, .65, -.37], .7, .1, .2, 1); P.sph([.7, .05, -.4], .2, .4, 0); } },
  pad: { name: 'xbox.pad', pal: ['#f4f4f4', '#bdbdbd', '#ff8fb1'], f(P) {
    P.sph([0, .05, 0], .7, 2.2, 0, [1, .42, .38]); P.sph([-.55, -.25, 0], .3, .8, 0, [1, 1.1, .9]); P.sph([.55, -.25, 0], .3, .8, 0, [1, 1.1, .9]);
    P.sph([-.38, .12, -.24], .1, .2, 1); P.sph([.2, -.08, -.24], .1, .2, 1); for (const [x, y] of [[.42, .22], [.52, .12], [.32, .12], [.42, .02]]) P.sph([x, y, -.22], .05, .08, 2); } },
  diya: { name: 'navaratri.diya', pal: ['#d4d4d4', '#ffb347', '#ff7a3d'], f(P) {
    P.sph([0, -.45, 0], .7, 2, 0, [1, .45, 1], -1); P.tor([0, -.45, 0], .7, .03, .4, 2); P.cone([0, .7, 0], [0, -.35, 0], .2, 1, 1); P.cone([0, .35, 0], [0, -.3, 0], .1, .4, 2); } },
  track: { name: 'eyantra.track', pal: ['#bdbdbd', '#f4f4f4', '#7cf0e0'], f(P) {
    P.tor([0, -.3, 0], .9, .1, 2.2, 0, [1, 1, .7]); P.box([.9, -.12, 0], [.13, .08, .1], .5, 1); P.box([-.3, -.15, .3], [.08, .08, .08], .2, 2); P.box([-.05, -.15, .3], [.08, .08, .08], .2, 1); } },
  helmet: { name: 'safety.ppe', pal: ['#f4f4f4', '#bdbdbd', '#ffd27a'], f(P) {
    P.sph([0, -.25, 0], .65, 2, 0, [1, 1, 1], 1); P.tor([0, -.25, 0], .72, .04, .5, 1); P.cap([0, .4, -.3], [0, .4, .3], .04, .2, 1); edges(P, [0, -.05, 0], [.95, .8, .8], .012, .08, 2); } },
  lab: { name: 'coe.cell', pal: ['#9a9a9a', '#f4f4f4', '#9be7ff'], f(P) {
    edges(P, [0, -.3, 0], [.85, .7, .6], .015, .12, 0); P.cap([0, -1, 0], [0, -.7, 0], .2, .6, 1); P.cap([0, -.7, 0], [.25, 0, 0], .09, .8, 2); P.cap([.25, 0, 0], [.7, .15, 0], .07, .6, 2); P.box([-.5, -.85, .2], [.18, .15, .18], .5, 1); } },
  globe: { name: 'skills.globe', pal: ['#f4f4f4', '#cfcfcf', '#8ef0c0'], f(P) { P.sph([0, 0, 0], .85, 3, 9); P.tor([0, 0, 0], 1.2, .015, .5, 1, [1, .25, 1]); } },
  knot: { name: 'records.knot', pal: ['#f4f4f4', '#cfcfcf', '#ff8fb1'], f(P) { P.tube(t => { const a = t * Math.PI * 2; const r = .55 + .25 * Math.cos(3 * a); return [r * Math.cos(2 * a), .3 * Math.sin(3 * a) * 2, r * Math.sin(2 * a)]; }, .09, 3, 9); } }
};

// Portrait: a point per pixel cell of the greyscale cutout, with slight relief so it turns in 3D.
function buildFace(img, N) {
  const w = img.naturalWidth, h = img.naturalHeight, c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, w, h).data;
  const on = []; for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) if (d[(y * w + i) * 4 + 3] > 140) on.push(y * w + i);
  const pos = new Float32Array(N * 3), nor = new Float32Array(N * 3), col = new Uint8Array(N), lum = new Float32Array(N);
  const step = on.length / N, asp = w / h;
  for (let k = 0; k < N; k++) {
    const q = on[Math.floor(k * step)], py = Math.floor(q / w), px = q % w;
    const r = d[q * 4] / 255, g = d[q * 4 + 1] / 255, bl = d[q * 4 + 2] / 255, L = .3 * r + .59 * g + .11 * bl, mx = Math.max(r, g, bl), sat = mx ? (mx - Math.min(r, g, bl)) / mx : 0;
    const u = (px / w - .5) * 2 * asp, v = (.5 - py / h) * 2;
    pos[k * 3] = u * .95; pos[k * 3 + 1] = v * .95; pos[k * 3 + 2] = -(.25 - u * u * .35) + (.5 - L) * .08;
    nor[k * 3 + 2] = -1;
    // ink lines glow brightest (they carry the drawing); skin and the green shirt keep a soft tint of their colour
    if (L < .3) { col[k] = 0; lum[k] = .3 + (.3 - L) * 1.2; }
    else if (g > r && g >= bl && sat > .1) { col[k] = 2; lum[k] = .35 + L * .35; }
    else if (r > g && g > bl && sat > .12) { col[k] = 1; lum[k] = .45 + L * .55; }
    else { col[k] = L > .85 ? 1 : 0; lum[k] = L > .85 ? .7 : .4; }
  }
  return { pos, nor, col, lum, pal: ['#eaf6ff', '#ffc9a0', '#a9dca0'], name: 'roger.portrait', face: 1, sc: 1.5, src: buildFace.toString().split('\n').map(l => l.trim()).filter(Boolean) };
}

function rng(seed) { let s = seed; return () => (s = s * 16807 % 2147483647) / 2147483647; }

function build(def, N, seed) {
  const prims = []; const P = {};
  ['cap', 'sph', 'tor', 'rect', 'cone', 'box', 'tube'].forEach(k => P[k] = (...a) => prims.push([k, a]));
  def.f(P);
  const r = rng(seed), pos = new Float32Array(N * 3), nor = new Float32Array(N * 3), col = new Uint8Array(N);
  const wOf = ([k, a]) => ({ cap: a[3], sph: a[2], tor: a[3], rect: a[3], cone: a[3], box: a[2], tube: a[2] }[k]);
  const W = prims.reduce((s, p) => s + wOf(p), 0); let i = 0;
  const put = (p, n, c) => { if (i >= N) return; pos.set(p, i * 3); nor.set(V.norm(n), i * 3); col[i] = c; i++; };
  const perp = d => { const u = V.norm(Math.abs(d[2]) < .9 ? V.cross(d, [0, 0, 1]) : V.cross(d, [1, 0, 0])); return [u, V.norm(V.cross(d, u))]; };
  prims.forEach(([k, a], pi) => {
    const n = pi === prims.length - 1 ? N - i : Math.round(N * wOf([k, a]) / W);
    for (let m = 0; m < n; m++) {
      if (k === 'cap' || k === 'cone') {
        const [A, B, rad, , c] = a, d = V.sub(B, A), [u, v] = perp(V.norm(d)), t = r(), th = r() * Math.PI * 2;
        const rr = k === 'cone' ? rad * t : rad, o = V.add(V.mul(u, Math.cos(th)), V.mul(v, Math.sin(th)));
        put(V.add(V.add(A, V.mul(d, t)), V.mul(o, rr)), o, c);
      } else if (k === 'sph') {
        const [c0, rad, , c, sq = [1, 1, 1], half = 0] = a; let dv;
        do { dv = V.norm([r() * 2 - 1, r() * 2 - 1, r() * 2 - 1]); } while (half && Math.sign(dv[1]) !== half);
        const cc = c === 9 ? (dv[1] > .33 ? 0 : dv[1] < -.33 ? 2 : 1) : c;
        put(V.add(c0, [dv[0] * rad * sq[0], dv[1] * rad * sq[1], dv[2] * rad * sq[2]]), [dv[0] / sq[0], dv[1] / sq[1], dv[2] / sq[2]], cc);
      } else if (k === 'tor') {
        const [c0, R, rad, , c, sq = [1, 1, 1]] = a, u = r() * Math.PI * 2, v = r() * Math.PI * 2;
        put(V.add(c0, [(R + rad * Math.cos(v)) * Math.cos(u) * sq[0], rad * Math.sin(v) * sq[1], (R + rad * Math.cos(v)) * Math.sin(u) * sq[2]]), [Math.cos(v) * Math.cos(u), Math.sin(v), Math.cos(v) * Math.sin(u)], c);
      } else if (k === 'rect') {
        const [c0, w, h, , c] = a; put(V.add(c0, [(r() - .5) * w, (r() - .5) * h, 0]), [0, 0, -1], c);
      } else if (k === 'box') {
        const [c0, s, , c] = a, f = Math.floor(r() * 6), ax = f >> 1, sg = f & 1 ? 1 : -1, p = [(r() * 2 - 1) * s[0], (r() * 2 - 1) * s[1], (r() * 2 - 1) * s[2]], nn = [0, 0, 0];
        p[ax] = sg * s[ax]; nn[ax] = sg; put(V.add(c0, p), nn, c);
      } else if (k === 'tube') {
        const [fn, rad, , c] = a, t = r(), p = fn(t), d = V.norm(V.sub(fn(t + .001), p)), [u, v] = perp(d), th = r() * Math.PI * 2, o = V.add(V.mul(u, Math.cos(th)), V.mul(v, Math.sin(th)));
        put(V.add(p, V.mul(o, rad)), o, c === 9 ? Math.floor(t * 3) % 3 : c);
      }
    }
  });
  return { pos, nor, col, pal: def.pal, name: def.name, bob: def.bob, src: def.f.toString().replace(/;\s*/g, ';\n').replace(/\{\s*/g, '{\n').split('\n').map(l => l.trim()).filter(Boolean) };
}

/* ---------- page ---------- */
export function mount(root) {
  const c = D.contact, rm = reduced();
  const secs = [
    ['me', `<p class="pr">whoami</p><h1>${esc(D.name)}<span class="cur"></span></h1><ul class="roles">${D.roles.map(r => `<li>${esc(r)}</li>`).join('')}</ul><p>${esc(D.summary)}</p><p class="hint">Scroll to morph the scene. Move the pointer to push the letters; click or tap to throw sparks.</p>`],
    ['lab', `<p class="pr">cat experience.log</p>${D.experience.map(e => `<h2>${esc(e.role)}</h2><p class="dim">${esc(e.org)} · ${esc(e.when)}</p><ul class="pts">${e.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}`],
    ...D.projects.map((p, i) => [({ ukiyo: 'jump', gofa: 'arm', stelee: 'browser', aqua: 'drop', coe: 'pages', xbox: 'pad', nav: 'diya', eyantra: 'track', safety: 'helmet' })[p.id],
      `<p class="pr">open projects/${String(i + 1).padStart(2, '0')}-${p.id}</p><h2>${esc(p.t)}${p.wip ? ' <span class="wip">[wip]</span>' : ''}</h2><p class="dim">${esc(p.sub)}</p><p>${esc(p.lead)}</p><ul class="pts">${p.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${p.why ? `<p class="why"><b>design decision:</b> ${esc(p.why)}</p>` : ''}<div class="st">${p.st.map(s => `<span>${esc(s)}</span>`).join('')}</div>`]),
    ['globe', `<p class="pr">ls skills/</p><dl class="kv">${D.skills.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>`],
    ['knot', `<p class="pr">cat records.txt</p><dl class="kv">${[...D.education, ...D.recognition].map(([a, b, w]) => `<dt>${esc(w || 'also')}</dt><dd><b>${esc(a)}</b><br><span class="dim">${esc(b)}</span></dd>`).join('')}</dl>`],
    ['me', `<p class="pr">ping roger</p><h2>Let's build something.</h2><p>Open to internships in full-stack, game and XR development, and robotics software. ${esc(c.city)}.</p><div class="links"><a href="mailto:${c.email}">${esc(c.email)}</a><a href="${c.github}">github/Alta-04</a><a href="${c.linkedin}">linkedin</a></div>`]
  ];
  root.innerHTML = `<canvas aria-hidden="true"></canvas><canvas class="bloom" aria-hidden="true"></canvas>
    <div class="hud" aria-hidden="true"><span>@roger.ascii</span><span>scene <b class="h-s"></b></span><span>letters <b class="h-l">0</b></span><span><b class="h-i"></b></span><span><b class="h-f">30</b> fps</span></div>
    <div class="code" aria-hidden="true"><header><span class="h-n">scene.js</span><span>running</span></header><pre></pre></div>
    ${secs.map(([, h]) => `<section><div class="pan">${h}</div></section>`).join('')}`;

  const cv = root.querySelector('canvas'), ctx = cv.getContext('2d', { alpha: false });
  const bl = root.querySelector('.bloom'), bctx = bl.getContext('2d');
  const hs = root.querySelector('.h-s'), hl = root.querySelector('.h-l'), hi = root.querySelector('.h-i'), hf = root.querySelector('.h-f'), hn = root.querySelector('.h-n'), pre = root.querySelector('.code pre');
  const S = [...root.querySelectorAll('section')];
  const small = innerWidth < 700, N = small ? 1800 : 3400;
  const cache = {}; const shape = k => k === 'me' ? (cache.me || shape('pose')) : (cache[k] || (cache[k] = build(SH[k], N, 1 + Object.keys(SH).indexOf(k) * 97)));
  const face = new Image(); face.onload = () => { cache.me = buildFace(face, N); lastSrc = ''; }; face.src = './v/me-ascii.webp';
  const jit = new Float32Array(N * 3); { const r = rng(5); for (let i = 0; i < N * 3; i++) jit[i] = r() * 2 - 1; }
  const RAMP = ' .:-=+*#%@';

  let W, H, dpr, fs, cw, chh, cols, rows, zb, br, ci, occ, stars = [], tops = [];
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    fs = Math.max(10, Math.min(14, Math.round(W / 115))); cw = fs * .6; chh = fs * 1.18;
    cols = Math.ceil(W / cw); rows = Math.ceil(H / chh);
    bl.width = Math.ceil(W / 4); bl.height = Math.ceil(H / 4);
    zb = new Float32Array(cols * rows); br = new Float32Array(cols * rows); ci = new Uint8Array(cols * rows); occ = new Int32Array(cols * rows);
    const r = rng(11); stars = Array.from({ length: Math.round(cols * rows / 70) }, () => [Math.floor(r() * cols), Math.floor(r() * rows), r() * 6.28, r() < .2 ? '+' : '.']);
    tops = S.map(s => s.offsetTop);
  }
  size();

  // pointer + sparks
  let mx = -1e4, my = -1e4, tx = 0, ty = 0; const sparks = [];
  const pm = e => { mx = e.clientX; my = e.clientY; tx = (mx / W - .5); ty = (my / H - .5); };
  const pl = () => { mx = my = -1e4; };
  const pd = e => { if (e.target.closest('a,button')) return; const r = rng(Date.now() % 9999 + 1); for (let i = 0; i < 46; i++) { const a = r() * 6.28, v = 2 + r() * 7; sparks.push({ x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, l: 1, ch: '*+.x'[i % 4] }); } };
  addEventListener('pointermove', pm, { passive: true }); addEventListener('pointerleave', pl); addEventListener('pointerdown', pd);

  // panel focus
  const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { threshold: .45 });
  S.forEach(s => io.observe(s));

  let raf = 0, last = 0, t0 = performance.now(), fpsA = 30, lastSrc = '', hlLine = 0, hlT = 0, yaw = 0, spin = 0, pitch = 0;
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));

  // calm background: moon, drifting clouds, a lake with ripples, fireflies and a small cat on the shore
  const CLOUD = [['   .--.    ', ' .(    ).  ', '(___.__)__)'], ['  .-~~-.  ', ' (  ~~  ) ', '  `-~~-`  ']];
  const fireflies = Array.from({ length: 11 }, (_, i) => [((i * 37) % 100) / 100, .45 + ((i * 53) % 40) / 100, i * 1.7]);
  const free = (x, y) => x >= 0 && y >= 0 && x < cols && y < rows && zb[y * cols + x] === 1e9;
  const put = (str, x, y, col, a) => { ctx.fillStyle = col; ctx.globalAlpha = a; for (let k = 0; k < str.length; k++) { const ch = str[k]; if (ch !== ' ' && free(x + k, y)) ctx.fillText(ch, (x + k) * cw, y * chh); } };
  function calm(t, desk) {
    // moon: a crescent made of characters
    const mx0 = Math.floor(cols * (desk ? .9 : .82)), my0 = Math.floor(rows * .16), R = Math.max(3, Math.round(rows * .06));
    for (let y = -R; y <= R; y++) for (let x = -R * 2; x <= R * 2; x++) {
      const d = Math.hypot(x / 2, y), d2 = Math.hypot(x / 2 + R * .45, y - R * .2);
      if (d <= R && d2 > R * .85) put(d > R - .8 ? '*' : (d2 < R ? '.' : 'o'), mx0 + x, my0 + y, '#e9e9e9', .55);
    }
    // clouds
    CLOUD.forEach((c, i) => { const span = cols + 24, x = Math.floor(((i * 47 + t * (.6 + i * .25)) % span) - 12), y = Math.floor(rows * (.08 + i * .13)); c.forEach((ln, j) => put(ln, x, y + j, '#b5b5b5', .5)); });
    // lake
    const base = rows - (desk ? 6 : 9);
    for (let j = 0; j < 3; j++) { let ln = ''; for (let x = 0; x < cols; x++) { const v = Math.sin(x * .35 + t * (1 - j * .2) + j * 2) + Math.sin(x * .09 - t * .4); ln += v > 1.1 ? '~' : v > .2 ? '-' : v > -.6 ? '_' : ' '; } put(ln, 0, base + j, '#9a9a9a', .32 - j * .08); }
    // moon reflection on the water
    for (let j = 0; j < 3; j++) put(Math.sin(t * 2 + j) > 0 ? '= =' : ' = ', mx0 - 1, base + j, '#e9e9e9', .4);
    // cat on the shore: blinks and flicks its tail
    const cx0 = desk ? Math.floor(cols * .52) : cols - 13, cy0 = base - 3, blink = (t % 4.2) < .18, tail = Math.sin(t * 2.2) > 0;
    put(' /\\_/\\ ', cx0, cy0, '#d6d6d6', .85); put(blink ? '( -.- )' : '( o.o )', cx0, cy0 + 1, '#d6d6d6', .85); put(tail ? ' > ^ <~' : ' > ^ < ~', cx0, cy0 + 2, '#d6d6d6', .85);
    // petals drifting down and sideways
    for (let i = 0; i < 30; i++) { const sp = .03 + (i % 5) * .008, x = Math.floor((((i * 61) % 100) / 100 + t * sp * .6) % 1 * cols), y = Math.floor((((i * 37) % 100) / 100 + t * sp) % 1 * rows) ;
      put(i % 3 ? '*' : '+', (x + Math.round(Math.sin(t + i) * 2)) % cols, y, i % 2 ? '#ffb3d1' : '#ffd1e3', .8); }
    // balloons rising and swaying
    [[.08, '#ff8fb1', 0], [.36, '#7cc8ff', 9], [.6, '#ffd27a', 4], [.95, '#c3a6ff', 14]].forEach(([fx, col, ph]) => { const y = Math.floor(rows - ((t * 1.1 + ph * 3) % (rows + 8))), x = Math.floor(fx * cols + Math.sin(t * .8 + ph) * 3);
      put(' .-. ', x, y, col, .9); put('(   )', x, y + 1, col, .9); put(" `-' ", x, y + 2, col, .9); put('  |  ', x, y + 3, '#8f8f8f', .5); put('  (  ', x, y + 4, '#8f8f8f', .4); });
    // a bird crossing the sky, flapping
    { const span = cols + 30, x = Math.floor((t * 4.5) % span) - 10, y = Math.floor(rows * .22 + Math.sin(t * 1.3) * 2); put(Math.floor(t * 4) % 2 ? '\\v/' : '-v-', x, y, '#dcdcdc', .7); put(Math.floor(t * 4 + 1) % 2 ? '\\v/' : '-v-', x - 5, y + 1, '#bdbdbd', .55); }
    // shooting star every few seconds
    { const k = t % 9; if (k < 1.2) { const x = Math.floor(cols * (.2 + k * .5)), y = Math.floor(rows * (.05 + k * .12)); put('*', x, y, '#fff6d5', 1); put('--', x - 2, y, '#fff6d5', .5); put('.', x - 4, y, '#fff6d5', .3); } }
    // paper boat sliding on the lake, fish jumping now and then
    { const span = cols + 20, x = Math.floor((t * 1.6) % span) - 8, bob = Math.sin(t * 2) > 0 ? 0 : 0; put('  |\\', x, base - 3 + bob, '#ededed', .75); put(' _|_\\_', x, base - 2 + bob, '#ededed', .75); put(' \\___/', x, base - 1 + bob, '#ededed', .75); }
    { const k = t % 6.5; if (k < 1.4) { const fx = Math.floor(cols * .3), h = Math.sin(k / 1.4 * Math.PI) * 4; put(k < .7 ? '><>' : '<><'.split('').reverse().join(''), fx + Math.floor(k * 6), base - Math.round(h), '#7cc8ff', .8); if (k > 1.1) put('~*~', fx + 8, base, '#7cc8ff', .6); } }
    // fireflies
    fireflies.forEach(([fx, fy, ph]) => { const x = Math.floor((fx + Math.sin(t * .23 + ph) * .04) * cols), y = Math.floor((fy + Math.cos(t * .31 + ph) * .05) * rows), a = .5 + .5 * Math.sin(t * 2 + ph); if (a > .3) put(a > .8 ? '*' : '.', x, y, '#ffd27a', a); });
    ctx.globalAlpha = 1;
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (now - last < 31) return; const dt = Math.min(.1, (now - last) / 1000); last = now; fpsA = fpsA * .9 + (1 / Math.max(dt, .001)) * .1;
    const t = rm ? 0 : (now - t0) / 1000;
    // where are we: section index + progress
    const mid = scrollY + H * .5; let si = 0; for (let i = 0; i < tops.length; i++) if (tops[i] <= mid) si = i;
    const sh = S[si].offsetHeight, p = Math.max(0, Math.min(1, (mid - tops[si]) / sh));
    const A = shape(secs[si][0]), B = shape(secs[Math.min(si + 1, secs.length - 1)][0]);
    let e = Math.max(0, (p - .62) / .38); e = e * e * (3 - 2 * e); if (si === secs.length - 1) e = 0;
    const swirl = rm ? 0 : Math.sin(e * Math.PI) * .45;
    const cur = e < .5 ? A : B;
    // camera
    const fm = (A.face ? 1 - e : 0) + (B.face ? e : 0);
    if (!rm) spin += dt * .35 * (1 - fm); spin = wrap(spin); spin -= spin * fm * .06;
    const yawT = (rm ? .5 * (1 - fm) : spin) + fm * Math.sin(t * .5) * .25 + tx * (1.4 - fm * .9);
    yaw += wrap(yawT - yaw) * .1; pitch += (-.12 * (1 - fm) + ty * .7 * (1 - fm * .5) - pitch) * .08;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    const desk = W > 860, CX = desk ? W * .7 : W * .5, CY = desk ? H * .42 : H * .3, SC = Math.min(H * (desk ? .23 : .2), W * (desk ? .17 : .32)) * ((A.sc || 1) * (1 - e) + (B.sc || 1) * e), F = 3.4;
    const L = V.norm([-.45, .6, -.65]);
    zb.fill(1e9); let no = 0;
    const bobA = A.bob ? Math.abs(Math.sin(t * 2.6)) * .25 : 0, bobB = B.bob ? Math.abs(Math.sin(t * 2.6)) * .25 : 0;
    for (let i = 0; i < N; i++) {
      const k = i * 3;
      let x = A.pos[k] * (1 - e) + B.pos[k] * e + jit[k] * swirl, y = A.pos[k + 1] * (1 - e) + B.pos[k + 1] * e + jit[k + 1] * swirl + bobA * (1 - e) + bobB * e, z = A.pos[k + 2] * (1 - e) + B.pos[k + 2] * e + jit[k + 2] * swirl;
      const nx0 = e < .5 ? A.nor[k] : B.nor[k], ny0 = e < .5 ? A.nor[k + 1] : B.nor[k + 1], nz0 = e < .5 ? A.nor[k + 2] : B.nor[k + 2];
      // rotate (yaw then pitch)
      let x1 = x * cy + z * sy, z1 = -x * sy + z * cy, y1 = y * cp - z1 * sp; z1 = y * sp + z1 * cp;
      let nx = nx0 * cy + nz0 * sy, nz = -nx0 * sy + nz0 * cy, ny = ny0 * cp - nz * sp; nz = ny0 * sp + nz * cp;
      const zz = z1 + F; if (zz < .3) continue;
      let px = CX + x1 * SC * F / zz, py = CY - y1 * SC * F / zz;
      const dx = px - mx, dy = py - my, d2 = dx * dx + dy * dy;
      if (d2 < 8100) { const d = Math.sqrt(d2) || 1, push = (1 - d / 90) * 26; px += dx / d * push; py += dy / d * push; }
      const cx = Math.floor(px / cw), cyy = Math.floor(py / chh); if (cx < 0 || cyy < 0 || cx >= cols || cyy >= rows) continue;
      const ci2 = cyy * cols + cx;
      if (zz < zb[ci2]) { if (zb[ci2] === 1e9) occ[no++] = ci2; zb[ci2] = zz; const l = nx * L[0] + ny * L[1] + nz * L[2]; const SL = (e < .5 ? A : B).lum; br[ci2] = SL ? SL[i] : Math.max(.12, Math.min(1, .22 + .9 * Math.abs(l) * (l > 0 ? 1 : .45) - (zz - F) * .12)); ci[ci2] = (e < .5 ? A : B).col[i]; }
    }
    // draw
    ctx.fillStyle = '#060606'; ctx.fillRect(0, 0, W, H);
    ctx.font = `${fs}px "JetBrains Mono", ui-monospace, monospace`; ctx.textBaseline = 'top';
    calm(t, desk);
    ctx.fillStyle = '#3a3a3a';
    for (const [x, y, ph, ch] of stars) { if (zb[y * cols + x] !== 1e9) continue; const a = .5 + .5 * Math.sin(t * 1.3 + ph); if (a > .35) { ctx.globalAlpha = a * .8; ctx.fillText(ch, x * cw, y * chh); } }
    for (let pc = 0; pc < 3; pc++) {
      ctx.fillStyle = cur.pal[pc];
      for (let j = 0; j < no; j++) { const q = occ[j]; if (ci[q] !== pc) continue; const b = br[q]; ctx.globalAlpha = .35 + .65 * b; ctx.fillText(RAMP[Math.min(9, 1 + Math.floor(b * 9))], (q % cols) * cw, Math.floor(q / cols) * chh); }
    }
    // sparks
    for (let s = sparks.length - 1; s >= 0; s--) { const o = sparks[s]; o.x += o.vx; o.y += o.vy; o.vy += .25; o.vx *= .97; o.l -= .022; if (o.l <= 0) { sparks.splice(s, 1); continue; } ctx.globalAlpha = o.l; ctx.fillStyle = o.l > .5 ? '#fff6d5' : '#9a9a9a'; ctx.fillText(o.ch, o.x, o.y); }
    ctx.globalAlpha = 1;
    bctx.clearRect(0, 0, bl.width, bl.height); bctx.drawImage(cv, 0, 0, bl.width, bl.height);
    // HUD + code panel
    hs.textContent = cur.name; hl.textContent = no.toLocaleString('en-IN'); hi.textContent = String(si + 1).padStart(2, '0') + '/' + secs.length; hf.textContent = Math.round(Math.min(30, fpsA));
    if (lastSrc !== cur.name) { lastSrc = cur.name; hn.textContent = cur.name.split('.')[0] + '.js'; pre.innerHTML = ''; [...cur.src, '', '// every frame: rotate, project, z-buffer, light, pick a glyph', ...LOOP].forEach((ln, n) => { const d = document.createElement('div'); const i = document.createElement('i'); i.textContent = n + 1; d.append(i, ln.slice(0, 90)); pre.appendChild(d); }); hlLine = 0; }
    if (now - hlT > 420 && pre.children.length) { hlT = now; pre.children[hlLine]?.classList.remove('hl'); hlLine = (hlLine + 1) % pre.children.length; const el = pre.children[hlLine]; el.classList.add('hl'); pre.scrollTop = Math.max(0, el.offsetTop - 40); }
  }
  const LOOP = frame.toString().split('\n').slice(20, 44).map(l => l.trim()).filter(Boolean);
  const onR = () => size(); addEventListener('resize', onR);
  const go = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
  (document.fonts ? document.fonts.load(`14px "JetBrains Mono"`).catch(() => {}) : Promise.resolve()).finally(go);
  return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', onR); removeEventListener('pointermove', pm); removeEventListener('pointerleave', pl); removeEventListener('pointerdown', pd); };
}
