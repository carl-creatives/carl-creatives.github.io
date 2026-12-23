/* Every video in the portfolio, in one list.
   The home-page gallery (filter menu) and the client pages are all built from this file.

   Where a video plays from (pick one):
     gd: '<Google Drive file id>'  -> plays in Google Drive's player (file must be shared "Anyone with the link")
     yt: '<YouTube video id>'      -> plays in YouTube's player
     ig: '<Instagram reel link>'   -> opens on Instagram (for reels that can't play on other sites)
     (neither)                     -> plays assets/video/<id>.mp4 from this site
   Poster: assets/img/<id>.jpg if `img: 1`, otherwise the Drive / YouTube thumbnail.
   Hover: the video itself plays muted from 0:00 (YouTube: a muted player from 0:00).

   cats: ads | organic | youtube | podcast | interview      fmt: v (9:16) | h (16:9) | s (1:1)
   year: the year the edit was delivered (newest is shown first on client pages).            */
window.CATEGORIES = [
  { id: 'ads',       label: 'Ad Creatives / Meta Ads', short: 'Ad Creatives',  blurb: 'Paid social built to stop the scroll and sell the click — every placement, every cut-down.' },
  { id: 'organic',   label: 'Organic Content',         short: 'Organic',       blurb: 'Reels, TikToks and Shorts with hooks, kinetic captions and motion graphics native to the feed.' },
  { id: 'youtube',   label: 'YouTube',                 short: 'YouTube',       blurb: 'Long-form explainers, documentaries and Shorts edited for retention.' },
  { id: 'podcast',   label: 'Podcasts',                short: 'Podcasts',      blurb: 'Full episodes cut across cameras — and the clips that bring new listeners in.' },
  { id: 'interview', label: 'Interview',               short: 'Interview',     blurb: 'Testimonials, Q&As and sit-down stories with clean audio and an honest grade.' }
];
/* Listed newest client first — the home page uses this order. `parent` = agency the work came through. */
window.CLIENTS = {
  kr: { name: 'Kuya Rap',            page: 'cc-kuya-rap',           years: '2026' },
  sh: { name: 'The Shofs',           page: 'cc-the-shofs',          years: '2025 – 2026' },
  mp: { name: "Mimi's Play Lab",     page: 'cc-mimis-play-lab',     years: '2025 – 2026' },
  bc: { name: 'Banks Capital',       page: 'cc-banks-capital',      years: '2025 – 2026' },
  lp: { name: 'Longevity Protokoll', page: 'cc-longevity-protokoll', years: '2025 – 2026', parent: 'bc' },
  rs: { name: 'Recruit Society',     page: 'cc-recruit-society',    years: '2026', parent: 'bc' },
  ry: { name: 'Ryze Digital Media',  page: 'cc-ryze-digital-media', years: '2024 – 2025',
        first: { ads: ['ry-titan-tired', 'ry-ycaps-ad3', 'ry-gldt-playoffs', 'ry-ycaps-ad1'] } },      // shown first under that button on the client page
  fc: { name: 'Fitness creator',     page: '',                                years: '2025' }
};
window.PORTFOLIO = [
  // ---------- Kuya Rap ----------
  { id: 'kr-freelancers-2027', client: 'kr', brand: 'Kuya Rap', cats: ['youtube'], fmt: 'h', img: 1, yt: 'nVY7PiPAb20', dur: '16:06', kind: 'YouTube long-form', year: 2026, star: true,
    title: 'How much do Filipino freelancers really earn?', desc: 'Pay-range charts, platform logos and bold title cards turn freelance income data into a story.', skills: ['Charts', 'Title cards', 'Motion graphics'] },
  { id: 'kr-mp2-lock', client: 'kr', brand: 'Kuya Rap', cats: ['youtube'], fmt: 'h', img: 1, yt: 'zw4ElbjCAFQ', dur: '7:09', kind: 'YouTube long-form', year: 2026, star: true,
    title: 'Scared of the MP2 5-year lock? Do this instead', desc: 'Animated account cards and laddering timelines explain a savings strategy step by step.', skills: ['Explainer animation', 'Split layouts', 'Emphasis captions'] },
  { id: 'kr-passive-income-30k', client: 'kr', brand: 'Kuya Rap', cats: ['youtube'], fmt: 'h', img: 1, yt: 'a6fBAOtBh28', dur: '8:30', kind: 'YouTube long-form', year: 2026,
    title: 'Build real passive income on a ₱30K salary', desc: 'A framed talking head with animated lists, icons and dividend graphics.', skills: ['Infographics', 'Lists'] },
  { id: 'kr-elevatepay', client: 'kr', brand: 'ElevatePay', cats: ['youtube', 'ads'], fmt: 'h', img: 1, dur: '0:08', kind: 'Sponsor segment', year: 2026,
    title: 'ElevatePay — app mockup', desc: 'Custom kinetic type and a phone UI mockup showing a USD to PHP conversion.', skills: ['Brand deal', 'UI mockup', 'Kinetic type'] },
  { id: 'kr-content-recycling', client: 'kr', brand: 'Kuya Rap', cats: ['youtube'], fmt: 'h', img: 1, dur: '0:14', kind: 'Motion graphic', year: 2026,
    title: 'Content recycling explainer', desc: 'A timeline-to-vertical animation showing one long video becoming TikToks, Reels and Shorts.', skills: ['Animation', 'Explainer'] },

  // ---------- The Shofs ----------
  { id: 'sh-whose-job', client: 'sh', brand: 'The Shofs', cats: ['organic'], fmt: 'v', img: 1, ig: 'https://www.instagram.com/reel/DYw_1GUNSi6/', dur: '1:23', kind: 'Instagram Reel', year: 2026, star: true,
    title: 'Whose job is it?', stat: '1.5M+ views · 210K+ likes', desc: '1.5M+ views and 210K+ likes on Instagram. A quick-fire chore quiz between mom and daughter, with an on-screen score, big captions and a punchline ending.', skills: ['Hook title', 'On-screen score', 'Captions'] },
  { id: 'sh-cafe-owners', client: 'sh', brand: 'Karmic Grounds', cats: ['organic'], fmt: 'v', img: 1, dur: '0:54', kind: 'Behind the scenes', year: 2026, star: true,
    title: 'Another week as café owners', desc: 'Run-and-gun B-roll stitched into a week behind the counter at Karmic Grounds.', skills: ['B-roll', 'Voice-led edit'] },
  { id: 'sh-winter-drinks', client: 'sh', brand: 'Karmic Grounds', cats: ['organic'], fmt: 'v', img: 1, dur: '0:51', kind: 'Product launch', year: 2026,
    title: 'Winter drinks have entered the chat', desc: 'Close-up pours, whipped-cream hits and quick menu beats for a seasonal launch.', skills: ['Food B-roll', 'Rhythm', 'Color'] },
  { id: 'sh-fiji-dad', client: 'sh', brand: 'The Shofs', cats: ['organic'], fmt: 'v', img: 1, dur: '0:43', kind: 'Instagram Reel', year: 2026, star: true,
    title: 'Fiji challenges Dad', desc: 'A push-up showdown with a live score counter — a simple idea with a big payoff.', skills: ['Story arc', 'On-screen counter', 'Captions'] },
  { id: 'sh-murder-mystery', client: 'sh', brand: 'Karmic Grounds', cats: ['organic'], fmt: 'v', img: 1, dur: '0:21', kind: 'Event promo', year: 2026,
    title: 'Murder Mystery Night', desc: 'Opens on a fake newspaper front page, then cuts to a deadpan “crime scene” to sell a café event.', skills: ['Concept', 'Graphics', 'Comedic timing'] },
  { id: 'sh-glasses', client: 'sh', brand: 'The Shofs', cats: ['organic'], fmt: 'v', img: 1, dur: '0:38', kind: 'Family Reel', year: 2025,
    title: 'Mimi gets glasses', desc: 'A family moment in 40 seconds — from “guess what?” to the big reveal.', skills: ['Storytelling', 'Pacing'] },
  { id: 'sh-arfid', client: 'sh', brand: 'The Shofs', cats: ['youtube'], fmt: 'h', img: 1, yt: 'MEKGSz6WkIo', dur: '24:09', kind: 'YouTube long-form', year: 2025, star: true,
    title: 'My ARFID recovery journey', desc: 'A 24-minute personal story about 30 years of living with a fear of food — paced with care, honest and warm.', skills: ['Long-form story', 'Sensitive topic', 'Brand partnership'] },
  { id: 'sh-pancakes', client: 'sh', brand: 'The Shofs', cats: ['youtube'], fmt: 'h', img: 1, yt: 'Q1aiVn5lq3E', dur: '8:05', kind: 'YouTube vlog', year: 2025,
    title: 'Hubby gave me baby #3 with these pancakes', desc: 'A playful couple vlog built around a pancake breakfast, with comedic timing and music cues.', skills: ['Vlog edit', 'Comedic timing', 'Music'] },

  // ---------- Mimi's Play Lab (most-viewed videos on the channel) ----------
  { id: 'mp-radish', client: 'mp', brand: "Mimi's Play Lab", cats: ['youtube'], fmt: 'h', img: 1, yt: '-bAlIlyJSzQ', dur: '7:15', kind: 'Kids YouTube', year: 2026, star: true,
    title: 'Will our radish survive? Daily plant challenge', desc: 'The channel’s most-watched video: a day-by-day growing challenge with playful sound effects and pop-up graphics.', skills: ['Kids pacing', 'SFX', 'Graphics'] },
  { id: 'mp-skydiving', client: 'mp', brand: "Mimi's Play Lab", cats: ['youtube'], fmt: 'h', img: 1, yt: 'IUXpnHaGqoc', dur: '7:01', kind: 'Kids YouTube', year: 2026,
    title: 'The ultimate spring break fun — sky diving', desc: 'Indoor sky diving turned into a high-energy adventure with music hits and reaction moments.', skills: ['Energy', 'Music', 'Reactions'] },
  { id: 'mp-peppa', client: 'mp', brand: "Mimi's Play Lab", cats: ['youtube'], fmt: 'h', img: 1, yt: 'BXknVW4Kdss', dur: '6:30', kind: 'Kids YouTube', year: 2025,
    title: 'Peppa Pig playground fun!', desc: 'A theme-park day out shaped into a story for young viewers, with bright titles and sound design.', skills: ['Storytelling', 'Titles', 'Sound design'] },
  { id: 'mp-train', client: 'mp', brand: "Mimi's Play Lab", cats: ['youtube'], fmt: 'h', img: 1, yt: 'HPXSWjdRgxY', dur: '7:33', kind: 'Kids YouTube', year: 2025,
    title: '18 hours on a train ride to Orlando', desc: 'A long journey cut down to the fun parts — time jumps, maps and kid-friendly pacing.', skills: ['Travel vlog', 'Time jumps', 'Maps'] },

  // ---------- Banks Capital (Banks Academy · Gottlebe) ----------
  { id: 'bc-gottlebe-vertical', client: 'bc', brand: 'Gottlebe', cats: ['ads'], fmt: 'v', gd: '1RpVOBxvZjcDxOTkwJ8KUDuh4BzXnZ_eO', cdn: 1, img: 1, dur: '1:20', kind: 'Meta ad', year: 2026, star: true,
    title: 'Gottlebe — “kein Gesicht” Meta ad', desc: 'A selfie-style vertical ad with paper cut-out graphics and a YouTube UI hook, selling faceless channels.', skills: ['Hook', 'Cut-out graphics', 'Captions'] },
  { id: 'bc-gottlebe-ad5', client: 'bc', brand: 'Gottlebe', cats: ['ads'], fmt: 'h', gd: '1I4ZD4jEP8T0VuoQY_ydq5SVLxAHuLtXO', cdn: 1, img: 1, dur: '1:26', kind: 'Meta ad', year: 2026, star: true,
    title: 'Gottlebe — “Das stimmt überhaupt nicht”', desc: 'Red title cards, analytics screenshots and a wall of play buttons back up every claim on screen.', skills: ['Title cards', 'Proof graphics', 'Pacing'] },
  { id: 'bc-gottlebe-ad2', client: 'bc', brand: 'Gottlebe', cats: ['ads'], fmt: 'h', gd: '1e-MXKEyaDSW-xjXy-yCtURtlxJLxYWqF', cdn: 1, img: 1, dur: '0:53', kind: 'Meta ad', year: 2026,
    title: 'Gottlebe — “keine hübschen Gesichter”', desc: 'A studio talking head with highlighted captions, a compass metaphor and paper-card inserts.', skills: ['Captions', 'Metaphor B-roll', 'Studio grade'] },
  { id: 'bc-gottlebe-ad1', client: 'bc', brand: 'Gottlebe', cats: ['ads'], fmt: 'h', img: 1, gd: '1TgUuwQh5tHSAnnGAJpqkbkhQP7V5Teu9', cdn: 1, kind: 'Meta ad', year: 2026,
    title: 'Gottlebe — YouTube coaching ad', desc: 'Kinetic typography and animated UI over a studio look, graded for a premium feel.', skills: ['Kinetic type', 'UI animation', 'Color grade'] },
  { id: 'bc-gottlebe-ad4', client: 'bc', brand: 'Gottlebe', cats: ['ads'], fmt: 'h', img: 1, gd: '11G1aukcgi_Byimt2ioFSiFtQwhyJ2aoO', cdn: 1, kind: 'Meta ad', year: 2026,
    title: 'Gottlebe — Meta ad 4', desc: 'Another angle on the faceless-channel offer: studio talking head, proof graphics and a direct call to action.', skills: ['Ad structure', 'Graphics', 'CTA'] },
  { id: 'bc-gottlebe-ad7', client: 'bc', brand: 'Gottlebe', cats: ['ads'], fmt: 'h', gd: '1_1dOyTJboJSds8B_wWldxNlhYfFjXJU3', cdn: 1, img: 1, dur: '2:00', kind: 'Meta ad', year: 2026,
    title: 'Gottlebe — webinar invite', desc: 'Polaroid story beats, Facebook UI pop-ups and a camera B-roll close carry a two-minute webinar ad.', skills: ['Story beats', 'UI pop-ups', 'CTA'] },
  { id: 'bc-barbara-interview', client: 'bc', brand: 'Gottlebe', cats: ['interview', 'youtube'], fmt: 'h', img: 1, dur: '2:15', kind: 'Client interview · excerpt', year: 2025, star: true,
    title: 'Gottlebe — client interview with Barbara', desc: 'A remote two-way interview with a student from the USA: split-screen layouts, yellow captions and a clean story arc from first doubt to first results.', skills: ['Interview edit', 'Split screen', 'Captions'] },
  { id: 'bc-musikschule', client: 'bc', brand: 'Banks Academy', cats: ['organic'], fmt: 'v', img: 1, dur: '2:17', kind: 'Instagram Reel', year: 2026, star: true,
    title: 'Musikschule — Marina’s story', desc: 'Comment call-outs, an animated revenue counter and an app-store mockup turn a sit-down story into a scroll-stopper.', skills: ['Captions', 'Motion graphics', 'Pacing'] },
  { id: 'bc-gottlebe-pod-teilnehmer', client: 'bc', brand: 'Gottlebe', cats: ['podcast', 'youtube'], fmt: 'h', img: 1, yt: '8UpBZ3JMcOo', dur: '31:54', kind: 'Podcast · full episode', year: 2026, star: true,
    title: 'Das haben die erfolgreichsten Teilnehmer im Gottlebe Mentoring gemeinsam', desc: 'A full two-person episode on what the most successful mentoring participants have in common.', skills: ['Podcast', 'Long-form'] },
  { id: 'bc-gottlebe-pod-freiheit', client: 'bc', brand: 'Gottlebe', cats: ['podcast', 'youtube'], fmt: 'h', img: 1, yt: 't1wcszBXmMw', dur: '20:39', kind: 'Podcast · full episode', year: 2026,
    title: '15 Jahre im 9-5 und dann finanzielle Freiheit mit Mitte 40', desc: 'A full episode on leaving a 9-to-5 after 15 years and reaching financial freedom in the mid-40s.', skills: ['Podcast', 'Long-form'] },
  { id: 'bc-podcast', client: 'bc', brand: 'Banks Academy', cats: ['podcast', 'interview'], fmt: 'h', img: 1, dur: '1:15', kind: 'Podcast · excerpt', year: 2026, star: true,
    title: 'Banks Academy Podcast', desc: 'A 35-minute two-person garden podcast, cut across the wide and single shots.', skills: ['Multi-cam', 'Dialogue edit', 'Audio'] },
  { id: 'bc-marina-story', client: 'bc', brand: 'Banks Academy', cats: ['youtube', 'interview'], fmt: 'h', gd: '16Ml8KHKfYgUYx0s0anVbm-jMVBQR7prz', cdn: 1, img: 1, dur: '13:00', kind: 'Documentary', year: 2026, star: true,
    title: 'Marina’s Story — documentary', desc: 'A newspaper-archive reveal, a warm interview grade and underlined captions in a 13-minute founder story.', skills: ['Storytelling', 'Archive graphics', 'Color grade'] },
  { id: 'bc-marina-v5', client: 'bc', brand: 'Banks Academy', cats: ['youtube'], fmt: 'h', gd: '1Rumaz-WkQXzVa9-ulmX9aVAsFbdjzmkg', cdn: 1, img: 1, dur: '11:00', kind: 'YouTube long-form', year: 2026,
    title: 'Marina — “Wie ich mich selbst zum Erfolg manipuliert habe”', desc: 'An 11-minute long-form with split-screen bullet slides and pop-in graphics around a sit-down talk.', skills: ['Long-form', 'Slide layouts', 'Pacing'] },
  { id: 'bc-marina-faq', client: 'bc', brand: 'Banks Academy', cats: ['interview', 'youtube'], fmt: 'h', gd: '1TcJDmPAQvJGFE5IvShKdvmWCO7TGVO2X', cdn: 1, img: 1, dur: '23:00', kind: 'Q&A', year: 2026,
    title: 'Marina answers your FAQ', desc: 'A 23-minute Q&A built around Instagram question cards and a calm, natural grade.', skills: ['Q&A format', 'Question cards', 'Color'] },

  // ---------- Longevity Protokoll (via Banks Capital) ----------
  { id: 'lp-anti-aging', client: 'lp', brand: 'Longevity Protokoll', cats: ['youtube'], fmt: 'h', img: 1, gd: '1pscewvDbyoyKzVdf0EpltNBKGlF-0e06', cdn: 1, kind: 'YouTube long-form', year: 2025, star: true,
    title: 'The no. 1 anti-aging food', desc: 'A science explainer with animated diagrams and clean lower thirds that make the research easy to follow.', skills: ['Science explainer', 'Animation', 'Motion graphics'] },
  { id: 'lp-skin', client: 'lp', brand: 'Longevity Protokoll', cats: ['youtube'], fmt: 'h', img: 1, gd: '1sb03qjWEx2T6JcTXolzOGMVghDh3LLZi', cdn: 1, kind: 'YouTube long-form', year: 2026,
    title: 'Younger skin — what actually works', desc: 'Studies, product visuals and on-screen summaries for a long-form skin-health video.', skills: ['Explainer', 'Graphics', 'Pacing'] },
  { id: 'lp-muskel', client: 'lp', brand: 'Longevity Protokoll', cats: ['youtube'], fmt: 'h', img: 1, gd: '17q7-9q7tjIn3d53iOFIGvfncSIO0udL5', cdn: 1, kind: 'YouTube long-form', year: 2026,
    title: 'Muskelschwund im Alter', desc: 'Why muscle loss with age is ignored — and what helps, explained with animated charts.', skills: ['Charts', 'Animation', 'Long-form'] },
  { id: 'lp-skin-short', client: 'lp', brand: 'Longevity Protokoll', cats: ['youtube', 'organic'], fmt: 'v', img: 1, gd: '1Ie3WL1VPRUTkncYv_LJc9Ebw-FDE0pSn', cdn: 1, kind: 'YouTube Short', year: 2026,
    title: 'Younger skin — Short', desc: 'The long-form idea cut into a vertical Short with a fast hook and captions.', skills: ['Shorts', 'Hook', 'Captions'] },
  { id: 'lp-gut-short', client: 'lp', brand: 'Longevity Protokoll', cats: ['youtube', 'organic'], fmt: 'v', img: 1, gd: '1zgFci8gHTGz1KKOZKfKxX_J5QdUH30Xd', cdn: 1, kind: 'YouTube Short', year: 2026,
    title: 'Gut health — Short', desc: 'A vertical cut-down of the gut-health episode built to drive viewers to the full video.', skills: ['Shorts', 'Captions'] },
  { id: 'lp-ig-reel', client: 'lp', brand: 'Longevity Protokoll', cats: ['organic'], fmt: 'v', img: 1, gd: '1NHOfp-u10tnhqhHpKvemx5c8TwiWyk7V', cdn: 1, kind: 'Instagram Reel', year: 2025, star: true,
    title: 'Longevity tip — Instagram Reel', desc: 'Short-form health advice with clean captions and B-roll for the brand’s Instagram.', skills: ['Captions', 'B-roll'] },

  // ---------- Recruit Society (via Banks Capital) ----------
  { id: 'rs-eltern', client: 'rs', brand: 'Recruit Society', cats: ['youtube'], fmt: 'h', img: 1, yt: 'qzdOri5Ywdw', dur: '6:19', kind: 'YouTube long-form', year: 2026, star: true,
    title: '“Meine Eltern hielten diesen Job für unmöglich”', desc: 'A personal story about an unexpected career, told with archive photos, captions and a warm grade.', skills: ['Storytelling', 'Captions', 'Color'] },
  { id: 'bc-recruit-mograph', client: 'rs', brand: 'Recruit Society', cats: ['organic', 'podcast'], fmt: 'v', gd: '12umpfx74vGSyrkC5XMI2mz1ki-u5IW5S', cdn: 1, img: 1, dur: '0:25', kind: 'Podcast reel', year: 2026, star: true,
    title: 'Recruit Society — podcast clip reel', desc: 'A podcast moment turned into a Reel with an animated waveform, chat bubbles, a battery meter and a weekly calendar.', skills: ['Motion graphics', 'Captions', 'Podcast clip'] },
  { id: 'bc-10-dinge', client: 'rs', brand: 'Recruit Society', cats: ['youtube'], fmt: 'h', gd: '1pRxOw2IwUg82Yc81hzZq-rqR3B9WRCmB', cdn: 1, img: 1, dur: '15:00', kind: 'YouTube long-form', year: 2026,
    title: '“10 Dinge, die ich jeder Frau in ihren Zwanzigern raten würde”', desc: 'A 15-minute 4K talking-head video with list graphics and a soft, warm grade.', skills: ['Long-form', 'List graphics', '4K'] },
  { id: 'bc-recruiting-ad', client: 'rs', brand: 'Recruit Society', cats: ['ads'], fmt: 'v', img: 1, dur: '1:58', kind: 'Meta ad', year: 2026,
    title: 'Recruit Society — “Es klingt seltsam”', desc: 'Bold orange title cards, numbered beats and cut-out graphics keep a two-minute ad moving.', skills: ['Ad structure', 'Typography', 'Sound design'] },
  { id: 'bc-linkedin-ad', client: 'rs', brand: 'Recruit Society', cats: ['ads'], fmt: 'v', img: 1, dur: '1:33', kind: 'Meta ad', year: 2026,
    title: 'Recruit Society — LinkedIn ad', desc: 'An in-car talking head intercut with 3D icons, highlighted keywords and B-roll inserts.', skills: ['3D icons', 'Keyword highlights', 'B-roll'] },

  // ---------- Ryze Digital Media (agency clients) ----------
  { id: 'ry-michael-ad1', client: 'ry', brand: 'Ryze Media', cats: ['ads'], fmt: 'v', img: 1, gd: '1dDlsfWzGLF1EOhK13H7XlbcGoLQoOsuh', cdn: 1, kind: 'Meta ad', year: 2025, star: true,
    title: 'Ryze Media — agency ad', desc: 'The agency owner on camera, with bold captions and fast inserts selling done-for-you content.', skills: ['Hook', 'Captions', 'B-roll'] },
  { id: 'ry-michael-ad4', client: 'ry', brand: 'Ryze Media', cats: ['ads'], fmt: 's', img: 1, gd: '100FH4JfZpM_46U4oXo4TYxl5iCpMyICB', cdn: 1, kind: 'Meta ad · 1:1', year: 2025,
    title: 'Ryze Media — square ad', desc: 'A square cut for the feed with a clear offer and on-screen proof.', skills: ['Square format', 'Offer', 'Captions'] },
  { id: 'ry-gldt-ad2', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['ads'], fmt: 'v', img: 1, gd: '1_-vhEVbJ6bU8vUP2qflz7wPlG_uGDgcm', cdn: 1, kind: 'Meta ad', year: 2025,
    title: 'Great Lakes Dog Training — March shoot ad 2', desc: 'Training footage from the March shoot, cut to the beat with word-by-word captions.', skills: ['Rhythm', 'Word captions'] },
  { id: 'ry-dog-training-ad', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['ads'], fmt: 'v', gd: '1UGnHrlfb7soIR-LwDNHFIQFkaLpx_-hb', cdn: 1, img: 1, dur: '0:19', kind: 'Meta ad', year: 2025, star: true,
    title: 'Great Lakes Dog Training — March shoot ad 1', desc: 'Word-by-word captions, animated shapes and fast B-roll on the beat.', skills: ['Word captions', 'Shapes', 'Rhythm'] },
  { id: 'ry-gldt-ad6', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['ads'], fmt: 'v', img: 1, gd: '1Wh4rwPJceXmifCiLIqPAHoZgSMTcM2ZS', cdn: 1, kind: 'Meta ad', year: 2025,
    title: 'Great Lakes Dog Training — March shoot ad 6', desc: 'A results-first ad: problem, transformation and a clear booking call to action.', skills: ['Before/after', 'CTA'] },
  { id: 'ry-gldt-spouse', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['ads'], fmt: 's', img: 1, gd: '16jNvkgaWHCCoNaFsIpPDmcL4U9s6pnNa', cdn: 1, kind: 'Meta ad · 1:1', year: 2025,
    title: 'Great Lakes Dog Training — “Spouse”', desc: 'A light-hearted relationship hook that turns into a training offer, delivered in 1:1, 9:16 and 16:9.', skills: ['Humour', '3 aspect ratios'] },
  { id: 'ry-gldt-20off', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['ads'], fmt: 's', img: 1, gd: '16Qi50NJ3atAPSzX8Ffa_r3GU4ayVhvsS', cdn: 1, kind: 'Meta ad · 1:1', year: 2025,
    title: 'Great Lakes Dog Training — 20% off', desc: 'A promo ad with a bold offer card and quick training clips.', skills: ['Offer card', 'Pacing'] },
  { id: 'ry-gldt-grand', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['ads'], fmt: 's', img: 1, gd: '1IKpjH7qhxTOIwYm6rEaEbNInOl5h-uZB', cdn: 1, kind: 'Meta ad · 1:1', year: 2025,
    title: 'Great Lakes Dog Training — grand opening sale', desc: 'A launch ad for the new facility with animated sale graphics.', skills: ['Launch promo', 'Graphics'] },
  { id: 'ry-gldt-playoffs', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['ads'], fmt: 's', img: 1, gd: '1WgzRoeWn40MAEd3jKbHX2qLDhL8kTMK6', cdn: 1, kind: 'Meta ad · 1:1', year: 2025,
    title: 'Great Lakes Dog Training — Lions playoff sale', desc: 'A timely sports tie-in promo built fast around the playoffs.', skills: ['Topical hook', 'Quick turnaround'] },
  { id: 'ry-mik-ad1', client: 'ry', brand: 'MI Kitchen Designs', cats: ['ads'], fmt: 's', img: 1, gd: '1v9D_DiCiwnV0E34N5N7iL0BR6GJwE9ag', cdn: 1, kind: 'Meta ad · 1:1', year: 2025,
    title: 'MI Kitchen Designs — homeowner ad', desc: 'Kitchen reveals and clean captions aimed at homeowners planning a remodel.', skills: ['Product reveal', 'Captions'] },
  { id: 'ry-mik-ad2', client: 'ry', brand: 'MI Kitchen Designs', cats: ['ads'], fmt: 'v', img: 1, gd: '1jyNQ4Dvf8EjeXNDXOtbPa7Ej_q4GrNqq', cdn: 1, kind: 'Meta ad', year: 2025,
    title: 'MI Kitchen Designs — builder ad', desc: 'The same brand speaking to builders: trade-focused messaging over finished-project footage.', skills: ['Audience variant', 'B-roll'] },
  { id: 'ry-mik-ad3', client: 'ry', brand: 'MI Kitchen Designs', cats: ['ads'], fmt: 's', img: 1, gd: '1ZtRnzX1g0knmFLfLQZstvIDLg75zSLP9', cdn: 1, kind: 'Meta ad · 1:1', year: 2025,
    title: 'MI Kitchen Designs — designer ad', desc: 'A third audience cut for interior designers, with material close-ups.', skills: ['Audience variant', 'Close-ups'] },
  { id: 'ry-mik-video5', client: 'ry', brand: 'MI Kitchen Designs', cats: ['organic'], fmt: 'v', img: 1, gd: '1mETOTwJRRS_DP6EwnS97qXqhXe5M9RAz', cdn: 1, kind: 'Organic Reel', year: 2025,
    title: 'MI Kitchen Designs — showroom reel', desc: 'An organic Reel walking through finished kitchens with music-led pacing.', skills: ['Music edit', 'B-roll'] },
  { id: 'ry-titan-program', client: 'ry', brand: 'Titan Lending Group', cats: ['ads'], fmt: 's', gd: '1q31ZAUZOoZ1k856wDBtYV6ROYWV8wd6b', cdn: 1, img: 1, dur: '0:26', kind: 'Meta ad · 1:1', year: 2025, star: true,
    title: 'Titan Lending Group — new program', desc: 'A 3D shield logo animation and call-out labels explain a new loan-officer program.', skills: ['3D logo', 'Call-outs', 'Square format'] },
  { id: 'ry-titan-ad6', client: 'ry', brand: 'Titan Lending Group', cats: ['ads'], fmt: 's', img: 1, gd: '1cIHwtgjIWdm2eRewjp1WijcU3gk4XbnQ', cdn: 1, kind: 'Meta ad · 1:1', year: 2025,
    title: 'Titan Lending Group — recruiting ad 6', desc: 'A loan-officer recruiting ad with kinetic headlines and a direct call to action.', skills: ['Kinetic type', 'CTA'] },
  { id: 'ry-ycaps-ad1', client: 'ry', brand: 'Y-Caps', cats: ['ads'], fmt: 's', gd: '1TzixU4S9N_8yALNiClyqfnw7qU3sZTVV', cdn: 1, img: 1, dur: '0:47', kind: 'Meta ad · 1:1', year: 2025,
    title: 'Y-Caps — product launch', desc: 'Product macros, a spinning title intro and yellow word captions.', skills: ['Product B-roll', 'Captions'] },
  { id: 'ry-ycaps-ad3', client: 'ry', brand: 'Y-Caps', cats: ['ads'], fmt: 's', gd: '1v692y4QTMlusS43WwX7xxKIecMiXDCH9', cdn: 1, img: 1, dur: '0:39', kind: 'Meta ad · 1:1', year: 2025,
    title: 'Y-Caps — “They are so hard to tell”', desc: 'A red-screen hook, icon cards and hands-on product shots for a pill-bottle startup.', skills: ['Hook', 'Product shots'] },
  { id: 'ry-gldt-pro', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['organic'], fmt: 'v', img: 1, gd: '1Vqgzxzpr6qRRoQXpjDGyad4MFhwDGvDb', cdn: 1, kind: 'Organic Reel', year: 2025,
    title: 'Getting your dog professionally trained', desc: 'An educational Reel answering the big question owners ask before booking.', skills: ['Education', 'Captions'] },
  { id: 'ry-scaled-200k', client: 'ry', brand: 'Ryze Media', cats: ['youtube', 'ads'], fmt: 'h', img: 1, yt: 'qtqKFVSzSjE', dur: '13:32', kind: 'YouTube long-form', year: 2025, star: true,
    title: 'How we scaled clients to $200K/month with paid ads', desc: 'Case studies and the strategy behind them — results screens, ad examples and motion graphics that make the numbers easy to follow.', skills: ['Case studies', 'Motion graphics', 'Long-form'] },
  { id: 'ry-michael-intro', client: 'ry', brand: 'Ryze Media', cats: ['youtube'], fmt: 'h', gd: '1wtnQpDGy-DqUuOyDEL5D2nFHrIXbf02E', cdn: 1, img: 1, kind: 'Course intro', year: 2025,
    title: 'Ryze Media — course introduction', desc: 'Neon number graphics and chapter cards for an organic-content and paid-ads course.', skills: ['Course edit', 'Graphics'] },
  { id: 'ry-testimonial', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['interview'], fmt: 'h', img: 1, dur: '2:42', kind: 'Testimonial', year: 2025, star: true,
    title: 'Great Lakes Dog Training — trainer story', desc: 'An interview on a branded backdrop, intercut with training B-roll.', skills: ['Interview edit', 'B-roll'] },
  { id: 'ry-titan-tired', client: 'ry', brand: 'Titan Lending Group', cats: ['ads'], fmt: 's', gd: '1ewsUTGPb3vvXU3C59kwJ5Qf6sayvOdEq', cdn: 1, img: 1, dur: '0:20', kind: 'Meta ad · 1:1', year: 2024,
    title: 'Titan Lending Group — “Tired of work?”', desc: 'A podcast-set recruiting ad with a bold red hook and an aerial map moment.', skills: ['Hook text', 'Map graphic'] },
  { id: 'ry-titan-coaching', client: 'ry', brand: 'Titan Lending Group', cats: ['ads'], fmt: 's', gd: '1Gi1SjwsYZyfkkA-LT0LNSHvWLVgGNAHI', cdn: 1, img: 1, dur: '0:16', kind: 'Meta ad · 1:1', year: 2024,
    title: 'Titan Lending Group — coaching ad', desc: 'Gold kinetic titles, a glowing income counter and a logo build.', skills: ['Kinetic titles', 'Counter'] },
  { id: 'ry-gldt-first-dog', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['podcast', 'youtube'], fmt: 'h', img: 1, yt: 'LhqhhCOoGnw', dur: '29:14', kind: 'Podcast · full episode', year: 2025, star: true,
    title: 'First Time Dog Owner? Come Chat with Us!', desc: 'A full podcast episode for people bringing home their first dog.', skills: ['Podcast', 'Long-form'] },
  { id: 'ry-gldt-podcast', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['podcast'], fmt: 'h', img: 1, gd: '15m-LOaFWTLNZYVZbRT8ahHIQo8GfQmV1', cdn: 1, kind: 'Podcast · full episode', year: 2024, star: true,
    title: 'Great Lakes Dog Training Podcast', desc: 'A full multi-camera podcast episode with the trainers — cut, mixed and graded end to end.', skills: ['Multi-cam', 'Audio mix', 'Color'] },
  { id: 'ry-gldt-clip1', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['podcast', 'organic'], fmt: 'v', img: 1, gd: '1kECJUgjtxEmckijDosvL0P_vvcmPxhTY', cdn: 1, kind: 'Podcast clip', year: 2024,
    title: 'Great Lakes Podcast — clip 1', desc: 'A vertical clip pulled from the episode with captions and a strong opening line.', skills: ['Clip selection', 'Captions'] },
  { id: 'ry-gldt-clip2', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['podcast', 'organic'], fmt: 'v', img: 1, gd: '1WeABTo9RzaGC7_PpNgLzMa9XFArku57z', cdn: 1, kind: 'Podcast clip', year: 2024,
    title: 'Great Lakes Podcast — clip 2', desc: 'One of eight short clips cut from a single episode to promote it on social.', skills: ['Clip selection', 'Captions'] },
  { id: 'ry-gldt-clip3', client: 'ry', brand: 'Great Lakes Dog Training', cats: ['podcast', 'organic'], fmt: 'v', img: 1, gd: '1uPmjh0EHX5nhYSYou1tMZ_bR-8hlrTrI', cdn: 1, kind: 'Podcast clip', year: 2024,
    title: 'Great Lakes Podcast — clip 3', desc: 'A vertical podcast moment reframed for the feed with punchy captions.', skills: ['Reframing', 'Captions'] },
  { id: 'ry-production-reel', client: 'ry', brand: 'Ryze Digital Media', cats: ['organic'], fmt: 'v', img: 1, dur: '0:40', kind: 'Agency Reel', year: 2024, star: true,
    title: 'High-production reel', desc: 'Product macro shots, voicemail call-outs with waveform graphics and serif kinetic captions.', skills: ['Kinetic captions', 'Graphics', 'Pacing'] },
  { id: 'ry-abe-keys', client: 'ry', brand: 'Abe Faraj', cats: ['organic'], fmt: 'v', gd: '1JGDdEsLBGk6zjG7rVtoj6b9G-ZbKzuV6', cdn: 1, img: 1, dur: '1:30', kind: 'Organic Reel', year: 2024,
    title: 'Abe Faraj — 3 keys to get your keys', desc: 'Word-by-word captions, glowing number pops and quick B-roll for a mortgage loan officer.', skills: ['Word captions', 'Number pops', 'B-roll'] },
  { id: 'ry-abe-credit', client: 'ry', brand: 'Abe Faraj', cats: ['organic'], fmt: 'v', gd: '1y47u2eSysENvMhIQWo2_0hOZ8Bm2Qnol', cdn: 1, img: 1, dur: '1:25', kind: 'Organic Reel', year: 2024,
    title: 'Abe Faraj — build your credit score', desc: 'Script-font emphasis words, money B-roll and red call-outs keep a credit explainer moving.', skills: ['Emphasis type', 'B-roll'] },
  { id: 'ry-abe-self-employed', client: 'ry', brand: 'Abe Faraj', cats: ['organic'], fmt: 'v', img: 1, gd: '1YeFpfaXueH7-nZO7cZtmO3aR1msTX6he', cdn: 1, kind: 'Organic Reel', year: 2024,
    title: 'Abe Faraj — are you self-employed?', desc: 'Mortgage advice for the self-employed with keyword captions and quick cutaways.', skills: ['Keyword captions', 'B-roll'] },
  { id: 'ry-realtor-en', client: 'ry', brand: 'Real estate', cats: ['organic'], fmt: 'v', gd: '1FMDkBqM8_MFxeCLHOMB-xuZ8I_Tfafjb', cdn: 1, img: 1, dur: '0:34', kind: 'Organic Reel', year: 2025,
    title: 'Do you really need a Realtor?', desc: 'A bold serif hook, yellow word captions and whip transitions for a real-estate reel.', skills: ['Hook', 'Word captions', 'Transitions'] },
  { id: 'ry-realtor-es', client: 'ry', brand: 'Real estate', cats: ['organic'], fmt: 'v', gd: '1GW_KVjfmW92GiMSTAXuros5kAZFXp2vJ', cdn: 1, img: 1, dur: '0:30', kind: 'Organic Reel · Spanish', year: 2025,
    title: '“Hablemos con la verdad”', desc: 'A Spanish-language real-estate reel with condensed serif titles and stock inserts.', skills: ['Spanish captions', 'B-roll'] },
  { id: 'ry-mortgage', client: 'ry', brand: 'Titan Lending Group', cats: ['organic'], fmt: 'v', img: 1, dur: '0:56', kind: 'Short-form', year: 2024,
    title: 'Mortgage rates update', desc: 'A news-screenshot hook, rate charts and stock inserts make a market update easy to follow.', skills: ['Charts', 'Captions', 'B-roll'] },
  { id: 'ry-yoga', client: 'ry', brand: 'Yoga studio', cats: ['organic'], fmt: 'v', gd: '1gVoVni85Om0EXYacPz5nQl8HrYcz7_CB', cdn: 1, img: 1, dur: '0:59', kind: 'Brand reel', year: 2024,
    title: 'Rooftop yoga — brand reel', desc: 'Golden-hour footage cut to music with a soft film grade.', skills: ['Music edit', 'Color grade'] },
  { id: 'ry-cair-ad5', client: 'ry', brand: 'CAIR Action', cats: ['ads'], fmt: 'h', gd: '1WhUsKsooKPyiOgiUjEb4nau1noqLN01j', cdn: 1, img: 1, dur: '0:20', kind: 'Political ad', year: 2024,
    title: 'CAIR Action — “It’s not your fault”', desc: 'Typewriter kinetic type and a glitch title reveal for a get-out-the-vote ad.', skills: ['Kinetic type', 'Glitch'] },
  { id: 'ry-cair-ad7', client: 'ry', brand: 'CAIR Action', cats: ['ads'], fmt: 'h', gd: '1bVFwcPR90Bp_crLdvGhn5hLT2ML408VH', cdn: 1, img: 1, dur: '0:37', kind: 'Political ad', year: 2024,
    title: 'CAIR Action — “Vote.”', desc: 'News footage, poll graphics and minimal typewriter type build to a single word.', skills: ['News footage', 'Typography'] },
  { id: 'ry-nouri-pentagon', client: 'ry', brand: 'Preston Nouri for Congress', cats: ['ads'], fmt: 'h', gd: '1lM6d_0dJ8chq2NZlzR_AsmfRMca__u2R', cdn: 1, img: 1, dur: '0:37', kind: 'Political ad', year: 2024,
    title: 'Preston Nouri — Pentagon spending', desc: 'Article screenshots with crest stamps and yellow keyword captions.', skills: ['Article graphics', 'Captions'] },
  { id: 'ry-nouri-election', client: 'ry', brand: 'Preston Nouri for Congress', cats: ['ads'], fmt: 'h', img: 1, gd: '1n2f-dyYTtSocRuIvC_rBC4WhuOo1kErq', cdn: 1, kind: 'Political ad', year: 2024,
    title: 'Preston Nouri — “Tomorrow is Election Day”', desc: 'A get-out-the-vote reminder with news B-roll and campaign branding.', skills: ['GOTV', 'News B-roll'] },
  { id: 'ry-nouri-registration', client: 'ry', brand: 'Preston Nouri for Congress', cats: ['ads'], fmt: 'v', gd: '1ZfxMIB98Va-AD6aicT1k3y6y96j75N3m', cdn: 1, img: 1, dur: '0:18', kind: 'Political ad', year: 2024,
    title: 'Preston Nouri — voter registration', desc: 'A 9:16 cut-down with news lower thirds and campaign branding.', skills: ['9:16 cut-down', 'News B-roll'] },
  { id: 'ry-lebanon', client: 'ry', brand: 'Political ad', cats: ['ads'], fmt: 'h', img: 1, dur: '0:56', kind: 'Political ad', year: 2024,
    title: 'Lebanon relief fund — fundraising ad', desc: 'A documentary-style edit with archival news footage, a moody grade and glowing captions.', skills: ['Documentary', 'Color grade'] },

  // ---------- Fitness creator (organic Reels) ----------
  { id: 'fc-body-life', client: 'fc', brand: 'Fitness creator', cats: ['organic'], fmt: 'v', img: 1, gd: '1i8TyHItG_B5emyEIJXJXr1Nu1M4e-Jx4', cdn: 1, kind: 'Instagram Reel', year: 2025, star: true,
    title: 'Things that will transform your body and life', desc: 'A list-style fitness Reel with clean on-screen text and lifestyle B-roll.', skills: ['List format', 'Captions', 'B-roll'] },
  { id: 'fc-walking-pad', client: 'fc', brand: 'Fitness creator', cats: ['organic'], fmt: 'v', img: 1, gd: '1AZc7CNhuhb4Pe8oTHuK-wutTExwFJSMp', cdn: 1, kind: 'Instagram Reel', year: 2025,
    title: 'Fat-loss tip: invest in a walking pad', desc: 'One tip, one hook, quick cuts and a clean grade.', skills: ['Hook', 'Pacing'] },
  { id: 'fc-protein-breakfast', client: 'fc', brand: 'Fitness creator', cats: ['organic'], fmt: 'v', img: 1, gd: '1mxj9JzUNQ3JvNhFH0a6zoiOHUVCMbyvn', cdn: 1, kind: 'Instagram Reel', year: 2025,
    title: 'High-protein breakfast', desc: 'A talk-to-camera recipe Reel with ingredient pop-ups and kitchen B-roll.', skills: ['Recipe', 'Pop-ups'] },
  { id: 'fc-locked-in', client: 'fc', brand: 'Fitness creator', cats: ['organic'], fmt: 'v', img: 1, gd: '1d6GGUXkVx1D3JCfgGTkIzEu4Rnkcqbt9', cdn: 1, kind: 'Instagram Reel', year: 2025,
    title: 'Locked in on holidays', desc: 'A holiday workout montage cut tight to the music.', skills: ['Montage', 'Music edit'] },
  { id: 'fc-reverse-dieting', client: 'fc', brand: 'Fitness creator', cats: ['organic'], fmt: 'v', img: 1, gd: '1yBXUszZxix6ptTAEJTgnAn0WO35Ecab5', cdn: 1, kind: 'Instagram Reel', year: 2025,
    title: 'Reverse dieting, explained', desc: 'An educational talking-head Reel with keyword captions.', skills: ['Education', 'Captions'] },
  { id: 'fc-butter', client: 'fc', brand: 'Fitness creator', cats: ['organic'], fmt: 'v', img: 1, gd: '1Q9zaqSjzADsv06XmENPCaTlZIwuIrNqT', cdn: 1, kind: 'Instagram Reel', year: 2025,
    title: 'The butter prop', desc: 'A playful prop-led hook that turns a nutrition tip into a scroll-stopper.', skills: ['Prop hook', 'Comedic timing'] },
  { id: 'fc-mood', client: 'fc', brand: 'Fitness creator', cats: ['organic'], fmt: 'v', img: 1, gd: '18yN2xLa7r86KeGcevik-eRv-E__65rSR', cdn: 1, kind: 'Instagram Reel', year: 2025,
    title: 'Mood', desc: 'A lifestyle mood Reel built on music, movement and a soft grade.', skills: ['Music edit', 'Color'] }
];

