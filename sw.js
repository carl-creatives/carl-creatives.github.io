/* Opening a video or picture of this site in its own tab shows it on a small page with the Carl Creatives tab icon
   (a bare file has no icon). Everything else goes to the network untouched. Videos on the video server get the same
   page from the Worker in _build/r2-worker. */
const MEDIA = /\.(mp4|webm|jpe?g|png|webp|gif|svg)$/i, VIDEO = /\.(mp4|webm)$/i;
addEventListener('install', () => skipWaiting());
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => {
  const r = e.request, url = new URL(r.url);
  if (r.mode !== 'navigate' || r.destination !== 'document' || r.method !== 'GET' || url.origin !== location.origin || !MEDIA.test(url.pathname)) return;
  e.respondWith(new Response(page(url.pathname + url.search, VIDEO.test(url.pathname)), { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } }));
});
function page(src, video) {
  src = src.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Carl Creatives — ${video ? 'Video' : 'Image'}</title>
<link rel="icon" href="/assets/brand/favicon.svg?v=3" type="image/svg+xml"><link rel="icon" href="/assets/brand/favicon-48.png?v=3" sizes="48x48" type="image/png">
<style>html,body{margin:0;height:100%;background:#0e0e0e}body{display:grid;place-items:center}video,img{display:block;max-width:100vw;max-height:100vh;max-height:100dvh;object-fit:contain}img{cursor:zoom-in}img.full{max-width:none;max-height:none;cursor:zoom-out}</style></head>
<body>${video ? `<video src="${src}" controls autoplay playsinline></video>` : `<img src="${src}" alt="" onclick="this.classList.toggle('full')">`}
<script>(function(){var i=document.querySelector('link[rel=icon]'),d=matchMedia('(prefers-color-scheme: dark)'),b=i.getAttribute('href'),s=function(){i.setAttribute('href',b+(d.matches?'&dark':'&light'))};s();d.addEventListener&&d.addEventListener('change',s)})()</script></body></html>`;
}
