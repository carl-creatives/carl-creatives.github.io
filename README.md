# Carl Creatives — portfolio website

Static site, no build step. Open `cc-home.html` in a browser, or publish the folder with GitHub Pages
(`_build` is excluded by `.gitignore`).

```
cc-home.html               home page: showreel, category menu + mosaic gallery, client cards
cc-<client>.html           one page per client (edits grouped by category, newest first, header video)
assets/portfolio.js        THE LIST OF EVERY VIDEO - gallery and client pages are built from it
assets/video/showreel.mp4  the motion-graphics showreel (1:40, 1080p)
assets/video/*.mp4         the few edits that are not on Google Drive (Shofs Reels, Musikschule, ...)
assets/hero/*.mp4          looping header clips for the client pages
assets/img/*.jpg           posters / thumbnails
assets/client.css|js       shared styles + script for client pages
index.html                 forwards the bare address to cc-home
carl-creatives-portfolio/  forwards the old addresses (shared before the rename) to the new ones - keep it
_build/                    scripts that regenerate the reel and the 1080p videos (not published)
```

## Addresses
The repository is named `carl-creatives.github.io`, so pages sit right after the domain: `carl-creatives.github.io/cc-home`,
`/cc-kuya-rap` and so on. The file name is the address (without `.html`). Link between pages as `cc-kuya-rap`, no ending.

## Where the videos play from
Every edit plays **inside its own card** (no popups) and plays muted from the start (the hook/intro) on hover.
- **1080p files (most edits):** stored in the Cloudflare R2 bucket `carl-portfolio` and served by the Worker
  `https://carl-videos.cjbelardo-creatives.workers.dev/<id>.mp4` (code in `_build/r2-worker`). Entries with `cdn: 1` in
  portfolio.js play from there. The bucket's own r2.dev address is blocked by some ISPs, which is why the Worker exists.
- **YouTube (`yt:`):** Kuya Rap, Mimi's Play Lab, Recruit Society, The Shofs' long-form, Ryze's case study.
- **In this repo (`assets/video`):** the showreel and a few clips without a Drive master.

To add a video: encode it with `_build/build-r2-videos.ps1` (add a line), upload with `_build/upload-r2.ps1`
(needs `npx wrangler login` once), then add an entry to portfolio.js with `cdn: 1`.
Google Drive (`gd:`) is only the fallback/poster source now; Drive limits public downloads, so it can't stream reliably.

## Adding a video
1. Upload it to the Editing Portfolio folder on Drive, open it, and copy the id from the link
   (`drive.google.com/file/d/<THIS PART>/view`). For YouTube, copy the `v=` id.
2. Add one entry to `assets/portfolio.js`: `id`, `client`, `cats` (`ads`, `organic`, `youtube`, `podcast`,
   `interview`), `fmt` (`v` 9:16, `h` 16:9, `s` 1:1), `year`, and `gd: '<id>'` or `yt: '<id>'`.
   It then shows up in the home-page gallery and on the client page (newest year first) automatically.

## Gallery order
"All work" and "Ad Creatives" use the staggered mosaic: cards are grouped into equal-height blocks and dealt into two
lanes that end level, so there are no gaps. "Show more" adds one balanced page at a time. Starred (`star: true`) and newest items come first,
and the list takes turns between clients (or brands, for ads) so no single client fills the top.

## Client page headers
Set on each page's `<main>` tag: `data-hero-gd` (Drive id), `data-hero-yt` (YouTube id) or `data-hero-src` (a local loop).
The Shofs use "1M Seeds" from Drive; Ryze uses the "How we scaled clients to $200K/month" YouTube video.

## Showreel
`_build\build-showreel.ps1` renders it; the edit itself (timings, clips, titles) is in `_build\reel\Reel.cs`.
Every move sits on the beat grid of "Funk" (Aurec, 108 BPM). Preview frames: `.\build-showreel.ps1 -Stills "5,20,40"`.
It warns when any title or card would leave the screen before it has finished animating in.
Order: intro, scrolling strip of mixed formats, clients one by one, five chapters, staggered wall, end card.
In-points: start on the person or the setup, then let the animation arrive. Never open a clip on a full-screen graphic.
The edit reads some clips from `_build\web-clips`, so keep that folder. After a new render, raise the `?v=` on the showreel files in `cc-home.html`.

## Before publishing
- Share the Drive folder as "Anyone with the link" (see above).
- Check the licence of the music track (Aurec – Funk).

## Video standard
Every video plays muted on hover and plays in its card on click. Playing and fullscreen videos always show the whole picture
(`object-fit: contain`): that rule lives in one place, in `assets/portfolio.js`, so new pages and videos follow it automatically.

## Gallery
The home page and the client pages share one gallery: `assets/gallery.js` + `assets/gallery.css`. Client pages build their filter buttons from
the categories of their own videos, so adding a video to `assets/portfolio.js` is enough.
Thumbnails are `assets/img/<id>.jpg`: pick a frame with a clear face or product, not mid-animation. After replacing one, raise `imgV` in
`assets/portfolio.js` (and the `?v=` on the client cards in `cc-home.html`).

## Browser tab icon
`assets/brand/favicon.svg` holds both color sets: Night cut in light mode, Orange and white in dark mode. The two PNGs (older browsers,
phone home screens) cannot switch, so they are Orange and white. After a change, raise `?v=` on the icon links in every `cc-*.html`.

## Opening a file in its own tab
A bare video or picture has no tab icon, so both hosts wrap it in a small page with the logo when it is opened directly:
`sw.js` for files on this site, and the Worker in `_build/r2-worker` for the video server (deploy with `npx wrangler deploy` in that
folder). Videos playing inside the pages are not affected.
