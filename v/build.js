import { D, esc, reduced } from '../data.js';
import { svgArt } from './art.js';

const AGENTS = [['layout', '#3a6df0'], ['type', '#d9467a'], ['copy', '#d98e1f'], ['style', '#1f9e6e'], ['motion', '#8a55e0'], ['assets', '#e0603a'], ['grid', '#2b9bb5'], ['colour', '#c2410c'], ['buttons', '#4f46e5'], ['text', '#be185d'], ['shape', '#0e7490'], ['review', '#a16207'], ['select', '#7c3aed'], ['snap', '#db2777'], ['fill', '#047857'], ['frame', '#2563eb']];
const WRONG = ['#3a6df0', '#1f9e6e', '#d9467a', '#8a55e0', '#2b9bb5'];
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

export function mount(root) {
  const c = D.contact, P = D.projects;
  const n = innerWidth < 680 ? 8 : 16;
  const b = 'class="b"';
  root.innerHTML = `<div class="wrap">
  <nav class="top b"><b>${esc(D.name)}</b><ul><li><a href="#b-work">Work</a></li><li><a href="#b-xp">Experience</a></li><li><a href="#b-skills">Skills</a></li><li><a href="#b-contact">Contact</a></li><li><button type="button" class="tog" aria-label="Switch colour theme"></button></li></ul></nav>
  <header class="hero">
    <p class="lbl2 b">Student Research Intern at the ABB Robotics Centre of Excellence, Chennai</p>
    <h1 class="b">Roger E<span>.</span></h1>
    <div class="roles">${D.roles.map(r => `<span class="b">${esc(r)}</span>`).join('')}</div>
    <p class="sum b">${esc(D.summary)}</p>
    <div class="cta"><a class="btn pri b" href="#b-work">See the work</a><a class="btn b" href="mailto:${c.email}">Get in touch</a></div>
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

  <div class="contact" id="b-contact"><figure class="me b"><img src="./v/me-manga.webp" srcset="./v/me-manga-420.webp 420w, ./v/me-manga-560.webp 560w, ./v/me-manga.webp 672w" sizes="(max-width: 680px) 70vw, 420px" alt="Roger E, drawn in manga style with headphones" width="672" height="900" loading="lazy"></figure><div class="ct"><p class="lbl2 b">Say hello</p><h2 class="b">Let's build <em>something.</em></h2><p class="b">Open to internships in full-stack, game and XR development, and robotics software. ${esc(c.city)}.</p>
    <div class="cta"><a class="btn pri b" href="mailto:${c.email}">Email ${esc(c.email)}</a><a class="btn b" href="${c.github}">GitHub · Alta-04</a><a class="btn b" href="${c.linkedin}">LinkedIn</a></div></div></div>
  <footer class="b"><span>© 2026 ${esc(D.name)}</span><span>Built in plain HTML, CSS and JavaScript</span></footer>
  </div>
  <div class="ov" aria-hidden="true"></div>
  <div class="pill" role="status"><span class="dots" aria-hidden="true">${AGENTS.slice(0, n).map(([, col]) => `<i style="background:${col}"></i>`).join('')}</span><span class="lbl"><b class="na">${n}</b> agents</span><span><b class="ly">0</b>/<b class="lt">0</b> layers</span><span class="pb" aria-hidden="true"><u></u></span><button type="button" class="skip">Skip build</button><button type="button" class="again">Replay</button></div>
  <button type="button" class="fab" data-tip="Replay the build" aria-label="Replay the build"><span class="rg" aria-hidden="true">${AGENTS.slice(0, n).map(([, col], i) => `<i style="background:${col};--a:${i * 360 / n}deg"></i>`).join('')}</span><svg viewBox="0 0 18 22" aria-hidden="true"><path d="M1 1l15 9.5-6.6 1.4L13 20l-3 1.4-3.6-8.1L1 18z" fill="currentColor"/></svg></button>`;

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
  const done = el => { if (el.classList.contains('done')) return; el.classList.add('done'); built++; ly.textContent = built; pb.style.setProperty('--p', built / blocks.length); if (built === blocks.length) { try { sessionStorage.setItem('rb-built', '1'); } catch (e) {} setTimeout(() => park(), 700); } };
  if (reduced()) { blocks.forEach(done); return () => document.body.classList.remove('b-dark'); }


  // ---------- what each block's build looks like ----------
  // frame: draw a wireframe, type the copy in · retext: type a placeholder, select it, retype the real copy
  // scr: copy decodes from scrambled glyphs · drag: the block lands off-grid and is dragged into its slot
  // btn: a grey box gets its corners rounded, its fill and then its label · grp: the first item is built,
  // Alt-dragged as a duplicate into each sibling's slot, each duplicate then selected and retyped · _rc: starts in the wrong colour, gets repainted
  const tag = (sel, op, more) => root.querySelectorAll(sel).forEach((el, i) => { el._op = op; if (more) more(el, i); });
  const PH = ['Section title', 'Heading', 'Title goes here', 'Lorem ipsum', 'Untitled'];
  tag('.hero .lbl2', 'retext', el => el._ph = 'Label text');
  tag('.hero h1', 'retext', el => { el._ph = 'Your Name'; el._rc = 1; });
  tag('.hero .sum, .sh p, .contact .ct > p.b:not(.lbl2)', 'scr');
  tag('.btn.b', 'btn');
  tag('.sh h2', 'retext', (el, i) => { el._ph = PH[i % PH.length]; el._rc = 1; });
  tag('.contact h2', 'retext', el => { el._ph = 'Headline'; el._rc = 1; });
  tag('.xp h3', 'retext', el => el._ph = 'Job title');
  tag('.card, .contact .me', 'drag');
  [['.roles > span', 'roles'], ['.stats > div', 'stats'], ['.sk > div', 'sk'], ['.rec > .rw', 'rec']].forEach(([s, g]) => tag(s, 'grp', el => el.dataset.grp = g));
  blocks.forEach(el => el._orig = el.innerHTML);

  const GLYPH = 'abcdefghijklmnopqrstuvwxyz#%&*+=<>/';
  const rnd = t => t.replace(/\S/g, () => GLYPH[(Math.random() * GLYPH.length) | 0]);
  // Hide an element's text now; the returned function types (or decodes) it back in, keeping the markup.
  // Typed text keeps the rest of the line in place as invisible "ghost" text, so every block already has
  // its final size and nothing below it moves while it types.
  const prep = (el, scr) => {
    const nodes = []; const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: x => x.data.trim() ? 1 : 3 });
    while (tw.nextNode()) nodes.push([tw.currentNode, tw.currentNode.data]);
    const total = nodes.reduce((s, [, t]) => s + t.length, 0);
    let fin = false;
    const parts = nodes.map(([x, t]) => {
      if (scr) { x.data = rnd(t); return null; }
      const w = document.createElement('span'), typed = document.createTextNode(''), gh = document.createElement('span');
      gh.className = 'gh'; gh.textContent = t; w.append(typed, gh); x.replaceWith(w); return { w, typed, gh };
    });
    const restore = () => nodes.forEach(([x, t], i) => { x.data = t; const p = parts[i]; if (p && p.w.parentNode) p.w.replaceWith(x); });
    el._finish = () => { fin = true; restore(); el.classList.remove('typing'); };
    return (k = 1) => new Promise(res => {
      done(el); if (!total || fin) { restore(); return res(); }
      if (!scr) el.classList.add('typing');
      // typing takes time in proportion to the text (within limits), stretched or squeezed by the cursor's tempo
      const dur = Math.min(scr ? 750 : 950, Math.max(scr ? 380 : 300, total * (scr ? 6 : 22))) * k, t0 = performance.now();
      const step = now => {
        if (!alive || fin) return res();
        const shown = Math.min(total, Math.ceil(total * Math.min(1, (now - t0) / dur))); let left = shown;
        let cur = -1;
        nodes.forEach(([x, t], i) => { const c = Math.min(t.length, Math.max(0, left)), p = parts[i];
          if (c < t.length && cur < 0) cur = i;
          if (scr) x.data = t.slice(0, c) + rnd(t.slice(c));
          else { p.typed.data = t.slice(0, c); p.gh.textContent = t.slice(c); p.gh.classList.toggle('cur', i === cur); }
          left -= t.length; });
        if (shown < total) requestAnimationFrame(step); else { el.classList.remove('typing'); restore(); res(); }
      };
      requestAnimationFrame(step);
    });
  };
  const typeIn = (el, scr, k) => prep(el, scr)(k);
  const swap = (el, html) => { el.innerHTML = html; el._dirty = html !== el._orig; };

  const origin = () => root.getBoundingClientRect().top + scrollY;
  const rect = el => { const r = el.getBoundingClientRect(), o = origin(); return { x: r.left, y: r.top + scrollY - o, w: r.width, h: r.height }; };
  // the crew starts out of the corner where the replay button lives, and goes back there at the end
  const spawn = (f => [f.left + f.width / 2, f.top + f.height / 2])(root.querySelector('.fab').getBoundingClientRect());
  const agents = AGENTS.slice(0, n).map(([name, col], i) => {
    const el = document.createElement('div'); el.className = 'ag';
    el.innerHTML = `<svg width="18" height="22" viewBox="0 0 18 22"><path d="M1 1l15 9.5-6.6 1.4L13 20l-3 1.4-3.6-8.1L1 18z" fill="${col}" stroke-width="1.4" stroke-linejoin="round"/></svg><span style="background:${col}">${name}</span><em class="tip" style="--c:${col}"></em>`;
    root.appendChild(el);
    const a = { el, name, col, tipEl: el.querySelector('.tip'), x: spawn[0], y: scrollY - origin() + spawn[1], busy: false, tid: 0, tt: 0, k: 1, q: [], cur: null };
    el.style.transform = `translate(${a.x}px,${a.y}px)`; return a;
  });
  const place = a => { a.el.style.transform = `translate(${a.x}px,${a.y}px)`; };
  const tween = (a, x, y, ms, onStep, arc = true) => new Promise(res => {
    const x0 = a.x, y0 = a.y, t0 = performance.now(), id = ++a.tid; ms *= a.k || 1;
    const st = now => { if (!alive || a.tid !== id) return res(); const k = Math.min(1, (now - t0) / ms), e = ease(k);
      a.x = x0 + (x - x0) * e; a.y = y0 + (y - y0) * e + (arc ? Math.sin(k * Math.PI) * -18 : 0); place(a); onStep && onStep(k, e);
      k < 1 ? requestAnimationFrame(st) : res(); };
    requestAnimationFrame(st);
  });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const aw = (a, ms) => wait(ms * a.k);
  // a small action label beside the cursor (⌘C, ⌘V, drag, radius…) and a click ripple at its tip
  const say = (a, t, ms = 750) => { a.tipEl.textContent = t; a.tipEl.classList.add('on'); clearTimeout(a.tt); a.tt = setTimeout(() => a.tipEl.classList.remove('on'), ms); };
  const click = a => { const r = document.createElement('b'); r.className = 'rip'; r.style.cssText = `left:${a.x}px;top:${a.y}px;--c:${a.col}`; ov.appendChild(r); setTimeout(() => r.remove(), 650); };
  const box = (cls, r) => { const w = document.createElement('div'); w.className = cls; w.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`; ov.appendChild(w); return w; };

  // draw a wireframe over the block's slot (or over rr, where it will first be placed), with guides and a size tag
  async function frame(a, el, L, rr) {
    const r = rr || rect(el), small = r.w * r.h < 9000;
    await tween(a, r.x, r.y, small ? 260 : 420); if (!L()) return false;
    const w = box('wire', { ...r, w: 0, h: 0 });
    const g = document.createElement('div'); g.className = 'guide'; g.style.top = r.y + 'px';
    const v = document.createElement('div'); v.className = 'vguide'; v.style.left = r.x + 'px';
    const t = document.createElement('i'); t.textContent = `${el.tagName.toLowerCase()} · ${Math.round(r.w)}×${Math.round(r.h)}`;
    w.appendChild(t); ov.append(g, v);
    await tween(a, r.x + r.w, r.y + r.h, small ? 200 : 360, (k, e) => { w.style.width = r.w * e + 'px'; w.style.height = r.h * e + 'px'; });
    await aw(a, small ? 60 : 140);
    g.remove(); v.remove(); w.classList.add('out'); setTimeout(() => w.remove(), 400);
    return L();
  }
  // the cursor parks at the start of a block's text while it types in
  const toText = (a, el) => { const r = rect(el); return tween(a, r.x + Math.min(20, r.w * .1), r.y + Math.min(r.h * .5, 24), 220); };
  // type a placeholder, select it, then type the real copy over it
  async function retext(a, el, L) {
    swap(el, esc(el._ph));
    const run = prep(el);
    if (!await frame(a, el, L)) return;
    await run(a.k); if (!L()) return;
    const r = rect(el); await tween(a, r.x + Math.min(r.w, 260) * .5, r.y + r.h * .55, 260); if (!L()) return;
    say(a, 'rename'); click(a); el.classList.add('sel'); await aw(a, 460); if (!L()) return;
    swap(el, el._orig); el.classList.remove('sel');
    await typeIn(el, false, a.k);
  }
  // the cursor draws the block off to one side, grabs it (it lifts and tilts) and drags it into its slot
  async function drag(a, el, L) {
    const r = rect(el), side = r.x + r.w / 2 > innerWidth / 2 ? -1 : 1;
    const dx = side * (50 + Math.random() * 110), dy = 60 + Math.random() * 80, rot = side * (1.5 + Math.random() * 2.5);
    const run = prep(el);
    if (!await frame(a, el, L, { ...r, x: r.x + dx, y: r.y + dy })) return;
    el.style.transition = 'opacity .3s'; el.style.transform = `translate(${dx}px,${dy}px)`; done(el);
    const gx = r.x + dx + Math.min(70, r.w * .3), gy = r.y + dy + 26;
    await tween(a, gx, gy, 300); if (!L()) return;
    say(a, 'drag', 1100); a.el.classList.add('grab'); click(a);
    el.classList.add('lift'); el.style.transition = 'transform .18s'; el.style.transform = `translate(${dx}px,${dy}px) rotate(${rot}deg)`;
    await aw(a, 200); if (!L()) return;
    const slot = box('slot', r);
    el.style.transition = 'none';
    await tween(a, gx - dx, gy - dy, 700, (k, e) => { el.style.transform = `translate(${dx * (1 - e)}px,${dy * (1 - e)}px) rotate(${rot * (1 - e)}deg)`; }, false);
    a.el.classList.remove('grab'); slot.classList.add('out'); setTimeout(() => slot.remove(), 400);
    if (!L()) return;
    el.style.transition = 'transform .35s cubic-bezier(.2,1.5,.4,1)'; el.style.transform = ''; el.classList.remove('lift');
    setTimeout(() => { if (!el.classList.contains('lift')) el.style.transition = ''; }, 400);
    await toText(a, el); await run(a.k);
  }
  // the cursor draws a grey box, rounds its corners from a handle, fills it, then types the label
  async function button(a, el, L) {
    el.style.minWidth = el.getBoundingClientRect().width + 'px';
    const run = prep(el); el.classList.add('proto');
    if (!await frame(a, el, L)) return;
    done(el);
    const r = rect(el); await tween(a, r.x + r.w, r.y, 240); if (!L()) return;
    say(a, 'radius');
    await tween(a, r.x + r.w - 12, r.y + 12, 520, (k, e) => el.style.borderRadius = (3 + (r.h / 2 - 3) * e) + 'px', false); if (!L()) return;
    await tween(a, r.x + r.w * .5, r.y + r.h * .55, 220); click(a); say(a, 'fill'); el.classList.remove('proto'); await aw(a, 320);
    el.style.borderRadius = '';
    await run(a.k); el.style.minWidth = '';
  }
  // repaint an element that was built in the wrong colour
  async function recolor(a, el, L) {
    const r = rect(el); await tween(a, r.x + Math.min(r.w, 300) * .5, r.y + r.h * .5, 340); if (!L()) return;
    click(a); say(a, 'colour');
    const sw = document.createElement('div'); sw.className = 'sw'; sw.style.cssText = `left:${a.x + 16}px;top:${a.y + 18}px`;
    sw.innerHTML = [...WRONG.slice(0, 3).map(c => `<i style="background:${c}"></i>`), '<i class="ok"></i>'].join(''); ov.appendChild(sw);
    await aw(a, 420); if (!L()) return sw.remove();
    sw.querySelector(".ok").classList.add('on'); await aw(a, 240);
    el.classList.remove('wrong'); await aw(a, 300); sw.classList.add('out'); setTimeout(() => sw.remove(), 300);
  }
  // groups: the first item is built from scratch; every other item is a duplicate that a cursor Alt-drags
  // out of the first one, drops in place and retypes; any cursor can take a duplicate
  const groups = {};
  const group = el => { const g = el.dataset.grp; if (!groups[g]) { let ok; const p = new Promise(r => ok = r); groups[g] = { lead: el, p, ok }; } return groups[g]; };
  async function copyLead(a, el, L) {
    const G = group(el); G.eta = performance.now() + raw(el) * a.k;
    if (!await frame(a, el, L)) return;
    await toText(a, el); await typeIn(el, false, a.k); if (!L()) return;
    G.copied = true; G.at = performance.now(); G.ok();
  }
  async function dupe(a, s, L) {
    const G = group(s), lead = G.lead;
    let lr = rect(lead); await tween(a, lr.x + lr.w * .5, lr.y + lr.h * .5, 320); if (!L()) return;
    await G.p; if (!L()) return;
    // the duplicate is a clone sitting on top of the original, inside the same container so it keeps its styling
    const par = s.parentElement, pr = par.getBoundingClientRect(), lb = lead.getBoundingClientRect();
    lr = rect(lead); await tween(a, lr.x + lr.w * .5, lr.y + lr.h * .5, 160); if (!L()) return;
    const gh = lead.cloneNode(true); gh.className = lead.className + ' ghost done'; gh.classList.remove('typing', 'sel'); delete gh.dataset.grp;
    gh.style.cssText = `position:absolute;left:${lb.left - pr.left}px;top:${lb.top - pr.top}px;width:${lb.width}px;height:${lb.height}px;margin:0;transition:none`;
    par.appendChild(gh); a.el.classList.add('grab'); click(a); say(a, '⌥ drag', 1100);
    await aw(a, 160); if (!L()) return gh.remove();
    s.style.transition = 'none'; s.style.transform = 'none';
    const sb = s.getBoundingClientRect(), ddx = sb.left - lb.left, ddy = sb.top - lb.top;
    await tween(a, a.x + ddx, a.y + ddy, 620, (k, e) => gh.style.transform = `translate(${ddx * e}px,${ddy * e}px)`, false);
    a.el.classList.remove('grab');
    if (!L()) return gh.remove();
    // dropped: the duplicate becomes this item, then gets its own text
    swap(s, lead._orig); done(s); gh.remove();
    requestAnimationFrame(() => { s.style.transition = ''; s.style.transform = ''; });
    await aw(a, 220); if (!L()) return;
    const r = rect(s); await tween(a, r.x + Math.min(r.w * .5, 90), r.y + r.h * .5, 180); if (!L()) return;
    click(a); say(a, 'edit text'); s.classList.add('sel'); await aw(a, 320); if (!L()) return;
    swap(s, s._orig); s.classList.remove('sel');
    await typeIn(s, false, a.k);
  }
  // while a block is built it keeps the exact size it will end with, so placeholders and swaps never move the page
  const lock = el => { const r = el.getBoundingClientRect(); el.style.boxSizing = 'border-box'; el.style.height = r.height + 'px';
    if (el._op === 'grp' || el._op === 'btn' || getComputedStyle(el).display.startsWith('inline')) {
      el.style.width = r.width + 'px'; el.style.overflow = 'hidden'; if (r.height < 56) el.style.whiteSpace = 'nowrap'; } };
  const unlock = el => { ['boxSizing', 'minHeight', 'width', 'height', 'whiteSpace', 'overflow'].forEach(p => el.style[p] = ''); };
  async function task(a, el, L) {
    if (el.classList.contains('done')) return;
    lock(el);
    await run(a, el, L);
    if (L()) unlock(el);
  }
  async function run(a, el, L) {
    if (el._rc) { el.style.setProperty('--wc', WRONG[(Math.random() * WRONG.length) | 0]); el.classList.add('wrong'); }
    const op = el._op;
    if (op === 'drag') await drag(a, el, L);
    else if (op === 'btn') await button(a, el, L);
    else if (op === 'grp') await (group(el).lead === el ? copyLead : dupe)(a, el, L);
    else if (op === 'retext') await retext(a, el, L);
    else { if (!await frame(a, el, L)) return; await toText(a, el); await typeIn(el, op === 'scr', a.k); }
    if (el._rc && L()) await recolor(a, el, L);
  }
  // rough length of each kind of task at normal tempo, in ms
  const cal = {};   // measured/estimated ratio per kind of task, learned as the build runs
  const kind = el => el._op + (el._rc ? '+c' : '') + (el._op === 'grp' ? (group(el).lead === el ? 'L' : 'P') : '');
  const cost = el => (cal[kind(el)] || 1) * raw(el);
  const raw = el => { const op = el._op, big = el.getBoundingClientRect().height > 120;
    return (op === 'drag' ? 2450 : op === 'btn' ? 2550 : op === 'retext' ? (el._rc ? 1950 : 2500) : op === 'grp' ? (group(el).lead === el ? 1750 : 3500) : op === 'scr' ? (big ? 2050 : 1600) : big ? 2500 : 1850) + (el._rc ? 1450 : 0); };

  // Scheduling: each batch of blocks that scrolls into view is shared out across all the cursors (least-loaded first,
  // nearest on ties), then every cursor's tempo is set so that the whole crew finishes its work at about the same moment.
  let epoch = 0;
  const queued = new Set();
  const DUPE = 2700;   // a duplicate's own work once its group's first item is ready
  const left = a => { const now = performance.now(), c = a.cur;
    let cur = c ? Math.max(0, c.est - (now - c.t0) / a.k) : 0;
    // a paste waiting on its group's copy: what's left is the wait plus the paste itself
    if (c && c.G) cur = !c.G.copied ? Math.max(0, (c.G.eta ? Math.max(c.G.eta, now + 300) : now + 2000) - now) + DUPE
      : Math.max(0, DUPE - (now - Math.max(c.t0, c.G.at)) / a.k);
    return a.q.reduce((s, t) => s + t.est, 0) + cur; };
  const balance = () => {
    const loads = agents.map(left), busy = loads.filter(x => x > 0); if (!busy.length) return;
    const T = Math.max(Math.max(...busy) / 1.7, busy.reduce((s, x) => s + x, 0) / busy.length);
    agents.forEach((a, i) => { a.k = loads[i] > 0 ? Math.min(3, Math.max(.45, T / loads[i])) : 1;
      // whoever builds a group's first item is holding up the pastes: never slow it down
      const holds = [a.cur && a.cur.el, ...a.q.map(t => t.el)].some(el => el && el._op === 'grp' && !groups[el.dataset.grp]?.copied && groups[el.dataset.grp]?.lead === el);
      if (holds) a.k = Math.min(a.k, .7); });
  };
  const io = new IntersectionObserver(es => {
    const fresh = es.filter(e => e.isIntersecting && !queued.has(e.target) && !e.target.classList.contains('done')).map(e => e.target);
    if (!fresh.length) return;
    fresh.sort((p, q) => p.compareDocumentPosition(q) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    fresh.forEach(el => { queued.add(el); if (el._op === 'grp') group(el); });
    const loads = agents.map(left);
    for (const el of fresh) {
      const r = rect(el), est = cost(el); let best = 0, bs = Infinity;
      const isLead = el._op === 'grp' && group(el).lead === el;
      agents.forEach((a, i) => { const sc = loads[i] + (isLead ? 0 : Math.hypot(a.x - r.x, a.y - r.y) * .3); if (sc < bs) { bs = sc; best = i; } });
      // a paste cannot start before its group's first item is copied: count that wait, and build the first item first
      const G = el._op === 'grp' ? group(el) : null, lead = G && G.lead === el;
      // the cursor that builds a group's first item also drags its first duplicate
      if (G && lead) G.agent = best;
      else if (G && G.agent != null && !G.own) { best = G.agent; G.own = true; }
      const e2 = G && !lead && !G.copied ? Math.max(est, cost(G.lead) * 1.2 + DUPE) : est;
      agents[best].q[lead ? 'unshift' : 'push']({ el, est: e2 }); loads[best] += e2;
    }
    balance();
    agents.forEach(a => a.busy || parked || !a.q.length || work(a));
  }, { rootMargin: '0px 0px 10% 0px' });
  blocks.forEach(el => io.observe(el));

  // take the last queued task from whichever cursor has the most work left
  const steal = a => {
    let v = null, most = 0;
    agents.forEach(b => { if (b !== a && b.q.length) { const l = left(b); if (l > most) { most = l; v = b; } } });
    if (!v || most < 900) return false;
    a.q.push(v.q.pop()); return true;
  };
  let tick = 0;
  const keepBalanced = () => { if (tick) return; tick = setInterval(() => { if (!agents.some(a => a.busy)) { clearInterval(tick); tick = 0; return; } balance(); }, 250); };
  async function work(a) {
    a.busy = true; a.tid++; const E = epoch, L = () => alive && E === epoch;
    keepBalanced();
    while (L() && (a.q.length || steal(a))) {
      const t = a.q.shift(), t0 = performance.now(), k0 = a.k, G = t.el._op === 'grp' && group(t.el).lead !== t.el ? group(t.el) : null; a.cur = { est: t.est, t0, G, el: t.el };
      balance();
      await task(a, t.el, L);
      const ratio = (performance.now() - t0) / ((a.k + k0) / 2) / raw(t.el), kd = kind(t.el);
      if (L() && ratio > .3 && ratio < 3) cal[kd] = cal[kd] ? cal[kd] * .6 + ratio * .4 : ratio;
    }
    a.cur = null;
    if (!L()) return;
    a.busy = false; a.k = 1; idle(a);
  }
  // idle agents drift near the visible area so the page always feels inhabited
  async function idle(a) {
    while (alive && !parked && !a.busy && !a.q.length) {
      const top = scrollY - origin();
      await tween(a, innerWidth * (.1 + Math.random() * .8), top + innerHeight * (.15 + Math.random() * .6), 1400 + Math.random() * 1200);
      await wait(400 + Math.random() * 900);
    }
    if (alive && !parked && !a.busy && a.q.length) work(a);
  }

  // when every layer is built, the cursors gather into a turning ring, tips pointing in, then the ring
  // closes up and melts into a small replay button in the bottom-right corner
  const fab = root.querySelector('.fab');
  let parked = false, ang = 0, orb = 0;
  const fabC = () => { const f = fab.getBoundingClientRect(); return [f.left + f.width / 2, f.top + f.height / 2]; };
  const ring = (i, s) => { const R0 = 22 + n * 2.4, R = R0 * s, [fx, fy] = fabC();
    const cx = fx + (Math.min(fx, innerWidth - R0 - 18) - fx) * s, cy = fy + (Math.min(fy, innerHeight - R0 - 18) - fy) * s;
    const t = ang + i / agents.length * Math.PI * 2;
    return [cx + Math.cos(t) * R, scrollY - origin() + cy + Math.sin(t) * R, t]; };
  const aim = (a, t) => { a.el.querySelector('svg').style.transform = `rotate(${(t * 180 / Math.PI) + 306}deg)`; };
  park = async () => {
    if (parked || !alive) return; parked = true; root.classList.add('parked');
    if (seen) { agents.forEach(a => { a.el.style.opacity = 0; }); fab.classList.add('on'); return; }
    await Promise.all(agents.map((a, i) => { a.k = 1; const [x, y, t] = ring(i, 1); aim(a, t); return tween(a, x, y, 900 + i * 50); }));
    if (!parked) return;
    const t0 = performance.now(), SPIN = 1300, SHUT = 650;
    const spin = now => { if (!parked || !alive) return;
      const el = now - t0, c = Math.min(1, Math.max(0, (el - SPIN) / SHUT)), s = 1 - ease(c);
      ang += .006 + c * .05;
      agents.forEach((a, i) => { const [x, y, t] = ring(i, Math.max(s, .02)); a.x = x; a.y = y; place(a); aim(a, t); a.el.style.opacity = 1 - c; });
      if (c > .75) fab.classList.add('on');
      if (c < 1) orb = requestAnimationFrame(spin);
    };
    orb = requestAnimationFrame(spin);
  };
  const unpark = () => {
    parked = false; cancelAnimationFrame(orb); root.classList.remove('parked'); fab.classList.remove('on');
    // the crew pours back out of the button
    const [fx, fy] = fabC();
    agents.forEach(a => { a.tid++; a.busy = false; a.k = 1; a.x = fx; a.y = scrollY - origin() + fy; place(a); a.el.style.opacity = ''; a.el.querySelector('svg').style.transform = ''; });
  };

  // put a block back to its finished or pristine state, whatever step it was interrupted at
  const clean = el => {
    if (el._dirty) swap(el, el._orig); else if (el._finish) el._finish();
    el._finish = null;
    el.classList.remove('typing', 'wrong', 'sel', 'copied', 'lift', 'proto');
    ['transform', 'transition', 'borderRadius', 'minWidth', 'boxSizing', 'minHeight', 'width', 'height', 'whiteSpace', 'overflow'].forEach(p => el.style[p] = ''); el.style.removeProperty('--wc');
  };
  const halt = () => { epoch++; ov.innerHTML = ''; root.querySelectorAll('.ghost').forEach(g => g.remove()); Object.values(groups).forEach(G => G.ok()); for (const g in groups) delete groups[g]; agents.forEach(a => { a.tid++; a.busy = false; a.q.length = 0; a.cur = null; a.k = 1; a.el.classList.remove('grab'); a.tipEl.classList.remove('on'); }); };

  root.querySelector('.skip').addEventListener('click', () => { halt(); blocks.forEach(el => { clean(el); done(el); }); });
  const replay = () => {
    seen = false; halt();
    scrollTo({ top: root.getBoundingClientRect().top + scrollY, behavior: 'auto' });
    unpark();
    built = 0; ly.textContent = 0; pb.style.setProperty('--p', 0); queued.clear();
    blocks.forEach(el => { clean(el); el.classList.remove('done'); io.unobserve(el); io.observe(el); });
  };
  root.querySelector('.again').addEventListener('click', replay);
  fab.addEventListener('click', replay);

  // a section the reader scrolls past before the crew reaches it is finished at once, so fast readers never see blanks
  let sTick = 0;
  const passed = () => { sTick = 0; if (parked) return;
    const busy = new Set(agents.map(a => a.cur && a.cur.el).filter(Boolean));
    for (const el of blocks) {
      if (el.classList.contains('done') || busy.has(el) || el.getBoundingClientRect().bottom > 0) continue;
      agents.forEach(a => { const i = a.q.findIndex(t => t.el === el); if (i >= 0) a.q.splice(i, 1); });
      if (el._op === 'grp') { const G = group(el); if (G.lead === el && !G.copied) { G.copied = true; G.at = performance.now(); G.ok(); } }
      queued.add(el); clean(el); done(el);
    }
  };
  const onScroll = () => { if (!sTick) sTick = requestAnimationFrame(passed); };
  addEventListener('scroll', onScroll, { passive: true });

  // already watched the build this session: show the finished page straight away, crew tucked into the corner button
  let seen = false; try { seen = sessionStorage.getItem('rb-built') === '1'; } catch (e) {}
  if (seen) { halt(); blocks.forEach(el => { queued.add(el); done(el); }); }

  return () => { alive = false; halt(); clearInterval(tick); tick = 0; cancelAnimationFrame(orb); cancelAnimationFrame(sTick); removeEventListener('scroll', onScroll); io.disconnect(); agents.forEach(a => a.el.remove()); document.body.classList.remove('b-dark'); };
}
