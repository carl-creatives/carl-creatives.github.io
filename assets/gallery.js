/* The staggered video gallery, shared by the home page and every client page (styles: assets/gallery.css).

   const g = PF.gallery({
     gallery, more, count,         elements: the gallery box, the "show more" button, the "Showing x of y" text
     top,                          element to scroll back to on "show less"
     grid: cat => true / false,    true = tidy rows for this view, otherwise the staggered mosaic
     meta: v => html,              the last line of a card (client link, description ...)
     metaText: v => text,          the same line as plain text, used to estimate the card's height
     tiles: cat => [html, html]    filler tiles; [0] sits next to a single leftover card, both fill a short column
   });
   g.show(cat, videos);                                                                                          */
PF.gallery = function (o) {
  const GAP = 18, wideScreen = () => window.innerWidth > 820;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const { gallery, more, count } = o;
  let list = [], cat = 'all', pages = [], shown = 1, rows = 2, wasWide = wideScreen();

  const card = (v, i) => `<article class="g-card ${v.fmt}${v.star ? ' star' : ''}" data-i="${i}" style="animation-delay:${Math.min(i, 12) * 35}ms">
      <div class="g-media" data-brand="${esc(v.brand)}" tabindex="0" role="button" aria-label="Play ${esc(v.title)}"><img src="${PF.poster(v)}" alt="" loading="lazy" onerror="this.parentNode.classList.add('noimg');this.remove()"><span class="g-play">▶</span>${v.dur ? `<span class="g-dur">${v.dur}</span>` : ''}<span class="g-year">${v.year}</span></div>
      <span class="g-meta"><span class="g-chip">${esc(v.kind)} · ${esc(v.brand)}</span><strong>${esc(v.title)}</strong>${v.stat ? `<em class="g-stat">${esc(v.stat)}</em>` : ''}${o.meta(v)}</span></article>`;

  /* ---- gapless mosaic ----
     Cards are grouped into blocks that are the same height on both sides: one 16:9 card, a pair of 9:16s, a pair of 1:1s,
     or 9:16 + 1:1 next to 1:1 + 9:16. Blocks are dealt into two lanes so both end level; CSS stretches the last few pixels. */
  function blocks(items) {
    const out = [], V = [], S = [];
    const add = (type, ...it) => out.push({ type, it });
    items.forEach(e => {
      if (e.v.fmt === 'h') return add('h', e);
      (e.v.fmt === 'v' ? V : S).push(e);
      if (V.length >= 2 && S.length >= 2) add('mix', V.shift(), S.shift(), S.shift(), V.shift());
      else if (V.length >= 2) add('pair', V.shift(), V.shift());
      else if (S.length >= 2 && (!V.length || S.length > 2)) add('pair', S.shift(), S.shift());
    });
    if (S.length >= 2) add('pair', S.shift(), S.shift());
    if (V.length && S.length) add('odd', V.shift(), S.shift());      // 9:16 next to 1:1 + a tile
    return { out, left: V.concat(S) };
  }
  function measure(b, lane) {            // estimated height, used only to balance the lanes
    const one = (lane - GAP) / 2, lines = (e, w) => Math.ceil(e.v.title.length * 7.6 / (w - 26)) * 18;
    const extra = (e, w) => o.metaText ? Math.ceil(o.metaText(e.v).length * 6.1 / (w - 26)) * 18 - 18 : 0;
    const H = (e, w) => (w - 20) * (e.v.fmt === 'h' ? 9 / 16 : e.v.fmt === 'v' ? 16 / 9 : 1) + 66 + lines(e, w) + extra(e, w);
    if (b.type === 'h') return H(b.it[0], lane);
    if (b.type === 'pair') return Math.max(...b.it.map(e => H(e, one)));
    if (b.type === 'lone' || b.type === 'odd') return H(b.it[0], one);
    return Math.max(H(b.it[0], one) + H(b.it[1], one), H(b.it[2], one) + H(b.it[3], one)) + GAP;
  }
  function balance(bs, lane) {           // best left/right split: level bottoms first, original order second
    const h = bs.map(b => measure(b, lane) + GAP), n = bs.length; let best = null;
    for (let m = 0; m < 1 << (n - 1); m++) {
      const y = [0, 0], top = []; let slip = 0;
      for (let i = 0; i < n; i++) { const s = m >> i & 1; top[i] = y[s]; y[s] += h[i]; if (i && top[i] < top[i - 1]) slip += top[i - 1] - top[i]; }
      const diff = Math.abs(y[0] - y[1]), score = diff + slip * .06;
      if (!best || score < best.score) best = { score, diff, m };
    }
    return best;
  }
  function paginate(items) {
    const two = wideScreen(), lane = two ? (gallery.clientWidth - GAP) / 2 : gallery.clientWidth, res = [];
    const { out, left } = blocks(items);
    left.forEach(e => out.push({ type: 'lone', it: [e] }));
    const size = bs => bs.reduce((s, b) => s + b.it.length, 0);
    while (out.length) {
      let pick = null;
      if (!two) { let k = 1; while (k < out.length && size(out.slice(0, k)) < 8) k++; if (size(out.slice(k)) < 4) k = out.length; pick = { k }; }
      else if (size(out) <= 18) pick = { k: out.length, ...balance(out, lane) };
      else for (let k = 5; k <= Math.min(11, out.length); k++) {
        const c = size(out.slice(0, k)); if (c < 10 || c > 15 || size(out.slice(k)) < 8) continue;
        const b = balance(out.slice(0, k), lane); if (!pick || b.score < pick.score) pick = { k, ...b };
      }
      pick = pick || { k: out.length, ...balance(out, lane) };
      const bs = out.splice(0, pick.k);
      if (!two) { res.push([bs]); continue; }
      const first = pick.m & 1;          // the first video always sits top left
      const lanes = [bs.filter((_, i) => (pick.m >> i & 1) === first), bs.filter((_, i) => (pick.m >> i & 1) !== first)];
      // a view with only a few videos can't end level on its own: a tile fills the shorter column
      const h = lanes.map(l => l.reduce((s, b) => s + measure(b, lane) + GAP, 0)), short = h[0] < h[1] ? 0 : 1;
      if (Math.abs(h[0] - h[1]) > 170) lanes[short].push({ type: 'tile', it: [], n: bs.some(b => b.type === 'lone' || b.type === 'odd') ? 1 : 0 });
      res.push(lanes);
    }
    return res;
  }
  const pageHtml = lanes => `<div class="g-page${lanes.length < 2 ? ' one' : ''}">${lanes.map(l => `<div class="g-lane${l.some(b => b.type === 'tile') ? ' filled' : ''}">${l.map(b => {
    if (b.type === 'tile') return o.tiles(cat)[b.n];
    const c = b.it.map(e => card(e.v, e.i));
    if (b.type === 'h') return c[0];
    const sides = b.type === 'mix' ? [c[0] + c[1], c[2] + c[3]] : b.type === 'lone' ? [c[0], o.tiles(cat)[0]] : b.type === 'odd' ? [c[0], c[1] + o.tiles(cat)[0]] : c;
    return `<div class="g-duo">${sides.map(s => `<div class="g-stack">${s}</div>`).join('')}</div>`;
  }).join('')}</div>`).join('')}</div>`;

  const bind = root => root.querySelectorAll('.g-card').forEach(el => PF.attach(el.querySelector('.g-media'), list[+el.dataset.i]));
  function updateMore() {
    const vis = [...gallery.querySelectorAll('.g-card')].filter(c => !c.classList.contains('g-off')).length, done = vis >= list.length;
    more.parentNode.hidden = done && (pages.length ? shown < 2 : rows <= 2);
    more.textContent = done ? 'SHOW LESS ↑' : 'SHOW MORE ↓'; more.dataset.done = done ? '1' : '';
    count.textContent = `Showing ${vis} of ${list.length}`;
  }
  function trimGrids() {                 // tidy rows: whole rows only
    gallery.querySelectorAll('.g-grid').forEach(g => { const n = getComputedStyle(g).gridTemplateColumns.split(' ').length * rows; [...g.children].forEach((c, i) => c.classList.toggle('g-off', i >= n)); });
    updateMore();
  }
  function drawMosaic() {
    wasWide = wideScreen(); pages = paginate(list.map((v, i) => ({ v, i }))); shown = Math.min(1, pages.length);
    gallery.innerHTML = `<div class="g-mosaic">${pages.slice(0, shown).map(pageHtml).join('')}</div>`;
    bind(gallery); updateMore();
  }
  function drawGrid() {
    pages = []; rows = 2;
    const tall = [], wide = [];
    list.forEach((v, i) => (v.fmt === 'h' ? wide : tall).push(card(v, i)));
    gallery.innerHTML =
      (tall.length ? `<div class="g-group"><div class="g-head">VERTICAL &amp; SQUARE — ${tall.length}</div><div class="g-grid g-tall">${tall.join('')}</div></div>` : '') +
      (wide.length ? `<div class="g-group"><div class="g-head">WIDESCREEN — ${wide.length}</div><div class="g-grid g-wide">${wide.join('')}</div></div>` : '');
    bind(gallery); trimGrids();
  }
  more.addEventListener('click', () => {
    if (more.dataset.done) { if (pages.length) drawMosaic(); else { rows = 2; trimGrids(); } o.top.scrollIntoView({ behavior: 'smooth' }); return; }
    if (!pages.length) { rows += 2; return trimGrids(); }
    const box = gallery.querySelector('.g-mosaic'); box.insertAdjacentHTML('beforeend', pageHtml(pages[shown++])); bind(box.lastElementChild); updateMore();
  });
  let rT; addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(() => {
    if (!pages.length) return trimGrids();
    if (wideScreen() !== wasWide) drawMosaic();
  }, 150); });

  return { show(c, videos) { cat = c; list = videos; if (o.grid && o.grid(c)) drawGrid(); else drawMosaic(); } };
};

/* filter buttons: "All work" plus one per category, each with its count */
PF.tabsHtml = (cats, n) => [{ id: 'all', label: 'All work' }].concat(cats).map(c =>
  `<button class="cat-tab" type="button" role="tab" data-cat="${c.id}">${c.label.replace(/&/g, '&amp;')}<b>${n(c.id)}</b></button>`).join('');
/* best work first: starred, then newest */
PF.best = (a, b) => ((b.star ? 1 : 0) - (a.star ? 1 : 0)) || (b.year - a.year);
/* take one item from each group in turn, so no client, brand or format fills the top of the page */
PF.interleave = (items, keyOf, keyOrder) => {
  const groups = new Map();
  (keyOrder || []).forEach(k => groups.set(k, []));
  items.forEach(v => { const k = keyOf(v); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(v); });
  const qs = [...groups.values()].filter(q => q.length), out = [];
  while (qs.some(q => q.length)) qs.forEach(q => { if (q.length) out.push(q.shift()); });
  return out;
};