/* helpers shared by the home page and the client pages */
window.PF = {
  root: '',
  imgV: 2,                          // raise this after replacing any picture in assets/img, so visitors get the new one
  cdn: 'https://carl-videos.cjbelardo-creatives.workers.dev/',                                     // Cloudflare R2 public bucket URL, e.g. 'https://pub-xxxx.r2.dev/' (entries with cdn: 1 play from here)
  poster(v) {
    if (v.img) return this.root + 'assets/img/' + v.id + '.jpg?v=' + this.imgV;
    if (v.yt) return 'https://i.ytimg.com/vi/' + v.yt + '/hqdefault.jpg';
    if (v.gd) return 'https://drive.google.com/thumbnail?id=' + v.gd + '&sz=w' + (v.fmt === 'h' ? 960 : 640);
    return '';
  },
  preview(v) { return v.prev ? this.root + 'assets/preview/' + v.id + '.mp4' : ''; },
  /* a real video file (played in our own <video> player, full 1080p) - R2 first, then files in this repo */
  file(v) {
    if (v.cdn && this.cdn) return this.cdn + v.id + '.mp4';
    return !v.gd && !v.yt && !v.ig ? this.root + 'assets/video/' + v.id + '.mp4' : '';
  },
  embed(v, autoplay) {
    if (v.yt) return 'https://www.youtube-nocookie.com/embed/' + v.yt + '?rel=0&modestbranding=1&playsinline=1&vq=hd1080' + (autoplay ? '&autoplay=1' : '');
    if (v.gd) return 'https://drive.google.com/file/d/' + v.gd + '/preview';
    return '';
  },
  ytPreview(v) {
    return 'https://www.youtube-nocookie.com/embed/' + v.yt + '?autoplay=1&mute=1&controls=0&loop=1&playlist=' + v.yt +
      '&start=' + (v.prevAt || 0) + '&modestbranding=1&playsinline=1&rel=0&disablekb=1&iv_load_policy=3&vq=hd720';
  },
  /* Inline player for one card: silent preview on hover, plays in place on click (no popup).
     box = the card's media area (position: relative, holds the poster). */
  attach(box, v) {
    const self = this, canHover = window.matchMedia('(hover: hover)').matches;
    if (v.ig) {      // Instagram blocks playback of this reel on other sites, so the card opens it on Instagram
      const tag = document.createElement('span'); tag.className = 'pf-ext'; tag.textContent = 'INSTAGRAM ↗'; box.appendChild(tag);
      box.setAttribute('role', 'link'); box.setAttribute('aria-label', 'Watch on Instagram: ' + v.title);
      const go = () => window.open(v.ig, '_blank', 'noopener');
      box.addEventListener('click', go);
      box.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      return;
    }
    let pv = null, timer = null;
    const clear = () => { clearTimeout(timer); if (pv) { if (pv.pause) pv.pause(); pv.remove(); pv = null; } box.classList.remove('previewing'); };
    if (canHover) {
      box.addEventListener('mouseenter', () => {
        if (box.classList.contains('playing') || pv) return;
        const src = self.file(v) || self.preview(v);   // the real video from 0:00, so hover shows the intro/hook
        if (src) {
          pv = document.createElement('video'); pv.className = 'pf-layer pf-prev'; pv.muted = true; pv.loop = true; pv.playsInline = true; pv.preload = "auto"; pv.src = src;
          box.appendChild(pv); pv.play().then(() => box.classList.add('previewing')).catch(() => {});
        } else if (v.yt) {      // YouTube: a muted, control-less player starts after a short hover
          timer = setTimeout(() => {
            pv = document.createElement('iframe'); pv.className = 'pf-layer pf-prev pf-yt'; pv.tabIndex = -1; pv.allow = 'autoplay; encrypted-media';
            pv.src = self.ytPreview(v); box.appendChild(pv); box.classList.add('previewing');
          }, 250);
        }
      });
      box.addEventListener('mouseleave', clear);
    }
    const play = e => {
      if (box.classList.contains('playing')) return;
      if (e) e.preventDefault();
      clear();
      const file = self.file(v); let el;
      if (file) { el = document.createElement('video'); el.controls = true; el.playsInline = true; el.autoplay = true; el.preload = 'auto'; el.poster = self.poster(v); el.src = file;
        el.style.background = '#1b1917 url("' + self.poster(v) + '") center/cover';      // thumbnail instead of black while it loads
        el.addEventListener('playing', () => { el.style.background = ''; }, { once: true }); }
      else {
        el = document.createElement('iframe'); el.src = self.embed(v, true); el.title = v.title; el.allowFullscreen = true;
        el.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; el.referrerPolicy = 'strict-origin-when-cross-origin';
      }
      el.className = 'pf-layer pf-player';
      box.appendChild(el); box.classList.add('playing');
      if (el.play) el.play().catch(() => {});
      document.dispatchEvent(new CustomEvent('pf:play', { detail: box }));
    };
    box.addEventListener('click', play);
    box.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') play(e); });
  },
  /* newest first, starred first within a year */
  byNewest(a, b) { return (b.year - a.year) || ((b.star ? 1 : 0) - (a.star ? 1 : 0)); }
};
/* THE STANDARD for every video on the site (all pages load this file): a playing or fullscreen video always shows its
   whole picture. Page styles may crop thumbnails and hover previews (cover), never the player itself. */
