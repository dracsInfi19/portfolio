(() => {
  const S = window.SITE || {}, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');
  const page = document.body.dataset.page;
  $$('.nav a').forEach(a => a.classList.toggle('on', a.dataset.page === page));

  // ---- 2D: circuit-trace pulses; pointer brightens them, click spawns one
  (function bg() {
    const c = $('#bg'); if (!c) return;
    const x = c.getContext('2d'), G = 36, D = [[1, 0], [-1, 0], [0, 1], [0, -1]], m = { x: -999, y: -999 };
    let w, h; const P = [];
    const mk = (px, py) => { const d = D[Math.random() * 4 | 0]; return { x: px ?? (Math.random() * w / G | 0) * G, y: py ?? (Math.random() * h / G | 0) * G, dx: d[0], dy: d[1], c: Math.random() < .25 ? '#7c3aed' : '#00d9ff' }; };
    const rs = () => { w = c.width = innerWidth; h = c.height = innerHeight; x.fillStyle = '#020617'; x.fillRect(0, 0, w, h); };
    rs(); addEventListener('resize', rs);
    addEventListener('pointermove', e => { m.x = e.clientX; m.y = e.clientY; });
    addEventListener('pointerdown', e => { for (let i = 0; i < 4; i++) P.push(mk(Math.round(e.clientX / G) * G, Math.round(e.clientY / G) * G)); if (P.length > 90) P.splice(0, 4); });
    for (let i = 0; i < 34; i++) P.push(mk());
    (function f() {
      x.fillStyle = 'rgba(2,6,23,.07)'; x.fillRect(0, 0, w, h);
      for (const q of P) {
        for (let k = 0; k < 2; k++) {
          q.x += q.dx; q.y += q.dy;
          if (q.x % G === 0 && q.y % G === 0 && Math.random() < .3) { const d = D[Math.random() * 4 | 0]; if (d[0] !== -q.dx || d[1] !== -q.dy) { q.dx = d[0]; q.dy = d[1]; } }
        }
        if (q.x < 0 || q.y < 0 || q.x > w || q.y > h) Object.assign(q, mk());
        const n = Math.hypot(q.x - m.x, q.y - m.y) < 140;
        x.fillStyle = n ? '#fff' : q.c; x.fillRect(q.x - 1, q.y - 1, n ? 3 : 2, n ? 3 : 2);
      }
      if (!RM) requestAnimationFrame(f);
    })();
  })();

  // ---- 3D: interactive silicon package (three.js). Drag to rotate, click to power-surge.
  (function chip() {
    const el = $('#chip'); if (!el || !window.THREE) return;
    const T = THREE; let r;
    try { r = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { el.remove(); return; }
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); el.prepend(r.domElement);
    const sc = new T.Scene(), cam = new T.PerspectiveCamera(45, 1, .1, 100), g = new T.Group();
    cam.position.set(0, 4.4, 6.4); cam.lookAt(0, 0, 0); sc.add(g);
    sc.add(new T.AmbientLight(0x6688aa, .8));
    const pl = new T.PointLight(0x00d9ff, 2, 20); pl.position.set(0, 3, 2); sc.add(pl);
    const dl = new T.DirectionalLight(0xffffff, .6); dl.position.set(-3, 5, 4); sc.add(dl);
    const body = new T.Mesh(new T.BoxGeometry(3, .3, 3), new T.MeshStandardMaterial({ color: 0x0b1b2e, metalness: .7, roughness: .35 })); g.add(body);
    const dm = new T.MeshStandardMaterial({ color: 0x061423, emissive: 0x00d9ff, emissiveIntensity: .25, metalness: .9, roughness: .2 });
    const die = new T.Mesh(new T.BoxGeometry(1.6, .12, 1.6), dm); die.position.y = .2; g.add(die);
    const grid = new T.GridHelper(1.6, 10, 0x00d9ff, 0x0b3048); grid.position.y = .27; g.add(grid);
    const pm = new T.MeshStandardMaterial({ color: 0xc9d6e2, metalness: 1, roughness: .3 }), pg = new T.BoxGeometry(.12, .06, .3);
    for (let i = 0; i < 12; i++) {
      const o = -1.32 + i * .24;
      [[o, 1.65], [o, -1.65]].forEach(([a, b]) => { const p = new T.Mesh(pg, pm); p.position.set(a, 0, b); g.add(p); });
      [[1.65, o], [-1.65, o]].forEach(([a, b]) => { const p = new T.Mesh(pg, pm); p.position.set(a, 0, b); p.rotation.y = Math.PI / 2; g.add(p); });
    }
    const wafer = new T.Mesh(new T.CylinderGeometry(3.6, 3.6, .04, 48), new T.MeshBasicMaterial({ color: 0x7c3aed, wireframe: true, transparent: true, opacity: .25 })); wafer.position.y = -.6; g.add(wafer);
    const n = 160, pos = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) pos[i] = (Math.random() - .5) * 9;
    const pts = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(pos, 3)), new T.PointsMaterial({ color: 0x00d9ff, size: .04 })); sc.add(pts);
    let drag = false, lx = 0, ry = .6, rx = 0, surge = 0, mx = 0, my = 0, vis = true;
    const cv = r.domElement;
    cv.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; surge = 1; });
    addEventListener('pointerup', () => drag = false);
    addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; if (drag) { ry += (e.clientX - lx) * .01; lx = e.clientX; } });
    const rz = () => { const b = el.getBoundingClientRect(); r.setSize(b.width, b.height, false); cam.aspect = b.width / b.height; cam.updateProjectionMatrix(); };
    new ResizeObserver(rz).observe(el); rz();
    new IntersectionObserver(e => vis = e[0].isIntersecting).observe(el);
    let t = 0;
    (function loop() {
      requestAnimationFrame(loop); if (!vis) return;
      t += .02; surge *= .94;
      if (!drag && !RM) ry += .004;
      g.rotation.y = ry; g.rotation.x += ((my * .5 + rx) - g.rotation.x) * .05;
      dm.emissiveIntensity = .25 + .12 * Math.sin(t) + surge * 1.6; pl.intensity = 2 + surge * 6;
      pts.rotation.y = t * .03; wafer.rotation.y = -t * .05;
      r.render(sc, cam);
    })();
  })();

  // ---- Scroll reveal + 3D tilt
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  const bind = root => {
    $$('.rv', root).forEach(e => io.observe(e));
    if (RM) return;
    $$('.tilt', root).forEach(c => {
      c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(), px = (e.clientX - b.left) / b.width - .5, py = (e.clientY - b.top) / b.height - .5; c.style.transform = `perspective(700px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`; });
      c.addEventListener('pointerleave', () => c.style.transform = '');
    });
  };
  bind(document);

  // ---- Config-driven fields
  $$('[data-cfg]').forEach(el => {
    const v = el.dataset.cfg.split('.').reduce((o, k) => o && o[k], S);
    if (!v) { el.classList.add('empty'); return; }
    if (el.tagName === 'A') { el.href = (el.dataset.pre || '') + v; el.textContent = v.replace(/^https?:\/\/(www\.)?/, ''); } else el.textContent = v;
    el.classList.remove('empty');
  });

  // ---- Typed tagline
  const ty = $('#typed');
  if (ty) {
    const L = ['module fullAdder(a, b, cin);', 'RTL -> synthesis -> area/power/delay', 'approximate 4:2 compressors', 'learn > build > measure > optimize'];
    if (RM) ty.textContent = L[0]; else { let i = 0, j = 0, del = false; (function k() { const s = L[i]; ty.textContent = s.slice(0, j); if (!del && j++ === s.length) { del = true; return setTimeout(k, 1400); } if (del && j-- === 0) { del = false; i = (i + 1) % L.length; } setTimeout(k, del ? 25 : 60); })(); }
  }

  // ---- Interactive full adder
  const ad = $('#adder');
  if (ad) {
    const s = { A: 0, B: 0, C: 0 };
    const up = () => { const t = s.A + s.B + s.C; $('#o-sum').classList.toggle('on', !!(t & 1)); $('#o-cout').classList.toggle('on', t > 1); $('#eq').textContent = `${s.A} + ${s.B} + ${s.C} = ${t >> 1}${t & 1}  (Cout=${t >> 1}, Sum=${t & 1})`; };
    $$('.sw', ad).forEach(b => b.addEventListener('click', () => { const k = b.dataset.k; s[k] ^= 1; b.classList.toggle('on', !!s[k]); b.setAttribute('aria-pressed', String(!!s[k])); up(); }));
    up();
  }

  // ---- GitHub repos (live API with static fallback)
  const box = $('#repos');
  if (box) {
    const FB = [['Review-Papers', 'Some reviewed research papers', null], ['RESEARCH-PAPERS', 'Deep learning and research of quantum domains', null], ['SipkeCenter-X-Adarsh', 'An educational website', 'HTML'], ['Python_practice', 'All python practice problems at one place', 'Python'], ['Classical-Projects', 'Just the classical engineering projects.', null]]
      .map(([name, description, language]) => ({ name, description, language, html_url: `https://github.com/${S.handle}/${name}`, updated_at: null }));
    const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
    let all = [];
    const draw = q => {
      box.replaceChildren();
      const f = all.filter(r => (r.name + (r.description || '') + (r.language || '')).toLowerCase().includes(q.toLowerCase()));
      if (!f.length) box.append(el('p', 'muted', 'No repositories match.'));
      f.forEach(r => {
        const c = el('article', 'card rc tilt rv'), h = el('h3'), a = el('a', '', r.name);
        a.href = r.html_url; a.target = '_blank'; a.rel = 'noopener noreferrer'; h.append(a);
        const m = el('div', 'meta'), l = el('span'); l.append(el('i', 'dot'), document.createTextNode(r.language || 'Docs / Notes'));
        m.append(l, el('span', '', r.updated_at ? new Date(r.updated_at).toLocaleDateString(undefined, { year: 'numeric', month: 'short' }) : ''));
        c.append(h, el('p', '', r.description || 'No description yet.'), m); box.append(c);
      });
      bind(box);
    };
    (async () => {
      try { const res = await fetch(`https://api.github.com/users/${S.handle}/repos?per_page=100&sort=updated`); if (!res.ok) throw 0; all = (await res.json()).filter(r => !r.fork); if (!all.length) throw 0; } catch { all = FB; }
      $('#s-n').textContent = all.length; $('#s-l').textContent = new Set(all.map(r => r.language).filter(Boolean)).size;
      draw('');
      $('#q').addEventListener('input', e => draw(e.target.value));
    })();
  }

  // ---- Contact form -> mailto (no backend needed)
  const fm = $('#form');
  if (fm) fm.addEventListener('submit', e => {
    e.preventDefault(); const to = (S.contact || {}).email, note = $('#note');
    if (!to) { note.textContent = 'Contact email not configured yet.'; return; }
    const d = new FormData(fm);
    location.href = `mailto:${to}?subject=${encodeURIComponent('Portfolio message from ' + d.get('name'))}&body=${encodeURIComponent(d.get('message') + '\n\n— ' + d.get('name') + ' (' + d.get('email') + ')')}`;
    note.textContent = 'Opening your mail app…';
  });
})();
