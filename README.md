# دروس الشيخ عمر بن حمد الحركان

A calm, fast front end for the lessons on the Sheikh's YouTube channel (https://www.youtube.com/@omaralharkan):
every live stream and video grouped into books (المتون) and lessons, with search, resume, playback speed,
a listen mode, and an RSS feed of new lessons. No build step: `index.html`, `styles.css`, `app.js` and `data/catalog.json`.

## How the data is made
1. `tools/crawl.py` lists the channel into `data/raw/` (titles, lengths, dates). With a `YOUTUBE_API_KEY` it uses the
   YouTube Data API; without one it reads the channel's public pages.
2. `tools/build_catalog.py` groups the videos into books using `tools/rules.py` (one pattern per book) and
   `tools/books.json` (display names, authors, sections, hidden series, and hand placements), then writes
   `data/catalog.json` and `feed.xml`.

### Fixing where a lesson appears
- A video in the wrong book, or left in «متفرقات»: add `"<video id>": "<book key>"` under `moves` in `tools/books.json`.
- A whole new series: add a line to `BOOKS` in `tools/rules.py` (key, title, section, title pattern).
- Hide a series: `"hidden": true` under its key in `tools/books.json`.
- A wrong lesson number: `"<video id>": <number>` (or `null`) under `nums`; a bad lesson name: `"<video id>": "<name>"` under `titles`.
- A book taught more than once is split into separate series automatically (numbering restarts after a break of more than
  30 days). To set the split dates by hand instead, give the book a `split` list in `tools/books.json`.
Then run `python3 -I tools/build_catalog.py` (or let the daily job do it).

## Daily sync
`.github/workflows/sync.yml` runs every day at 22:00 Riyadh time and on demand (Actions → Daily lessons sync → Run workflow).
Add the API key once: Settings → Secrets and variables → Actions → New repository secret → `YOUTUBE_API_KEY`.
The site's address defaults to `https://omaralharkan.com/`. To use another, set an Actions variable `SITE_URL` (for the RSS links).

## Cloudflare Pages
Workers & Pages → Create → Pages → Connect to Git → this repo.
- Production branch: `main`
- Framework preset: None · Build command: `python3 -I tools/build_site.py` · Build output directory: `_site`
- Environment variables (optional): `SITE_URL` = the canonical address if it isn't `https://omaralharkan.com/`, `GSC_VERIFICATION` = the Search Console HTML-tag token
Every push (including the daily sync's commits) redeploys. `_headers` sets the security headers, including a
Content-Security-Policy that allows only this site, Google Fonts and YouTube; a new outside service must be added there.

## Analytics (admins only, at /stats/)
The site counts what visitors use, with no cookies and nothing personal: pages seen, lessons played, minutes actually
listened, lessons finished, searches (and the ones that found nothing), filters, player modes, where visitors came from,
device type and country. The browser keeps a random id that it replaces every 30 days, and sends nothing when it asks
sites not to track (Do Not Track / Global Privacy Control). Visitors can also send a short message with «شاركنا رأيك»
in the footer. Only admins can open `/stats/` and read those messages.

How it fits: `app.js` (`stat`) → `functions/api/e.js` → a D1 database; `functions/api/feedback.js` → D1;
`/stats/` (the page, in `stats/`) reads `functions/api/admin/` → `analytics/stats.js`. A daily GitHub Action
(`.github/workflows/analytics.yml`) calls `functions/api/cron.js`, which prunes old events and sends the weekly
summary on Fridays by email and Telegram to the admins who turned it on.

### One-time setup in Cloudflare
1. **Database.** Storage & Databases → D1 → Create, name it `omaralharkan-analytics`. Then the Pages project →
   Settings → Bindings → Add → D1 database: variable name `DB`, that database. Tables are made on first use.
2. **Sign-in for /stats/.** Zero Trust (free up to 50 people) → Access → Applications → Add → Self-hosted.
   Domain: the site's domain with paths `stats` and `api/admin` (two destinations). Policy: Allow, Include
   "Everyone", login method One-time PIN. Access proves who the person is; the site then lets in only the owners and
   the admins they added, so adding an admin never needs the Cloudflare dashboard. Copy the application's **AUD tag** and your team domain (`<team>.cloudflareaccess.com`).
3. **Variables** (Pages project → Settings → Variables and secrets, Production):
   - `OWNER_EMAILS` = the owners' emails, comma-separated. Owners add and remove the other admins on `/stats/`.
   - `ACCESS_TEAM_DOMAIN` = `<team>.cloudflareaccess.com`, `ACCESS_AUD` = the AUD tag (secret).
   - `CRON_SECRET` = a long random string (secret). Put the same value in GitHub → Settings → Secrets → Actions → `CRON_SECRET`.
   - Email summary: `MAIL_FROM` = e.g. `الإحصاءات <stats@omaralharkan.com>`, and either `RESEND_API_KEY` (resend.com, with
     the domain verified there) or a Cloudflare Email Service binding named `EMAIL`.
   - Telegram summary: create a bot with @BotFather, then `TELEGRAM_BOT_TOKEN` (secret) and `TELEGRAM_WEBHOOK_SECRET`
     (a random string of letters and digits, secret). Each admin presses «ربط تيليجرام» on `/stats/` → Settings.
   - Optional: `RETENTION_DAYS` (default 730) for how long raw events are kept.
4. **Web Analytics (optional).** Pages project → Metrics → Web Analytics → Enable, for Core Web Vitals in the
   Cloudflare dashboard. `_headers` already allows its script.
5. Redeploy (any push), open `/stats/`, sign in with an owner email, and add the admins under الإعدادات.

Local preview with data: `npx wrangler pages dev _site --d1 DB=local --binding OWNER_EMAILS=you@example.com --binding DEV_ADMIN_EMAIL=you@example.com`
(`DEV_ADMIN_EMAIL` works only on localhost and only when `ACCESS_AUD` is not set).

## Lesson scenes (المشاهد)
`visuals/<video id>.html` + `.js` are animated scenes that follow a lesson's video. Add the two files and push; the build
publishes them at `/visuals/<id>/` and marks the lesson. See `visuals/README.md`. Only `/visuals/*` may be framed, and only
by this site (`_headers`).

## Share images
`og/` holds the 1200×630 pictures shown when a page is shared (one for the site, one per book). After adding a book, run
`node tools/make_share_images.js` (needs Playwright) and commit `og/`. A book without a picture uses `og/site.jpg`.

## Addresses (no # anywhere)
`/` · `/book/<key>/` · `/book/<key>/2/` (a book's second explanation) · `/search/?q=` · `/mine/`.
`tools/build_site.py` writes a real page for each address with its own title, description, canonical link and the lesson list
pre-rendered, plus `sitemap.xml` and `robots.txt` (search and «ما أتابعه» are noindex). Submit `sitemap.xml` in Search Console.

## Upload without GitHub
`python3 -I tools/build_site.py` then zip the *contents* of `_site/` and upload it in Cloudflare (Pages → Upload assets).

## Local preview
`python3 -I tools/build_site.py && cd _site && python3 -m http.server`, then open http://localhost:8000.