document.head.appendChild(Object.assign(document.createElement('style'), { textContent:
  '.pf-layer.pf-player{object-fit:contain!important}' +
  'video:fullscreen{object-fit:contain!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;aspect-ratio:auto!important;background:#000!important}' +
  'video:-webkit-full-screen{object-fit:contain!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;aspect-ratio:auto!important;background:#000!important}' }));
/* only one video plays at a time: pause other files, unload other embedded players */
document.addEventListener('pf:play', e => {
  document.querySelectorAll('.playing').forEach(b => {
    if (b === e.detail) return;
    const p = b.querySelector('.pf-player'); if (!p) return;
    if (p.tagName === 'VIDEO') p.pause(); else { p.remove(); b.classList.remove('playing'); }
  });
  document.querySelectorAll('video').forEach(x => { if (!x.closest('.playing') && !x.muted) x.pause(); });
});

// Page links have no ".html" (the live site shows /cc-home, /cc-kuya-rap ...). GitHub Pages resolves those itself;
// this adds the ending back when the pages are opened straight from the folder on a computer.
if (location.protocol === 'file:') document.addEventListener('click', e => {
  const a = e.target.closest && e.target.closest('a[href^="cc-"]');
  if (a) a.setAttribute('href', a.getAttribute('href').replace(/^(cc-[\w-]+)(?=#|$)/, '$1.html'));
}, true);

/* Browser tab icon: Night cut in light mode, Orange and white in dark mode. The switch itself is inside favicon.svg;
   a separate address per mode stops browsers from showing the other mode's saved icon, and updates open tabs at once. */
(function () {
  const icon = document.querySelector('link[rel="icon"][type="image/svg+xml"]'), dark = window.matchMedia && matchMedia('(prefers-color-scheme: dark)');
  if (!icon || !dark) return;
  const base = icon.getAttribute('href'), set = () => icon.setAttribute('href', base + (dark.matches ? '&dark' : '&light'));
  set(); if (dark.addEventListener) dark.addEventListener('change', set);
})();

/* videos and pictures opened in their own tab also get the tab icon (see sw.js) */
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
