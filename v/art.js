// One-ink project drawings shared by the Manga and Build versions.
// Classes: .ln stroke, .th dashed guide, .f1/.f2 tone fills, .fi ink fill, .fb paper fill. Each version styles them.
const L = (d, c = 'ln') => `<path class="${c}" d="${d}"/>`;
const C = (x, y, r, c = 'fi') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
const R = (x, y, w, h, c = 'f1', rx = 0) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const ground = (y = 232) => `<path class="f1" d="M0 ${y}H400V260H0Z"/>`;

export const STAND = { hd: [0, -1.02], ls: [-.16, -.8], rs: [.16, -.8], le: [-.26, -.55], lw: [-.3, -.3], re: [.34, -1.0], rw: [.52, -1.18], lh: [-.11, -.32], rh: [.11, -.32], lk: [-.16, .02], la: [-.2, .36], rk: [.2, -.02], ra: [.3, .34] };
export const JUMP = { hd: [0, -1.02], ls: [-.16, -.8], rs: [.16, -.8], le: [-.36, -.98], lw: [-.42, -1.2], re: [.36, -.98], rw: [.42, -1.2], lh: [-.11, -.32], rh: [.11, -.32], lk: [-.22, -.08], la: [-.14, .2], rk: [.22, -.08], ra: [.14, .2] };

export function pose(o, s, j, w = 2) {
  const P = {}; for (const k in j) P[k] = [o[0] + j[k][0] * s, o[1] + j[k][1] * s];
  const seg = [['ls', 'rs'], ['ls', 'le'], ['le', 'lw'], ['rs', 're'], ['re', 'rw'], ['ls', 'lh'], ['rs', 'rh'], ['lh', 'rh'], ['lh', 'lk'], ['lk', 'la'], ['rh', 'rk'], ['rk', 'ra']];
  let out = seg.map(([a, b]) => `<path class="ln" style="stroke-width:${w}" d="M${P[a][0]} ${P[a][1]}L${P[b][0]} ${P[b][1]}"/>`).join('');
  out += `<circle class="fb" cx="${P.hd[0]}" cy="${P.hd[1]}" r="${s * .11}"/><circle class="ln" style="stroke-width:${w}" cx="${P.hd[0]}" cy="${P.hd[1]}" r="${s * .11}"/>`;
  out += Object.keys(P).filter(k => k !== 'hd').map(k => C(P[k][0], P[k][1], Math.max(3, s * .024))).join('');
  return { svg: out, P };
}

export function arm(bx, by, a, len, tool) {
  let x = bx, y = by - 26, ang = -90;
  let out = R(bx - 34, by, 68, 16, 'f2', 3) + `<path class="f1" d="M${bx - 22} ${by}L${bx - 16} ${by - 26}H${bx + 16}L${bx + 22} ${by}Z"/>`;
  a.forEach((d, i) => {
    ang += d; const r = ang * Math.PI / 180, nx = x + Math.cos(r) * len[i], ny = y + Math.sin(r) * len[i];
    out += `<path class="tone" d="M${x} ${y}L${nx} ${ny}" stroke-width="${18 - i * 4}" stroke-linecap="round"/>` + L(`M${x} ${y}L${nx} ${ny}`) + `<circle class="fb" cx="${x}" cy="${y}" r="${9 - i * 2}"/><circle class="ln" cx="${x}" cy="${y}" r="${9 - i * 2}"/>`;
    x = nx; y = ny;
  });
  if (tool) out += L(`M${x - 8} ${y + 4}l0 10M${x + 8} ${y + 4}l0 10M${x - 8} ${y + 4}h16`);
  return { svg: out, tip: [x, y] };
}

const PAD = 'M40 130c0-20 16-32 36-32h68c20 0 36 12 36 32 0 30-10 56-26 56-14 0-18-18-34-18h-20c-16 0-20 18-34 18-16 0-26-26-26-56z';

