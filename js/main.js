/* ==========================================================
   Portfolio Template — main.js
   Developed by Syed Muhammad Tayyab
   ========================================================== */
{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- data (edit these to update the site) ---------- */
  const building = [
    ['Faith School', 'education'],
    ['ShopVerse', 'e-commerce'],
    ['Ultimate Digital Universe', 'software directory'],
    ['Earth Wonders Atlas', 'travel & nature'],
    ['Final Year Project', 'research'],
    ['Abasyn Entry Quiz', 'education'],
  ];

  // [title, category, year, gradient colours, glyph, link]
  const GH = 'https://github.com/Syed-Muhammad-Tayyab';
  const work = [
    ['Cyber Hub', 'Security app UI', 2026, ['#14b8a6', '#03110f'], 'Ch', GH],
    ['Red Rock Murree', 'Hotel · live', 2026, ['#c2410c', '#1c1917'], 'Rr', 'https://redrockmurree.com'],
    ['The Faith School', 'Education · live', 2026, ['#1d4ed8', '#c9a227'], 'Fs', 'https://thefaithschool.com'],
    ['Threat Insight Hub', 'Threat intel', 2026, ['#0f766e', '#020617'], 'Ti', GH],
    ['KALLE Store', 'MERN e-commerce', 2026, ['#e7e5e4', '#78716c'], 'Ka', GH],
    ['Allied School Portal', 'School PWA', 2026, ['#2563eb', '#0b1020'], 'As', GH],
    ['CipherBreak', 'Password auditing', 2026, ['#16a34a', '#050505'], 'Cb', GH],
    ['PML (KQK)', 'Party website', 2026, ['#166534', '#f5f5f4'], 'Pk', GH],
  ];

  // [date, title, organisation, colours]
  const articles = [
    ['aug 2026', 'Cybersecurity Intern — Red Team, R&D Lab', 'NASTP', ['#ff4a1c', '#111']],
    ['aug 2026', 'Web Development Intern — MERN Stack', 'Adivantech (Pvt) Ltd', ['#3b82f6', '#111']],
    ['sep 2026', 'Cyber Security Consulting Job Simulation', 'PwC · Forage', ['#eab308', '#111']],
    ['2026', 'Foundations of Cybersecurity', 'Google · Coursera', ['#10b981', '#111']],
    ['2026', 'Getting Started with Cybersecurity', 'IBM SkillsBuild', ['#6366f1', '#111']],
    ['2026', 'InnoQuest Cyber Security Specialization', 'Innovista', ['#a855f7', '#111']],
    ['sep 2026', 'Basics of Python · Data Visualization', 'Cambridge (CIQ)', ['#f97316', '#111']],
    ['sep 2026', 'Intro to Cybersecurity Awareness · AI for Business', 'HP LIFE', ['#0ea5e9', '#111']],
  ];

  // [title, tags, month, colours]
  const archive = [
    ['Threat Insight Hub', ['tanstack', 'supabase'], 'December 2026', ['#0f766e', '#020617']],
    ['KALLE-MERN-Store', ['mern', 'store'], 'December 2026', ['#a8a29e', '#1c1917']],
    ['Pietra-Estates-MERN', ['mern', 'real estate'], 'December 2026', ['#d6d3d1', '#292524']],
    ['SPCC-Grading-Portal', ['laravel', 'school'], 'December 2026', ['#2563eb', '#0b1020']],
    ['MS Project Command', ['node', '3d'], 'December 2026', ['#7c3aed', '#0a0a0a']],
    ['ESMS', ['react', 'mysql'], 'November 2026', ['#0ea5e9', '#06121c']],
    ['Healing Space', ['mern', 'wellness'], 'November 2026', ['#f472b6', '#1f0a14']],
    ['ShopFlow DataOps', ['etl', 'power bi'], 'November 2026', ['#22c55e', '#06140a']],
  ];

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const art = ([a, b], i = 0) =>
    `background:radial-gradient(circle at ${30 + (i * 17) % 50}% ${25 + (i * 23) % 50}%, ${a} 0%, transparent 60%),
     linear-gradient(${135 + i * 25}deg, ${a}, ${b})`;

  /* ---------- render ---------- */
  $('#buildingList').innerHTML = building
    .map(([n, ind]) => `<li><span>${esc(n)}</span><span>${esc(ind)}</span><span>2026</span></li>`).join('');

  $('#workGrid').innerHTML = work.map(([t, c, y, col, g, url], i) => `
    <a class="card reveal" href="${url}" target="_blank" rel="noopener" data-hover>
      <div class="thumb"><div class="art" style="${art(col, i)}"></div><span class="glyph">${esc(g)}</span><span class="view">view</span></div>
      <div class="card-meta"><b>${esc(t)}</b><span>${esc(c)}, ${y}</span></div>
    </a>`).join('');

  $('#articles').innerHTML = articles.map(([d, t, s, col], i) => `
    <li class="reveal"><a href="#contact" data-i="${i}" data-hover>
      <span class="a-date">${d}</span><span class="a-title">${esc(t)}</span>
      <span class="a-src">${esc(s)}</span><span class="a-read">✓</span>
    </a></li>`).join('');

  $('#rail').innerHTML = archive.map(([t, tags, m, col], i) => `
    <a class="rail-item" href="https://github.com/Syed-Muhammad-Tayyab" target="_blank" rel="noopener" data-hover>
      <div class="thumb"><div class="art" style="${art(col, i + 3)}"></div><span class="view">open</span></div>
      <div class="card-meta"><b>${esc(t)}</b><span>${esc(m)}</span></div>
      <div class="tags">${tags.map(x => `<span>${esc(x)}</span>`).join('')}</div>
    </a>`).join('');

  $('#year').textContent = new Date().getFullYear();
  $('#ongoing').dataset.count = building.length;

  /* ---------- split hero letters ---------- */
  $$('.split').forEach((el, li) => {
    const nodes = [...el.childNodes];
    el.innerHTML = '';
    let k = 0;
    const letter = ch => {
      const s = document.createElement('span');
      s.className = 'ch'; s.textContent = ch;
      s.style.transitionDelay = `${li * 0.12 + k++ * 0.03}s`;
      return s;
    };
    nodes.forEach(n => {
      if (n.nodeType === 1) {               // e.g. the accent <i>.</i>
        const wrap = document.createElement(n.tagName);
        [...n.textContent].forEach(ch => wrap.appendChild(letter(ch)));
        (el.lastElementChild || el).appendChild(wrap);
        return;
      }
      n.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { el.appendChild(document.createTextNode(' ')); return; }
        const w = document.createElement('span');
        w.className = 'w';
        [...part].forEach(ch => w.appendChild(letter(ch)));
        el.appendChild(w);
      });
    });
  });

  /* ---------- loader ---------- */
  const loader = $('#loader'), num = $('#loaderNum');
  document.body.classList.add('loading');
  const finish = () => {
    loader.classList.add('done');
    document.body.classList.remove('loading');
    document.body.classList.add('ready');
  };
  if (reduce) { finish(); } else {
    let n = 0;
    const tick = () => {
      n = Math.min(100, n + Math.ceil(Math.random() * 9));
      num.textContent = n;
      n < 100 ? setTimeout(tick, 40) : setTimeout(finish, 250);
    };
    tick();
  }

  /* ---------- live clock (Pakistan time) ---------- */
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const clocks = $$('[data-clock]');
  const setClock = () => { const t = fmt.format(new Date()); clocks.forEach(c => c.textContent = t); };
  setClock(); setInterval(setClock, 1000);

  /* ---------- menu ---------- */
  const menu = $('#menu'), menuBtn = $('#menuBtn');
  const toggleMenu = open => {
    open = open ?? !menu.classList.contains('open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.textContent = open ? 'close' : 'menu';
    if (open) { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('open')); }
    else { menu.classList.remove('open'); setTimeout(() => { if (!menu.classList.contains('open')) menu.hidden = true; }, 700); }
  };
  menuBtn.addEventListener('click', () => toggleMenu());
  $$('#menu a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

  /* ---------- reveal on scroll + counter ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      const c = e.target.querySelector('[data-count]');
      if (c) countUp(c);
      io.unobserve(e.target);
    });
  }, { threshold: .15 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 0.08}s`; io.observe(el); });

  function countUp(el) {
    const to = +el.dataset.count; let v = 0;
    const step = () => { v++; el.textContent = String(v).padStart(2, '0'); if (v < to) setTimeout(step, 120); };
    reduce ? (el.textContent = String(to).padStart(2, '0')) : step();
  }

  /* ---------- custom cursor ---------- */
  const cur = $('#cursor');
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; cur.classList.add('on'); });
  document.addEventListener('pointerleave', () => cur.classList.remove('on'));
  document.addEventListener('pointerover', e => cur.classList.toggle('big', !!e.target.closest('a,button,[data-hover]')));
  const loop = () => {
    cx += (mx - cx) * .2; cy += (my - cy) * .2;
    cur.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  };
  loop();

  /* ---------- journal hover preview ---------- */
  const prev = $('#hoverPreview');
  $$('#articles a').forEach(a => {
    a.addEventListener('pointerenter', () => {
      const col = articles[+a.dataset.i][3];
      prev.style.background = art(col, +a.dataset.i);
      prev.classList.add('show');
    });
    a.addEventListener('pointerleave', () => prev.classList.remove('show'));
    a.addEventListener('pointermove', e => { prev.style.left = e.clientX + 'px'; prev.style.top = e.clientY + 'px'; });
  });

  /* ---------- archive rail ---------- */
  const rail = $('#rail');
  const slide = dir => rail.scrollBy({ left: dir * (rail.firstElementChild.offsetWidth + 18), behavior: 'smooth' });
  $('#prevBtn').addEventListener('click', () => slide(-1));
  $('#nextBtn').addEventListener('click', () => slide(1));
  rail.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); slide(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); slide(-1); }
  });

  /* ---------- effects mode (Esc) ---------- */
  const toast = document.createElement('div');
  toast.className = 'toast'; document.body.appendChild(toast);
  let tt;
  const toggleFx = () => {
    const on = document.body.classList.toggle('fx');
    toast.textContent = on ? 'effects on — press esc to turn off' : 'effects off';
    toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 1800);
  };
  addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (menu.classList.contains('open')) { toggleMenu(false); return; }
    toggleFx();
  });
  $('#fxBtn').addEventListener('click', toggleFx);

  /* ---------- generative dot field ---------- */
  const cv = $('#dots'), ctx = cv.getContext('2d');
  let W, H, dpr, pts = [], pointer = { x: -999, y: -999 };
  const build = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pts = []; const gap = Math.max(14, W / 48);
    for (let y = gap / 2; y < H; y += gap) for (let x = gap / 2; x < W; x += gap) pts.push({ x, y, ox: x, oy: y });
  };
  const ro = new ResizeObserver(build); ro.observe(cv);
  cv.addEventListener('pointermove', e => { const r = cv.getBoundingClientRect(); pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; });
  cv.addEventListener('pointerleave', () => { pointer.x = pointer.y = -999; });
  let t = 0;
  const draw = () => {
    t += .012;
    ctx.clearRect(0, 0, W, H);
    const fx = document.body.classList.contains('fx');
    for (const p of pts) {
      const wave = Math.sin(p.ox * .02 + t) * Math.cos(p.oy * .025 - t * .8);
      const dx = p.ox - pointer.x, dy = p.oy - pointer.y, d = Math.hypot(dx, dy);
      const push = d < 120 ? (120 - d) / 120 : 0;
      const tx = p.ox + (d ? dx / d : 0) * push * 26, ty = p.oy + (d ? dy / d : 0) * push * 26 + wave * 4;
      p.x += (tx - p.x) * .15; p.y += (ty - p.y) * .15;
      const r = 1.1 + (wave + 1) * 1.3 + push * 3;
      ctx.fillStyle = push > .05 ? '#ff4a1c' : fx ? `hsl(${(p.ox + t * 80) % 360} 80% 60%)` : `rgba(237,237,234,${.25 + (wave + 1) * .3})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  build(); draw();
}
