# jprints3d.com

A free, static links page for **Jprints3D** (Jacob Jahangiri). It replaces the paid Beacons page at [beacons.ai/jprints](https://beacons.ai/jprints).

This is a links site, not a store or blog. Host it on GitHub Pages from the `Jprints3D/jprints3d-site` repo, with the domain already registered at Cloudflare. Do not buy the domain again. Do not use `jprint3d.com` (no *s*) — that is a different, unrelated store.

## Edit links

All visible content lives in **`js/config.js`**. Change that file, then bump the cache-busting query (see below). You should not need to edit the HTML layout to:

- add, remove, or reorder a sponsor or affiliate
- change a URL or discount code
- hide or show the Vote button, the shop, or an Apps & sites card
- add a featured YouTube Short

Useful flags inside `window.SITE`:

| Flag | What it does |
|---|---|
| `vote.enabled` | Hide the Vote card immediately. It also hides automatically after `vote.hideAfter` (`2027-01-14`, end of day in America/Los_Angeles). |
| `vote.countdownEnabled` / `vote.voteDeadline` / `vote.finalDayHours` | Live countdown on the Vote card. After `voteDeadline`, a final-day timer of `finalDayHours` (24) runs, then the card hides. |
| `shop.enabled` | Show the Shop button and product cards. Keep this `false` until the J Prints storefront is public (it was still “Opening soon” when this draft was built). |
| `appsAndSites.heading` / `appsAndSites.items` | Section title and the list of app/site cards. Heading defaults to “My apps & sites” (rendered in the existing small caps style). Reorder or hide a card by editing this list. |
| `appsAndSites.items` Levelwise (`id: "levelwise"`) | Apple devices (iPhone, iPad, and Mac) open `iosUrl` (App Store). Android opens `androidUrl` (Google Play) once that field is set; leave it empty until the Android app launches, and Android will use `webUrl` (`https://levelwiseapp.com/`) like other non-Apple devices (Windows, Linux, ChromeOS, etc.). The card’s default href is `webUrl` so crawlers without JavaScript get the website. Set `enabled` to `false` to hide the card. |
| `appsAndSites.items` site cards | A website card needs `label`, `url`, and usually `subtitle`, `logo`, and `cta` (defaults to “Website”). 3DRanked is included with its official mark and links to `https://3dranked.com/`. |
| `signup.enabled` / `signup.endpoint` | Email list form, after the Discord / Work with me buttons and before Affiliates. Submissions go to the Worker in `worker/`. Leave `endpoint` empty until that Worker is deployed; on localhost an empty value falls back to `http://127.0.0.1:8787/subscribe`. Heading, subtitle, button, and messages are also in this block. |
| `affiliates` item `enabled` / `url` | ELEGOO is listed but hidden until a real official or affiliate URL is added. Do not invent one. |
| `featuredShort.enabled` + `url` | Optional “Latest Short” card. Leave off until there is a URL. |
| `links[].code` | Shows a copy-to-clipboard chip next to a partner link when a discount code is set. |
| `analytics.cloudflareToken` | Optional. Paste a Cloudflare Web Analytics token after launch. |

Affiliate tracking parameters should be left intact when you edit a partner URL.

Copy on this site should stay short and warm. Do not call Jacob a designer or modeler. Do not add follower or view counts.

## Follower counts

The total near the top and the count on each major-platform button come from `data/followers.json`. A GitHub Actions workflow (`.github/workflows/update-followers.yml`) refreshes it once a day (about 5:23 AM PST / 6:23 AM PDT) by running `scripts/update-followers.mjs`, and commits only when a number changed. It also re-stamps each platform weekly so the page knows the data is still fresh. You can run it any time from the repo's **Actions** tab.

- Counts are public numbers read from each profile page. Instagram and YouTube round their public numbers, so those two are approximate.
- If a platform can't be read, its last good number is kept. Each platform records `verified` (last successful read, re-stamped at most weekly). If a platform is not verified for 14 days the page hides it instead of showing a stale number.
- Settings are in `js/config.js` under `followers` (turn it off, hide the total, hide platforms below a minimum count, change the staleness window).
- Optional: add a repo secret named `X_BEARER_TOKEN` to read X through the official API instead of the public page.
- Never edit the numbers by hand unless you have checked them. The handles the script reads are listed at the top of `scripts/update-followers.mjs`.

## Cache-busting (`?v=`)

Every stylesheet and script is loaded with a `?v=` query, for example `styles.css?v=20261130a`. After you change `js/config.js`, `js/render.js`, or `styles.css`, bump that value in:

- `index.html`
- `media-kit/index.html`
- `404.html` (styles only)

If you skip this, GitHub Pages or a browser cache may keep showing the old page.

## Local preview

From this folder, with no build step:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080/](http://localhost:8080/). The media kit is at `/media-kit/`.

To try the email signup locally, also run the Worker from `worker/`:

```bash
cd worker
npm install
npx wrangler d1 migrations apply jprints3d-subscribers --local
npm run dev
```

That serves `POST /subscribe` at [http://127.0.0.1:8787/subscribe](http://127.0.0.1:8787/subscribe). With `signup.endpoint` left empty, the page on localhost uses that address automatically.

## What is included

Layout order: profile → follower total → social icons (YouTube, TikTok, Instagram, X, Threads, Facebook) → Vote → optional Short → large follow buttons for YouTube, TikTok, Instagram and Facebook (sorted by follower count) → shop/products (when enabled) → Discord, Work with me (media kit) → email signup → Affiliates → My apps & sites (Levelwise, then 3DRanked) → footer.

X (`@Jprints3D`) and Threads (`@jprints3dyt`) are on this site even though they were missing from Beacons. The shop button is wired in config but hidden until the store is public. Follower-count pills, Beacons Subscribe, and Beacons branding are intentionally omitted.

The footer has a discreet note that helmets and props are inspired fan works and are not officially licensed, plus an affiliate disclosure.


## Email list signup

The form on the links page collects addresses only. It does not use Mailchimp, Beehiiv, or any other email service. GitHub Pages cannot store submissions, and emails must never be committed to this public repo.

The Worker in `worker/` accepts `POST /subscribe` with JSON `{ "email", "hp" }`, normalizes the address (trim + lowercase), skips duplicates, and stores new ones in a private Cloudflare D1 database (`subscribers`: unique `email`, `created_at`, `source`). A filled honeypot field (`hp`) is treated as a bot and gets a fake success without being stored. There is a simple per-IP rate limit (8 requests / 10 minutes, best-effort in the Worker isolate). CORS allows only `https://jprints3d.com`, `https://www.jprints3d.com`, and localhost.

Optional: `GET /export` returns a CSV (`email,created_at,source`). It stays disabled until Jacob sets a secret `EXPORT_TOKEN` (`npx wrangler secret put EXPORT_TOKEN`). Call it with `Authorization: Bearer <token>` or `?token=`. Do not put that token in the repo or in `wrangler.toml`.

### Deploy the Worker (only after Jacob approves)

Do not run these steps until Jacob has approved creating the D1 database, deploying the Worker, and pushing the site. Use the Cloudflare account that already owns `jprints3d.com` (`jkj3dp@gmail.com`), not a different Cloudflare login.

1. Sign in to that account:

   ```bash
   cd worker
   npm install
   npx wrangler login
   ```

2. Create the D1 database and paste the returned `database_id` over `REPLACE_AFTER_CREATE` in `worker/wrangler.toml`:

   ```bash
   npx wrangler d1 create jprints3d-subscribers
   ```

3. Apply the schema to the remote database:

   ```bash
   npx wrangler d1 migrations apply jprints3d-subscribers --remote
   ```

4. Optional, for CSV export later:

   ```bash
   npx wrangler secret put EXPORT_TOKEN
   ```

5. Deploy the Worker. This publishes a `*.workers.dev` URL and does not change DNS:

   ```bash
   npx wrangler deploy
   ```

   Example URL: `https://jprints3d-subscribe.<subdomain>.workers.dev/subscribe`.

6. Set `signup.endpoint` in `js/config.js` to that URL, bump the `?v=` query on the HTML pages, then push the site to `main` so GitHub Pages updates.

7. Optional custom hostname (only if Jacob also approves a DNS change). Do **not** orange-cloud the apex or `www` records. Those stay DNS-only so GitHub Pages can keep its TLS certificate. Instead, add a separate subdomain:

   - Cloudflare DNS, proxied (orange cloud): `CNAME api` → `jprints3d-subscribe.<subdomain>.workers.dev`
   - Worker route: `api.jprints3d.com/*`
   - Then set `signup.endpoint` to `https://api.jprints3d.com/subscribe`

   A route on `jprints3d.com/api/*` would require proxying the GitHub Pages apex and should be avoided.

To download the list after a token is set:

```bash
curl -fsS -H "Authorization: Bearer $EXPORT_TOKEN" \
  https://jprints3d-subscribe.<subdomain>.workers.dev/export -o subscribers.csv
```

## Deploy (GitHub Pages + Cloudflare)

This draft does not create the GitHub repo or change DNS. When Jacob is ready:

1. Confirm the GitHub username is `Jprints3D`. Create a **public** repo `Jprints3D/jprints3d-site` and push this folder (including the root `CNAME` file, which already contains `jprints3d.com`).
2. In the repo: **Settings → Pages**. Source: `main` branch, `/` (root). Custom domain: `jprints3d.com`. Enable **Enforce HTTPS** once DNS checks pass.
3. In the existing Cloudflare DNS zone for `jprints3d.com` (already on Cloudflare nameservers — do not change nameservers), add these records as **DNS only (grey cloud)**, not proxied:

   - Four A records on `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Optional AAAA on `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - CNAME `www` → `jprints3d.github.io` (lowercase; confirm the username first)

   Do not orange-cloud these records. GitHub needs to issue and renew the Pages TLS certificate.

4. After HTTPS is green, add Cloudflare Web Analytics (free JS snippet, or set `analytics.cloudflareToken`).

Full inventory, color tokens, and DNS notes are in `BUILD_BRIEF.md`.

## After launch

Remind Jacob (do not do this unless asked):

1. Point the X and Threads bio / link-in-bio URLs to `https://jprints3d.com`.
2. Flip `shop.enabled` to `true` and add live product URLs and photos when J Prints is public.
3. Add an ELEGOO URL in `affiliates` when he has an official or affiliate link.
4. Decide whether to keep Beacons as a temporary redirect, then cancel it later.

## License notes

The official **Download on the App Store** badge is Apple’s artwork and must stay unmodified. The JP monogram and partner thumbnails are included so the site does not hotlink Beacons.