export const ART = {
  ukiyo: () => { const p = pose([140, 190], 150, JUMP, 3); let g = ground(222) + p.svg;
    g += `<g transform="translate(212 0)"><path class="f1" d="${PAD}"/>${L(PAD)}</g>` + L('M282 118v22M271 129h22') + C(352, 122, 5) + C(366, 134, 5) + C(338, 134, 5) + C(352, 146, 5);
    g += `<path class="th" d="M200 90C220 60 250 70 262 98"/>`; return g; },
  gofa: () => { const a = arm(300, 226, [-10, -60, 200], [80, 70, 40], true); let g = ground(228) + a.svg;
    g += R(40, 48, 120, 150, 'f1', 6) + `<rect class="ln" x="40" y="48" width="120" height="150" rx="6"/>`;
    for (let r = 0; r < 5; r++) for (let c = 0; c < 3; c++) g += R(54 + c * 34, 92 + r * 20, 26, 12, (r + c) % 3 ? 'f2' : 'fi', 2);
    g += R(54, 62, 92, 18, 'fb', 2) + `<text x="60" y="76">MOTORS ON</text>` + `<path class="th" d="M160 120C200 100 210 60 ${a.tip[0]} ${a.tip[1] - 8}"/>`; return g; },
  stelee: () => { let g = R(40, 34, 320, 196, 'f1', 8) + `<rect class="ln" x="40" y="34" width="320" height="196" rx="8"/>` + L('M40 62H360') + C(58, 48, 4, 'f2') + C(72, 48, 4, 'f2') + C(86, 48, 4, 'f2') + R(110, 42, 200, 12, 'fb', 6);
    g += `<circle class="fb" cx="100" cy="110" r="30"/><circle class="ln" cx="100" cy="110" r="30"/>`;
    for (let i = 0; i < 9; i++) g += `<path class="hat" d="M${74 + i * 6} ${88 + i * 2}l${18 - Math.abs(i - 4) * 2} ${38 - Math.abs(i - 4) * 4}"/>`;
    [[150, 90, 0], [150, 140, 1], [150, 70, 0], [60, 120, 1], [60, 200, 0], [60, 90, 1]].forEach(([x, w, red], i) => { g += R(x, 80 + i * 20 + (i > 2 ? 24 : 0), w, 10, red ? 'fi' : 'f2', 2); });
    return g; },
  aqua: () => { let g = ''; const D = ['....##....', '...####...', '..######..', '.########.', '##########', '##########', '##########', '.########.', '..######..'];
    D.forEach((r, y) => [...r].forEach((c, x) => { if (c === '#') g += R(140 + x * 12, 36 + y * 16, 11, 15, (x === 3 && (y === 3 || y === 4)) ? 'fb' : (y > 5 ? 'fi' : 'f2')); }));
    for (let i = 0; i < 5; i++) g += R(30 + i * 16, 200 - i * 14, 12, 14 * i + 14, 'f2') + R(290 + i * 16, 212 - i * 10, 12, 10 * i + 10, 'f2');
    return g; },
  coe: () => { let g = ''; [[70, 60, 'f1'], [100, 40, 'f2']].forEach(([x, y, c]) => { g += R(x, y, 240, 170, c, 8); });
    g += R(130, 20, 240, 170, 'fi', 8) + R(220, 32, 100, 16, 'fb', 8) + R(150, 70, 120, 14, 'fb', 3) + R(150, 92, 90, 8, 'f2', 2) + R(150, 106, 70, 8, 'f2', 2);
    g += `<circle class="fb" cx="320" cy="140" r="30"/><path class="ln" style="stroke-width:1.5" d="M296 140h48M320 116v48M300 128c13 8 27 8 40 0M300 152c13-8 27-8 40 0"/>`; return g; },
  xbox: () => { const a = arm(300, 226, [-20, 70, 70], [90, 70, 40], false); let g = ground(228) + a.svg;
    g += `<path class="f1" d="${PAD}"/>${L(PAD)}<circle class="ln" cx="78" cy="126" r="11"/><circle class="ln" cx="126" cy="152" r="11"/>` + C(150, 118, 5) + C(162, 130, 5);
    g += `<path class="th" d="M180 120C220 100 240 80 ${a.tip[0] - 6} ${a.tip[1]}"/>`; return g; },
  nav: () => { let g = ground(214) + `<path class="f2" d="M90 214c0-30 30-44 60-44s60 14 60 44z"/>` + L('M90 214c0-30 30-44 60-44s60 14 60 44') + L('M84 214h132');
    g += `<path class="fi" d="M150 170c-14-16-10-36 0-58 10 22 14 42 0 58z"/><path class="fb" d="M150 162c-6-8-4-18 0-28 4 10 6 20 0 28z"/>`;
    g += L('M290 40v18') + `<path class="f1" d="M260 140c0-50 12-82 30-82s30 32 30 82z"/>` + L('M260 140c0-50 12-82 30-82s30 32 30 82') + L('M250 140h80') + C(290, 152, 7); return g; },
  eyantra: () => { const T = 'M40 200C40 120 120 130 160 90S300 30 340 90 300 210 220 200 120 230 40 200';
    let g = `<path class="tone" d="${T}" stroke-width="22" stroke-linecap="round"/><path class="ln" d="${T}" stroke-dasharray="10 8"/>`;
    g += R(146, 74, 28, 22, 'fi', 4) + C(150, 98, 4, 'f2') + C(170, 98, 4, 'f2') + R(250, 140, 22, 22, 'fi') + R(282, 140, 22, 22, 'f2'); return g; },
  safety: () => { let g = ground(222) + `<path class="f2" d="M140 150c0-46 30-74 60-74s60 28 60 74z"/>` + L('M140 150c0-46 30-74 60-74s60 28 60 74') + L('M124 152h152') + L('M200 76v74');
    g += `<rect class="th" x="110" y="56" width="180" height="120"/>` + R(310, 120, 50, 70, 'f1', 6) + `<rect class="ln" x="310" y="120" width="50" height="70" rx="6"/><path class="ln" d="M322 150c6-8 20-8 26 0M318 140c10-12 28-12 34 0"/>`; return g; }
};

export const svgArt = (id, label) => `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label}">${ART[id]()}</svg>`;
