// Client pages: header video, edits grouped by category (from assets/portfolio.js), reveal + one-video-at-a-time.
(function () {
  const PF = window.PF;
  const main = document.querySelector('main[data-client]');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmtName = { v: '9:16', h: '16:9', s: '1:1' };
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

    // ---- edits grouped by each video's main category; tidy rows per format; newest first ----
    const out = document.getElementById('clientEdits'), jump = document.getElementById('jump');
    const groups = window.CATEGORIES.map(c => ({ c, items: mine.filter(v => v.cats[0] === c.id).sort(PF.byNewest) })).filter(g => g.items.length);
    jump.innerHTML = groups.map((g, i) => `<a href="#cat-${g.c.id}"><b>0${i + 1}</b>${esc(g.c.label)}<i>${g.items.length}</i></a>`).join('');
    const media = v => `<div class="pf-box" data-id="${v.id}" data-brand="${esc(v.brand)}" tabindex="0" role="button" aria-label="Play ${esc(v.title)}"><img class="pf-poster" src="${PF.poster(v)}" alt="" loading="lazy" onerror="this.parentNode.classList.add('noimg');this.remove()"><span class="facade-play">▶</span></div>`;
    const cardHtml = v => `
      <article class="edit ${v.fmt}${v.star ? ' feature' : ''} reveal">
        <div class="edit-media">${media(v)}<span class="edit-year">${v.year}</span></div>
        <div class="edit-info"><span class="chip">${esc([v.kind, v.kind.includes(':') ? '' : fmtName[v.fmt], v.dur].filter(Boolean).join(' · '))}</span><h3>${esc(v.title)}</h3><p>${esc(v.desc)}</p>
        ${v.client !== key || v.brand !== C[key].name ? `<span class="edit-brand">${esc(v.brand)}</span>` : ''}
        <div class="skills">${v.skills.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>
      </article>`;
    const rows = items => ['v', 's', 'h'].map(f => {
      const these = items.filter(v => v.fmt === f);
      return these.length ? `<div class="edits edits-${f}">${these.map(cardHtml).join('')}</div>` : '';
    }).join('');
    out.innerHTML = groups.map((g, gi) => `<div class="cat-group" id="cat-${g.c.id}">
        <div class="cat-group-head reveal"><span class="cat-num">0${gi + 1} / ${String(g.items.length).padStart(2, '0')}</span><h3>${esc(g.c.label)}</h3><p>${esc(g.c.blurb)}</p><a href="cc-home#${g.c.id}" class="cat-all">All ${esc(g.c.short)} work ↗</a></div>
        ${rows(g.items)}</div>`).join('');
  }

  // edits play inside their own card: silent preview on hover, full video with sound on click (no popup)
  if (main && window.PORTFOLIO) {
    const byId = {}; window.PORTFOLIO.forEach(v => byId[v.id] = v);
    document.querySelectorAll('.pf-box').forEach(b => PF.attach(b, byId[b.dataset.id]));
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
