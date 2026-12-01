import { D, esc, reduced } from '../data.js';
import { svgArt } from './art.js';

const AGENTS = [['layout', '#3a6df0'], ['type', '#d9467a'], ['copy', '#d98e1f'], ['style', '#1f9e6e'], ['motion', '#8a55e0'], ['assets', '#e0603a']];
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

export function mount(root) {
  const c = D.contact, P = D.projects;
  const b = 'class="b"';
  root.innerHTML = `<div class="wrap">
  <nav class="top b"><b>${esc(D.name)}</b><ul><li><a href="#b-work">Work</a></li><li><a href="#b-xp">Experience</a></li><li><a href="#b-skills">Skills</a></li><li><a href="#b-contact">Contact</a></li><li><button type="button" class="tog" aria-label="Switch colour theme"></button></li></ul></nav>
  <header class="hero">
    <p class="lbl2 b">Student Research Intern at the ABB Robotics Centre of Excellence, Chennai</p>
    <h1 class="b">Roger E<span>.</span></h1>
    <div class="roles">${D.roles.map(r => `<span class="b">${esc(r)}</span>`).join('')}</div>
    <p class="sum b">${esc(D.summary)}</p>
    <div class="cta b"><a class="btn pri" href="#b-work">See the work</a><a class="btn" href="mailto:${c.email}">Get in touch</a></div>
  </header>
  <div class="stats">${[[P.length, 'projects shipped or in progress'], ['20+', '360° scenes in the lab VR tour'], ['2026', 'research intern since March'], ['2', 'ABB robots driven from code']].map(([n, l]) => `<div class="b"><b>${n}</b><span>${l}</span></div>`).join('')}</div>

  <section id="b-work"><div class="sh"><h2 class="b">Selected <em>work</em></h2><p class="b">From webcams that play games to robots that follow your hand</p></div>
    <div class="grid">${P.map((p, i) => i < 3 ? `
      <article class="card big b"><div class="art">${svgArt(p.id, p.t + ' illustration')}</div><div style="display:grid;gap:12px;align-content:start">
        <span class="lbl2">${esc(p.sub)}</span><h3>${esc(p.t)}</h3><p class="lead">${esc(p.lead)}</p>
        <ul>${p.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${p.why ? `<p class="why"><b>Design decision.</b> ${esc(p.why)}</p>` : ''}
        <div class="chips">${p.st.map(s => `<span>${esc(s)}</span>`).join('')}</div></div></article>` : `
      <article class="card b"><div class="art">${svgArt(p.id, p.t + ' illustration')}</div>
        <h3>${esc(p.t)}${p.wip ? '<span class="wip">in progress</span>' : ''}</h3><p class="sub">${esc(p.sub)}</p><p class="lead">${esc(p.lead)}</p>
        <div class="chips">${p.st.map(s => `<span>${esc(s)}</span>`).join('')}</div></article>`).join('')}</div>
  </section>

  <section id="b-xp"><div class="sh"><h2 class="b">Experi<em>ence</em></h2></div>
    ${D.experience.map(e => `<div class="xp"><p class="w b">${esc(e.when)}</p><div><h3 class="b">${esc(e.role)}</h3><p class="o b">${esc(e.org)}</p><ul class="b">${e.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>`).join('')}
  </section>

  <section id="b-skills"><div class="sh"><h2 class="b">The <em>toolkit</em></h2><p class="b">Tools I have shipped with</p></div>
    <div class="sk">${D.skills.map(([a, s]) => `<div class="b"><b>${esc(a)}</b><span>${esc(s)}</span></div>`).join('')}</div>
  </section>

  <section><div class="sh"><h2 class="b">Education &amp; <em>recognition</em></h2></div>
    <div class="rec">${[...D.education, ...D.recognition].map(([a, s, w]) => `<div class="rw b"><div><b>${esc(a)}</b><em>${esc(s)}</em></div><span>${esc(w)}</span></div>`).join('')}</div>
  </section>

  <div class="contact" id="b-contact"><figure class="me b"><img src="./v/me-manga.webp" alt="Roger E, drawn in manga style with headphones" width="672" height="900" loading="lazy"></figure><div class="ct"><p class="lbl2 b">Say hello</p><h2 class="b">Let's build <em>something.</em></h2><p class="b">Open to internships in full-stack, game and XR development, and robotics software. ${esc(c.city)}.</p>
    <div class="cta"><a class="btn pri b" href="mailto:${c.email}">Email ${esc(c.email)}</a><a class="btn b" href="${c.github}">GitHub · Alta-04</a><a class="btn b" href="${c.linkedin}">LinkedIn</a></div></div></div>
  <footer class="b"><span>© 2026 ${esc(D.name)}</span><span>Built in plain HTML, CSS and JavaScript</span></footer>
  </div>
  <div class="ov" aria-hidden="true"></div>
  <div class="pill" role="status"><span class="dots" aria-hidden="true">${AGENTS.map(([, col]) => `<i style="background:${col}"></i>`).join('')}</span><span class="lbl"><b class="na">6</b> agents</span><span><b class="ly">0</b>/<b class="lt">0</b> layers</span><span class="pb" aria-hidden="true"><u></u></span><button type="button" class="skip">Skip build</button><button type="button" class="again">Replay</button></div>`;

  // theme: light by default, remembered per browser when storage is available
  const tog = root.querySelector('.tog');
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  const setT = t => { root.dataset.t = t; document.body.classList.toggle('b-dark', t === 'dark'); tog.innerHTML = (t === 'dark' ? SUN + 'Light' : MOON + 'Dark'); tog.setAttribute('aria-pressed', t === 'dark'); try { localStorage.setItem('rb-theme', t); } catch (e) {} };
  let saved = 'light'; try { saved = localStorage.getItem('rb-theme') || 'light'; } catch (e) {}
  setT(saved);
  tog.addEventListener('click', () => setT(root.dataset.t === 'dark' ? 'light' : 'dark'));

  // on phones the root's own anchors are fine; keep in-page links working inside the hash-routed shell
  root.querySelectorAll('a[href^="#b-"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); root.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }); }));

  const ov = root.querySelector('.ov'), blocks = [...root.querySelectorAll('.b')];
  const ly = root.querySelector('.ly'), lt = root.querySelector('.lt'), pb = root.querySelector('.pb'), na = root.querySelector('.na');
  lt.textContent = blocks.length;
  let built = 0, alive = true;
  let park = () => {};
  const done = el => { if (el.classList.contains('done')) return; el.classList.add('done'); built++; ly.textContent = built; pb.style.setProperty('--p', built / blocks.length); if (built === blocks.length) setTimeout(() => park(), 700); };
  if (reduced()) { blocks.forEach(done); return () => document.body.classList.remove('b-dark'); }

  // Type an element's text in, keeping its markup: every text node is emptied, then refilled a few characters per frame.
  const typeIn = el => new Promise(res => {
    const nodes = []; const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: n => n.data.trim() ? 1 : 3 });
    while (tw.nextNode()) nodes.push([tw.currentNode, tw.currentNode.data]);
    const total = nodes.reduce((a, [, t]) => a + t.length, 0);
    if (!total) { done(el); return res(); }
    nodes.forEach(([n]) => n.data = '');
    el.classList.add('typing'); done(el);
    const per = Math.max(1, Math.ceil(total / 48)); let k = 0;
    const step = () => {
      if (!alive) return res();
      k = Math.min(total, k + per); let left = k;
      for (const [n, t] of nodes) { const c = Math.min(t.length, Math.max(0, left)); if (n.data.length !== c) n.data = t.slice(0, c); left -= t.length; }
      if (k < total) requestAnimationFrame(step); else { el.classList.remove('typing'); res(); }
    };
    requestAnimationFrame(step);
    el._finish = () => { nodes.forEach(([n, t]) => n.data = t); el.classList.remove('typing'); k = total; };
  });

  const n = innerWidth < 680 ? 4 : 6; na.textContent = n;
  const origin = () => root.getBoundingClientRect().top + scrollY;
  const rect = el => { const r = el.getBoundingClientRect(), o = origin(); return { x: r.left, y: r.top + scrollY - o, w: r.width, h: r.height }; };
  const agents = AGENTS.slice(0, n).map(([name, col], i) => {
    const el = document.createElement('div'); el.className = 'ag';
    el.innerHTML = `<svg width="18" height="22" viewBox="0 0 18 22"><path d="M1 1l15 9.5-6.6 1.4L13 20l-3 1.4-3.6-8.1L1 18z" fill="${col}" stroke-width="1.4" stroke-linejoin="round"/></svg><span style="background:${col}">${name}</span>`;
    root.appendChild(el);
    const a = { el, name, col, x: innerWidth * (.15 + .14 * i), y: scrollY - origin() + innerHeight * (.2 + .1 * (i % 3)), busy: false, tid: 0 };
    el.style.transform = `translate(${a.x}px,${a.y}px)`; return a;
  });
  const place = a => { a.el.style.transform = `translate(${a.x}px,${a.y}px)`; };
  const tween = (a, x, y, ms, onStep) => new Promise(res => {
    const x0 = a.x, y0 = a.y, t0 = performance.now(), id = ++a.tid;
    const st = now => { if (!alive || a.tid !== id) return res(); const k = Math.min(1, (now - t0) / ms), e = ease(k);
      a.x = x0 + (x - x0) * e; a.y = y0 + (y - y0) * e + Math.sin(k * Math.PI) * -18; place(a); onStep && onStep(k, e);
      k < 1 ? requestAnimationFrame(st) : res(); };
    requestAnimationFrame(st);
  });
  const wait = ms => new Promise(r => setTimeout(r, ms));

  // queue: blocks enter it when they come near the viewport, in page order
  const queue = []; const queued = new Set();
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting && !queued.has(e.target) && !e.target.classList.contains('done')) { queued.add(e.target); queue.push(e.target); } });
    queue.sort((p, q) => p.compareDocumentPosition(q) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    agents.forEach(a => a.busy || work(a));
  }, { rootMargin: '0px 0px 10% 0px' });
  blocks.forEach(el => io.observe(el));

  async function work(a) {
    a.busy = true;
    while (alive && queue.length) {
      const el = queue.shift(); if (el.classList.contains('done')) continue;
      const r = rect(el), small = r.w * r.h < 9000;
      await tween(a, r.x, r.y, small ? 260 : 420);
      if (!alive) return;
      const w = document.createElement('div'); w.className = 'wire';
      w.style.cssText = `left:${r.x}px;top:${r.y}px;width:0;height:0`;
      const g = document.createElement('div'); g.className = 'guide'; g.style.top = r.y + 'px';
      const v = document.createElement('div'); v.className = 'vguide'; v.style.left = r.x + 'px';
      const tag = document.createElement('i'); tag.textContent = `${el.tagName.toLowerCase()} · ${Math.round(r.w)}×${Math.round(r.h)}`;
      w.appendChild(tag); ov.append(g, v, w);
      await tween(a, r.x + r.w, r.y + r.h, small ? 200 : 360, (k, e) => { w.style.width = r.w * e + 'px'; w.style.height = r.h * e + 'px'; });
      await wait(small ? 60 : 140);
      g.remove(); v.remove(); w.classList.add('out'); setTimeout(() => w.remove(), 400);
      await Promise.race([typeIn(el), wait(small ? 500 : 900)]);
    }
    a.busy = false;
    if (alive) idle(a);
  }
  // idle agents drift near the visible area so the page always feels inhabited
  async function idle(a) {
    while (alive && !parked && !a.busy && !queue.length) {
      const top = scrollY - origin();
      await tween(a, innerWidth * (.1 + Math.random() * .8), top + innerHeight * (.15 + Math.random() * .6), 1400 + Math.random() * 1200);
      await wait(400 + Math.random() * 900);
    }
    if (alive && !parked && !a.busy && queue.length) work(a);
  }

  // when every layer is built, the cursors gather into a slowly turning ring in the bottom-right corner, tips pointing in
  let parked = false, ang = 0, orb = 0;
  const ring = i => { const R = 30, cx = innerWidth - 74, cy = innerHeight - (innerWidth < 680 ? 120 : 96), t = ang + i / agents.length * Math.PI * 2;
    return [cx + Math.cos(t) * R, scrollY - origin() + cy + Math.sin(t) * R, t]; };
  const aim = (a, t) => { a.el.querySelector('svg').style.transform = `rotate(${(t * 180 / Math.PI) + 306}deg)`; };
  park = async () => {
    if (parked || !alive) return; parked = true; root.classList.add('parked');
    await Promise.all(agents.map((a, i) => { const [x, y, t] = ring(i); aim(a, t); return tween(a, x, y, 900 + i * 90); }));
    if (!parked) return;
    const spin = () => { if (!parked || !alive) return; ang += .006; agents.forEach((a, i) => { const [x, y, t] = ring(i); a.x = x; a.y = y; place(a); aim(a, t); }); orb = requestAnimationFrame(spin); };
    spin();
  };
  const unpark = () => { parked = false; cancelAnimationFrame(orb); root.classList.remove('parked'); agents.forEach(a => { a.tid++; a.busy = false; a.el.querySelector('svg').style.transform = ''; }); };

  root.querySelector('.skip').addEventListener('click', () => { queue.length = 0; blocks.forEach(el => { el._finish && el._finish(); done(el); }); });
  root.querySelector('.again').addEventListener('click', () => {
    unpark();
    built = 0; ly.textContent = 0; pb.style.setProperty('--p', 0); queue.length = 0; queued.clear(); ov.innerHTML = '';
    blocks.forEach(el => { el._finish && el._finish(); el.classList.remove('done'); io.unobserve(el); io.observe(el); });
    scrollTo({ top: root.getBoundingClientRect().top + scrollY, behavior: 'auto' });
  });

  return () => { alive = false; cancelAnimationFrame(orb); io.disconnect(); agents.forEach(a => a.el.remove()); document.body.classList.remove('b-dark'); };
}
