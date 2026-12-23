// Client pages: header video, filterable gallery of the edits (from assets/portfolio.js), reveal animations.
(function () {
  const PF = window.PF;
  const main = document.querySelector('main[data-client]');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ytLoop = (id, start) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&rel=0&modestbranding=1&playsinline=1${start ? '&start=' + start : ''}`;
  const frameTag = (src, title) => `<iframe src="${src}" title="${esc(title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;

  if (main && window.PORTFOLIO) {
    const key = main.dataset.client, C = window.CLIENTS;
    // a client page shows its own work plus work for brands it brought in (e.g. Banks Capital -> Longevity Protokoll)
    const mine = window.PORTFOLIO.filter(v => v.client === key || (C[v.client] && C[v.client].parent === key));

    // ---- header: a looping local clip, a YouTube video or a Google Drive video ----
    const hero = document.getElementById('heroReel');
    if (hero) {
      const d = main.dataset, fmt = d.heroFmt || 'h';
      hero.className = 'c-reel ' + fmt;
      hero.innerHTML = `<div class="c-reel-top"><span>${esc(C[key].name.toUpperCase())} / SELECTED WORK</span><span>● ${d.heroGd ? 'PRESS PLAY' : d.heroYt ? 'PLAYING · MUTED' : 'PLAYING'}</span></div>
        <div class="c-reel-screen"></div>
        <div class="c-reel-bottom"><span>${mine.length} EDITS ON THIS PAGE</span><a href="#edits">SEE THE WORK ↓</a></div>`;
      const screen = hero.querySelector('.c-reel-screen');
      if (d.heroYt) screen.innerHTML = frameTag(ytLoop(d.heroYt, d.heroStart), d.heroTitle || C[key].name);
      else if (d.heroGd) screen.innerHTML = frameTag(`https://drive.google.com/file/d/${d.heroGd}/preview`, d.heroTitle || C[key].name);
      else {
        screen.innerHTML = '<video muted autoplay loop playsinline preload="auto"></video>';
        const vid = screen.querySelector('video');
        const load = (src, poster, f) => { hero.className = 'c-reel ' + f; vid.poster = poster || ''; vid.src = src; vid.play().catch(() => {}); };
        vid.addEventListener('error', () => {
          const fb = mine.find(x => x.id === d.heroFallback);
          if (fb && !vid.dataset.fell) { vid.dataset.fell = 1; load(PF.file(fb) || PF.preview(fb), PF.poster(fb), fb.fmt); }
        }, true);
        load(d.heroSrc, d.heroPoster, fmt);
      }
    }

    // ---- edits: the same staggered gallery and filter buttons as the home page (assets/gallery.js) ----
    const $ = id => document.getElementById(id), tabs = $('catTabs'), brands = new Set(mine.map(v => v.brand));
    const count = id => id === 'all' ? mine.length : mine.filter(v => v.cats.includes(id)).length;
    const cats = window.CATEGORIES.filter(c => count(c.id));
    const talk = '<a class="g-cta" href="#contact"><b>Yours could be next.</b><span>LET\'S TALK ↓</span></a>';
    const g = PF.gallery({
      gallery: $('gallery'), more: $('showMore'), count: $('showCount'), top: $('edits'),
      meta: v => `<span class="g-desc">${esc(v.desc)}</span>`, metaText: v => v.desc,
      tiles: cat => {
        const c = cats.find(x => x.id === cat);
        const all = `<a class="g-cta dark" href="cc-home#${c ? c.id : 'portfolio'}"><b>${c ? `More ${esc(c.short)} work.` : 'More work from every client.'}</b><span>SEE ALL ↗</span></a>`;
        return [talk, all];
      }
    });
    const show = cat => {
      tabs.querySelectorAll('.cat-tab').forEach(b => { const on = b.dataset.cat === cat; b.classList.toggle('active', on); b.setAttribute('aria-selected', on); });
      const items = mine.filter(v => cat === 'all' || v.cats.includes(cat)).sort(PF.best);
      const mixed = PF.interleave(items, brands.size > 2 ? v => v.brand : v => v.fmt);      // mixes brands (agencies) or formats
      const first = ((C[key].first || {})[cat] || []).map(id => mixed.find(v => v.id === id)).filter(Boolean);      // hand-picked, see CLIENTS
      g.show(cat, first.concat(mixed.filter(v => !first.includes(v))));
    };
    if (cats.length > 1) tabs.innerHTML = PF.tabsHtml(cats, count); else tabs.remove();
    tabs.addEventListener('click', e => { const b = e.target.closest('.cat-tab'); if (b) show(b.dataset.cat); });
    show('all');
  }

  // channel playlist embeds (The Shofs, Mimi's Play Lab) load in place when clicked
  document.addEventListener('click', e => {
    const b = e.target.closest('.yt-embed'); if (!b) return;
    const wrap = document.createElement('div'); wrap.className = 'yt-frame';
    wrap.innerHTML = frameTag(`https://www.youtube-nocookie.com/embed/videoseries?list=${b.dataset.list}&autoplay=1`, b.dataset.title || 'Video player');
    b.replaceWith(wrap);
  });
  document.getElementById('year').textContent = new Date().getFullYear();
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } }), { threshold: .08 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
})();
