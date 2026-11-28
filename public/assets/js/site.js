/* alirazin.me — client behaviour: theme, motion, menus, demos, filters, contact form */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const EMAIL = 'md.ali.razin@gmail.com';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* toast */
  const toast = (m) => { const t = $('#toast'); if (!t) return; t.textContent = m; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('show'), 1700); };

  /* theme (initial value is set inline in <head> to avoid a flash) */
  const ICON = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'
  };
  const root = document.documentElement;
  const current = () => root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const paintToggle = () => { const b = $('#theme'); if (!b) return; const dark = current() === 'dark'; b.innerHTML = dark ? ICON.sun : ICON.moon; b.title = dark ? 'Switch to light mode' : 'Switch to dark mode'; b.setAttribute('aria-label', b.title); };
  paintToggle();
  $('#theme')?.addEventListener('click', () => {
    const b = $('#theme'); const next = current() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('ar-theme', next); } catch (_) {}
    root.classList.add('theming'); b.classList.add('spin');
    setTimeout(() => { root.setAttribute('data-theme', next); paintToggle(); b.classList.remove('spin'); }, 180);
    setTimeout(() => root.classList.remove('theming'), 520);
  });

  /* header + mobile menu */
  const hdr = $('#top');
  addEventListener('scroll', () => hdr && hdr.classList.toggle('scrolled', scrollY > 8), { passive: true });
  const sheet = $('#sheet');
  $('#menuBtn')?.addEventListener('click', () => { sheet.classList.add('open'); sheet.setAttribute('aria-hidden', 'false'); });
  $('#closeSheet')?.addEventListener('click', () => { sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true'); });

  /* scroll reveal */
  const RV = '.sec-head,.card,.hl,.rows>a,.ink-card,.shot,.figs>div,.chapter blockquote,.prose p,.lesson,.cs section,.split-c>div>h2,.split-c .lead,.d-lg:not(h1),.flag,.ki';
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    const seen = new Map();
    $$(RV, $('#app')).forEach((el) => {
      if (el.closest('.hero')) return;
      const p = el.parentElement; const i = seen.get(p) || 0; seen.set(p, i + 1);
      el.style.setProperty('--d', Math.min(i, 5) * 70 + 'ms'); el.classList.add('rv'); io.observe(el);
    });
  }

  /* highlights dots (phone swipe row) */
  const hg = $('.hl-grid');
  if (hg) { const dots = $$('.hl-dots i'); hg.addEventListener('scroll', () => { const w = hg.firstElementChild.getBoundingClientRect().width + 12; const k = Math.round(hg.scrollLeft / w); dots.forEach((d, j) => d.classList.toggle('on', j === k)); }, { passive: true }); }

  /* journey + case-study jump links */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('button,a'); if (!t) return;
    if (t.hasAttribute('data-copy')) { e.preventDefault(); navigator.clipboard?.writeText(EMAIL).then(() => toast('Email copied'), () => toast(EMAIL)); return; }
    if (t.dataset.jump) { $('#ch-' + t.dataset.jump)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return; }
    if (t.dataset.cs !== undefined) { e.preventDefault(); $('#cs-' + t.dataset.cs)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); return; }
    const seg = t.closest('.seg');
    if (seg && t.tagName === 'BUTTON') {
      $$('button', seg).forEach((b) => b.classList.toggle('on', b === t));
      if (seg.id === 'catSeg') {
        const c = t.dataset.c; let shown = 0;
        $$('.notelist .card[data-c]').forEach((card) => { const ok = c === 'All' || card.dataset.c === c; card.hidden = !ok; if (ok) shown++; });
        const empty = $('#noteEmpty'); if (empty) empty.hidden = shown > 0;
      } else if (seg.id === 'mediaSeg') {
        const v = t.dataset.t; $$('#mediaList [data-mt]').forEach((c) => { c.style.display = (v === 'All' || c.dataset.mt === v) ? '' : 'none'; });
      } else if (seg.dataset.k) { fd[seg.dataset.k] = t.textContent; fdRender(); }
    }
  });

  /* Foodius concept demo */
  const fd = { with: 'Friends', budget: 'Under ৳300', crave: 'Street food', vibe: 'Quick bite' };
  const kinds = { 'Street food': ['Fuchka & chotpoti stall', 'Late-night tehari corner', 'Kebab and paratha stand'], 'Biryani & kacchi': ['Old-school kacchi house', 'Morog polao spot', 'Tehari kitchen'], 'Fast food': ['Smash burger counter', 'Fried chicken joint', 'Korean corndog cart'], 'Café & dessert': ['Small specialty café', 'Bakery with seating', 'Dessert and shake bar'], 'Fine dining': ['Chef’s tasting room', 'Rooftop grill', 'Modern Bengali kitchen'] };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function fdRender() {
    const out = $('#fdOut'); if (!out) return; const a = $('#fdArea').value;
    out.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><h3>3 picks in ${esc(a)}</h3><span class="pill info">Sample</span></div>` +
      kinds[fd.crave].map((k, i) => `<div class="tile" style="display:flex;justify-content:space-between;gap:12px;align-items:center"><div><div style="font-weight:600">${esc(k)}</div><div class="small muted">${esc(fd.budget)} · good for ${esc(fd.with.toLowerCase())} · ${esc(fd.vibe.toLowerCase())}</div></div><div style="text-align:right"><div class="fig" style="font-size:24px">${(4.6 - i * 0.2).toFixed(1)}</div><div class="small muted">review signal</div></div></div>`).join('') +
      `<p class="small muted">Ranked from public reviews, never paid placement.</p>`;
  }
  $('#fdArea')?.addEventListener('change', fdRender); fdRender();

  /* Ki Business Korbo score demo */
  function kb() { const r = $('#kbRange'); if (!r) return; const v = +r.value; $('#kbScore').textContent = v; $('#kbBar').style.width = v + '%'; $('#kbBand').textContent = v >= 80 ? '80+ · Strong potential' : v >= 60 ? '60–79 · Worth exploring with refinement' : 'Below 60 · Reconsider or improve the idea'; }
  $('#kbRange')?.addEventListener('input', kb); kb();

  /* ATENSION reflection demo */
  function atDraw() {
    const r = $('#atAng'); if (!r) return; const a = +r.value, t = a * Math.PI / 180, L = 165, cx = 200, cy = 205;
    const x1 = cx - L * Math.sin(t), y1 = cy - L * Math.cos(t), x2 = cx + L * Math.sin(t), y2 = y1;
    const ar = (dir) => { const R = 38, s0 = -Math.PI / 2, e = s0 + dir * t; return `M${cx} ${cy - R} A${R} ${R} 0 0 ${dir > 0 ? 1 : 0} ${cx + R * Math.cos(e)} ${cy + R * Math.sin(e)}`; };
    $('#atSvg').innerHTML = `<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-opacity=".25"/></pattern></defs>
 <rect x="40" y="${cy}" width="320" height="12" fill="url(#hatch)" style="color:var(--ink)"/><line x1="40" y1="${cy}" x2="360" y2="${cy}" stroke="var(--ink)" stroke-width="2"/>
 <line x1="${cx}" y1="${cy}" x2="${cx}" y2="22" stroke="var(--muted)" stroke-dasharray="4 5"/><text x="${cx + 6}" y="30" font-size="11" fill="var(--muted)">normal</text>
 <path d="${ar(-1)}" fill="none" stroke="var(--at)" stroke-width="1.5"/><path d="${ar(1)}" fill="none" stroke="#e8a33a" stroke-width="1.5"/>
 <line x1="${x1}" y1="${y1}" x2="${cx}" y2="${cy}" stroke="var(--at)" stroke-width="3" stroke-linecap="round"/>
 <line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#e8a33a" stroke-width="3" stroke-linecap="round"/>
 <circle cx="${x1}" cy="${y1}" r="6" fill="var(--at)"/><text x="${Math.max(8, x1 - 4)}" y="${Math.max(14, y1 - 12)}" font-size="12" fill="var(--ink-2)">torch</text>
 <text x="${cx - 34}" y="${cy - 46}" font-size="12" font-weight="600" fill="var(--at)">i</text><text x="${cx + 28}" y="${cy - 46}" font-size="12" font-weight="600" fill="#c98a24">r</text>
 <text x="44" y="${cy + 30}" font-size="11" fill="var(--muted)">mirror</text>`;
    $('#atOut').textContent = `∠i = ∠r = ${a}°`;
  }
  $('#atAng')?.addEventListener('input', atDraw); atDraw();

  /* contact form → FormSubmit (AJAX, falls back to normal POST) */
  const form = $('#cform');
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = $('#cmsg'); const btn = form.querySelector('button[type=submit]');
    if (form._honey?.value) return;
    btn.disabled = true; msg.textContent = 'Sending…';
    try {
      const res = await fetch('https://formsubmit.co/ajax/' + EMAIL, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false') throw new Error(data.message || 'Failed');
      form.reset(); msg.textContent = 'Thanks, your message is on its way. I’ll reply soon.';
    } catch (_) {
      msg.innerHTML = 'That didn’t go through. Please email me at <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.';
    } finally { btn.disabled = false; }
  });

  /* deep link to a journey chapter (/journey#ch-…) after reveal setup */
  if (location.hash && location.hash.startsWith('#ch-')) { const el = $(location.hash); if (el) setTimeout(() => el.scrollIntoView(), 60); }
})();
