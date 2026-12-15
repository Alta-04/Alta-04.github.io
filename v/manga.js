import { D, esc, reduced } from '../data.js';
import { svgArt } from './art.js';

const SFX = {"cover": "いくぞ！", "ukiyo": "ピョーン！", "gofa": "ギュッ", "stelee": "シャッ！", "aqua": "パシャッ！", "coe": "キラッ", "xbox": "ウィーン", "nav": "ゴーン", "eyantra": "ブーン", "safety": "ピピッ"};

// Speed-line burst: thin ink wedges radiating from a focus point (seeded so it is stable).
function speed(seed = 7, cx = 50, cy = 50, n = 70) {
  let s = seed, rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + rnd() * .05, w = .006 + rnd() * .018, r0 = 14 + rnd() * 18;
    const x1 = cx + Math.cos(a - w) * r0, y1 = cy + Math.sin(a - w) * r0, x2 = cx + Math.cos(a + w) * r0, y2 = cy + Math.sin(a + w) * r0;
    const x3 = cx + Math.cos(a) * 90, y3 = cy + Math.sin(a) * 90;
    d += `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x3.toFixed(1)} ${y3.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}Z`;
  }
  return `<svg class="sl" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}"/></svg>`;
}

const nb = (t, k) => `<p class="nb" style="--k:${k}">${esc(t)}</p>`;

function chapter(p, n) {
  const small = !p.why && p.pts.length < 2;
  return `<section class="ch" aria-labelledby="h-${p.id}">
  <header class="ch-h"><span class="no">Chapter ${n}</span><h2 id="h-${p.id}">${esc(p.t)}</h2><small>${esc(p.sub)}</small>${p.wip ? '<span class="wip">In progress</span>' : ''}</header>
  <div class="page ${n % 2 ? '' : 'mir'} ${small ? 'small' : ''}">
    <figure class="pn p-big" data-in="${n % 2 ? 'l' : 'r'}" style="--i:0;margin:0">${speed(n * 13 + 3)}
      <div class="art">${svgArt(p.id, p.t + ' illustration')}</div>
      <span class="sfx${n % 2 ? '' : ' v'}" aria-hidden="true">${SFX[p.id]}</span>
      <figcaption class="cap"><b>${esc(p.t)}</b><span>${esc(p.st.slice(0, 3).join(' · '))}</span></figcaption>
    </figure>
    <div class="pn p-talk tone" data-in="${n % 2 ? 'r' : 'l'}" style="--i:1"><p class="bub">${esc(p.lead)}</p></div>
    <div class="pn p-narr" data-in="up" style="--i:2"><div class="narr">${p.pts.map(nb).join('')}</div><div class="tags">${p.st.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>
    ${p.why ? `<div class="pn p-think tone2" data-in="zoom" style="--i:3"><span class="bang">Design decision!</span><p class="bub think" style="margin:14px 8px 26px">${esc(p.why)}</p></div>` : ''}
  </div></section>`;
}

export function mount(root) {
  const c = D.contact;
  const links = `<div class="links"><a href="mailto:${c.email}">${c.email}</a><a href="${c.github}">GitHub</a><a href="${c.linkedin}">LinkedIn</a></div>`;
  root.innerHTML = `<div class="bar" aria-hidden="true"></div>
  <div class="page cover">
    <div class="pn c-main tone" data-in="l" style="--i:0">${speed(3, 55, 40, 90)}
      <h1>${esc(D.name)}</h1>
      <div class="fig"><img fetchpriority="high" src="./v/me-manga.webp" srcset="./v/me-manga-420.webp 420w, ./v/me-manga-560.webp 560w, ./v/me-manga.webp 672w" sizes="(max-width: 680px) 82vw, 450px" alt="Roger E, drawn in manga style with headphones" width="672" height="900"></div>
      <span class="sfx v" style="left:18px;right:auto;top:auto;bottom:22px">${SFX.cover}</span>
    </div>
    <div class="pn c-side" data-in="r" style="--i:1"><ul class="roles">${D.roles.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
    <div class="pn c-side" data-in="up" style="--i:2"><p class="sum">${esc(D.summary)}</p>${links}</div>
  </div>
  <section class="ch" aria-labelledby="h-xp"><header class="ch-h"><span class="no">Prologue</span><h2 id="h-xp">Origin story</h2><small>Experience</small></header>
    <div class="page">${D.experience.map((e, i) => `<div class="pn xp" data-in="${i ? 'r' : 'l'}" style="--i:${i}"><h3>${esc(e.role)}</h3><p class="w">${esc(e.org)} · ${esc(e.when)}</p><ul>${e.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>
  </section>
  ${D.projects.map((p, i) => chapter(p, i + 1)).join('')}
  <section class="ch" aria-labelledby="h-prof"><header class="ch-h"><span class="no">Extra</span><h2 id="h-prof">Character profile</h2><small>Skills, education, recognition</small></header>
    <div class="page">
      <div class="pn prof" data-in="up" style="--i:0"><div>${D.skills.map(([a, b]) => `<div class="row"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>
      <div>${D.education.map(([a, b, w]) => `<div class="row"><b>${esc(w)}</b><span><strong>${esc(a)}</strong><br>${esc(b)}</span></div>`).join('')}
      ${D.recognition.map(([a, b, w]) => `<div class="row"><b>${esc(w || 'Also')}</b><span><strong>${esc(a)}</strong><br>${esc(b)}</span></div>`).join('')}</div></div>
      <div class="pn end" data-in="zoom" style="--i:1"><h2>To be continued<span>…</span></h2><p>Open to internships in full-stack, game and XR development, and robotics software. ${esc(c.city)}.</p>${links}</div>
    </div>
  </section>`;

  const pans = [...root.querySelectorAll('.pn')];
  const bar = root.querySelector('.bar');
  if (reduced()) { pans.forEach(p => p.classList.add('in')); }
  const vis = new Set();
  const io = new IntersectionObserver(es => es.forEach(e => {
    const ps = e.target.querySelectorAll('.pn');
    if (e.isIntersecting) { ps.forEach(p => { p.classList.add('in'); vis.add(p); }); } else ps.forEach(p => vis.delete(p));
  }), { threshold: 0, rootMargin: '0px 0px -12% 0px' });
  root.querySelectorAll('.page').forEach(p => io.observe(p));

  let raf = 0;
  const tick = () => {
    raf = 0;
    const vh = innerHeight, max = document.documentElement.scrollHeight - vh;
    bar.style.setProperty('--p', max > 0 ? (scrollY / max).toFixed(4) : 0);
    if (reduced()) return;
    for (const p of vis) { const r = p.getBoundingClientRect(); p.style.setProperty('--sp', (((vh - r.top) / (vh + r.height)) - .5).toFixed(3)); }
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  tick();
  return () => { io.disconnect(); removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf); };
}
