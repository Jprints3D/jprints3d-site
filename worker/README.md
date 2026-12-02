# jprints3d-subscribe

Tiny Cloudflare Worker that stores email signups from [jprints3d.com](https://jprints3d.com) in a private D1 database. It has no secrets in source. Do not deploy until Jacob approves.

## Local development

```bash
npm install
npx wrangler d1 migrations apply jprints3d-subscribers --local
npm run dev
```

This serves the API at `http://127.0.0.1:8787`. From another terminal, serve the site and open it on localhost; with `signup.endpoint` left empty, the form posts here automatically.

```bash
# new signup
curl -sS -X POST http://127.0.0.1:8787/subscribe \
  -H 'Content-Type: application/json' \
  -d '{"email":"Test@Example.com","hp":""}'

# duplicate (same address, different casing) → status "exists"
curl -sS -X POST http://127.0.0.1:8787/subscribe \
  -H 'Content-Type: application/json' \
  -d '{"email":"test@example.com","hp":""}'
```

`GET /export` is disabled until `EXPORT_TOKEN` is set (`npx wrangler secret put EXPORT_TOKEN`, or a local `.dev.vars` file that is gitignored).

## Deploy (after approval only)

Use the Cloudflare account that owns `jprints3d.com` (`jkj3dp@gmail.com`).

1. `npx wrangler login`
2. `npx wrangler d1 create jprints3d-subscribers` and paste the `database_id` into `wrangler.toml` (replace `REPLACE_AFTER_CREATE`).
3. `npx wrangler d1 migrations apply jprints3d-subscribers --remote`
4. Optional: `npx wrangler secret put EXPORT_TOKEN`
5. `npx wrangler deploy` — this gives a `*.workers.dev` URL. No DNS change.
6. Set `signup.endpoint` in `../js/config.js` to `https://jprints3d-subscribe.<subdomain>.workers.dev/subscribe`, bump `?v=`, and push the site.

For a custom hostname, add a **new** proxied `CNAME` for `api.jprints3d.com` pointing at the workers.dev hostname, add a Worker route `api.jprints3d.com/*`, and use `https://api.jprints3d.com/subscribe`. Do not orange-cloud the GitHub Pages apex or `www` records.

Full notes live in the [root README](../README.md#email-list-signup).
