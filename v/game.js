import { D, esc, CATS, catCount, reduced } from '../data.js';

export function mount(root) {
  const n = D.projects.length;
  const max = Math.max(...Object.keys(CATS).map(catCount));
  const c = D.contact;

  root.innerHTML = `<div class="bg" aria-hidden="true"></div><div class="dots" aria-hidden="true"></div>${[['技', 8, 12, 260, .12], ['創', 78, 30, 220, .2], ['夢', 4, 62, 300, .08], ['力', 84, 78, 240, .16], ['遊', 46, 92, 200, .22]].map(([c, x, y, s, k]) => `<span class="kanji" lang="ja" aria-hidden="true" style="left:${x}vw;top:${y}vh;font-size:${s}px;--k:${k}">${c}</span>`).join('')}
  <header class="ttl"><span class="big" lang="ja" aria-hidden="true">冒険開始</span><div class="wrap">
    <h1 class="name">${esc(D.name)}</h1>
    <div class="rl">${D.roles.map((r, i) => `<span style="--i:${i}">${esc(r)}</span>`).join('')}</div>
    <a class="start" href="#g-status" data-jump="g-status"><i></i>Press start<span class="jp" lang="ja">スタート</span></a>
    <nav class="mm" aria-label="Sections">${[['g-status','Status'],['g-quests','Quest log'],['g-story','Story so far'],['g-inv','Inventory'],['g-end','Contact']].map(([id,t],i)=>`<a href="#${id}" data-jump="${id}" style="--i:${i}">${t}</a>`).join('')}</nav>
  </div></header>

  <section id="g-status" class="wrap obs" aria-labelledby="gh-status">
    <div class="sh"><h2 id="gh-status">Status</h2><span class="jp" lang="ja">ステータス</span><div class="slash"></div></div>
    <div class="stat">
      <div class="por rv" style="--i:0"><img fetchpriority="high" src="./v/me-manga.webp" srcset="./v/me-manga-420.webp 420w, ./v/me-manga-560.webp 560w, ./v/me-manga.webp 672w" sizes="(max-width: 680px) 70vw, 540px" alt="Roger E, drawn in manga style with headphones" width="672" height="900"></div>
      <div class="card rv" style="--i:1">
        <span class="jp" lang="ja">主人公</span><h3>${esc(D.name)}</h3>
        <span class="cls">Student Research Intern · Year 3 CSE</span>
        <div class="bars">${Object.entries(CATS).map(([k, lab], i) => { const v = catCount(k); return `<div class="bar" style="--i:${i}"><b>${esc(lab)}</b><u style="--v:${(v / max).toFixed(3)}"></u><span>${v} project${v > 1 ? 's' : ''}</span></div>`; }).join('')}</div>
        <p>${esc(D.summary)}</p>
        <p class="note">Bars count the projects below that use each skill.</p>
      </div>
    </div>
  </section>

  <section class="qs" id="g-quests" style="--n:${n}" aria-labelledby="gh-q">
    <div class="sticky"><div class="wrap">
      <div class="sh obs"><h2 id="gh-q">Quest log</h2><span class="jp" lang="ja">クエスト</span><div class="slash"></div></div>
      <div class="stage">
        <div><ul class="menu" role="list">${D.projects.map((p, i) => `<li><button type="button" data-q="${i}" aria-current="${i === 0}">${esc(p.t)}<small>${String(i + 1).padStart(2, '0')}</small></button></li>`).join('')}</ul>
          <div class="prog" aria-hidden="true"><i></i></div></div>
        <div class="deck">${D.projects.map((p, i) => `<article class="q rv ${i === 0 ? 'on' : ''}" data-i="${i}" aria-labelledby="q-${p.id}">
          <span class="no">Quest ${String(i + 1).padStart(2, '0')}<span class="jp" lang="ja">依頼</span>${p.wip ? ' · in progress' : ''}</span>
          <h3 id="q-${p.id}">${esc(p.t)}</h3><p class="sub">${esc(p.sub)}</p>
          <p class="lead">${esc(p.lead)}</p>
          <ul>${p.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
          ${p.why ? `<div class="tip"><b>Design decision</b>${esc(p.why)}</div>` : ''}
          <div class="tg">${p.st.map(s => `<span>${esc(s)}</span>`).join('')}</div>
        </article>`).join('')}</div>
      </div>
    </div></div>
  </section>

  <section id="g-story" class="wrap obs" aria-labelledby="gh-story">
    <div class="sh"><h2 id="gh-story">Story so far</h2><span class="jp" lang="ja">これまでの物語</span><div class="slash"></div></div>
    ${D.experience.map((e, i) => `<div class="dlg rv" style="--i:${i}"><span class="who">${esc(e.when)}</span>
      <h3><span class="typ" data-t="${esc(e.role)}" aria-label="${esc(e.role)}">${esc(e.role)}</span></h3><p class="w">${esc(e.org)}</p>
      <ul>${e.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul><i class="nx" aria-hidden="true"></i></div>`).join('')}
  </section>

  <section id="g-inv" class="wrap obs" aria-labelledby="gh-inv">
    <div class="sh"><h2 id="gh-inv">Inventory</h2><span class="jp" lang="ja">持ち物</span><div class="slash"></div></div>
    <div class="inv">${D.skills.map(([a, b], i) => `<div class="it rv" style="--i:${i}"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>
  </section>

  <section class="wrap obs" aria-labelledby="gh-rec">
    <div class="sh"><h2 id="gh-rec">Records</h2><span class="jp" lang="ja">記録</span><div class="slash"></div></div>
    <div class="rec">${[...D.education, ...D.recognition].map(([a, b, w], i) => `<div class="rw rv" style="--i:${i % 4}"><div><b>${esc(a)}</b><em>${esc(b)}</em></div><span>${esc(w)}</span></div>`).join('')}</div>
  </section>

  <footer class="end" id="g-end"><div class="wrap">
    <h2>Join the party?</h2><span class="jp big2" lang="ja">仲間になる？</span>
    <p>Open to internships in full-stack, game and XR development, and robotics software. ${esc(c.city)}.</p>
    <div class="opts"><a href="mailto:${c.email}">Email<small>${esc(c.email)}</small></a><a href="${c.github}">GitHub<small>Alta-04</small></a><a href="${c.linkedin}">LinkedIn</a></div>
  </div></footer>`;

  const rm = reduced();
  // reveal sections and items as they enter
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('seen'); if (e.target.classList.contains('dlg')) type(e.target); } }), { rootMargin: '0px 0px -15% 0px' });
  root.querySelectorAll('.obs, .rv, .dlg').forEach(el => io.observe(el));

  // typewriter on dialogue titles (full text stays in aria-label)
  function type(box) {
    const s = box.querySelector('.typ'); if (!s || s.dataset.done || rm) return; s.dataset.done = 1;
    const t = s.dataset.t; let k = 0; s.textContent = '';
    const step = () => { s.textContent = t.slice(0, ++k); if (k < t.length) setTimeout(step, 28); };
    step();
  }

  // quest log: scroll position picks the quest
  const qs = root.querySelector('.qs'), qa = [...root.querySelectorAll('.q')], btns = [...root.querySelectorAll('.menu button')], prog = root.querySelector('.prog');
  let cur = 0;
  const desk = () => innerWidth > 860;
  const set = i => {
    if (i === cur) return; cur = i;
    qa.forEach((q, k) => q.classList.toggle('on', k === i));
    btns.forEach((b, k) => b.setAttribute('aria-current', k === i));
  };
  const span = () => qs.offsetHeight - innerHeight;
  const top = () => qs.getBoundingClientRect().top + scrollY;
  btns.forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.q; scrollTo({ top: top() + (i + .5) / n * span(), behavior: rm ? 'auto' : 'smooth' });
  }));
  const onKey = e => {
    if (!desk()) return;
    const r = qs.getBoundingClientRect(); if (r.top > 0 || r.bottom < innerHeight) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); btns[Math.max(0, Math.min(n - 1, cur + (e.key === 'ArrowDown' ? 1 : -1)))].click(); }
  };
  addEventListener('keydown', onKey);

  root.querySelectorAll('[data-jump]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); root.querySelector('#' + a.dataset.jump).scrollIntoView({ behavior: rm ? 'auto' : 'smooth' }); }));

  let raf = 0;
  const tick = () => {
    raf = 0;
    root.style.setProperty('--y', scrollY);
    if (!desk()) return;
    const p = Math.max(0, Math.min(.9999, (scrollY - top()) / span()));
    prog.style.setProperty('--qp', ((Math.floor(p * n) + 1) / n).toFixed(3));
    set(Math.floor(p * n));
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); tick();

  return () => { io.disconnect(); removeEventListener('scroll', on); removeEventListener('resize', on); removeEventListener('keydown', onKey); cancelAnimationFrame(raf); };
}
