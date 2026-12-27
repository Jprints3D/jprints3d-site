#!/usr/bin/env node
/* Refreshes data/followers.json from public profile pages (no API keys needed).
 *
 * Runs daily from .github/workflows/update-followers.yml. Run it by hand with:
 *   node scripts/update-followers.mjs
 *
 * Rules:
 * - A platform's count is only changed when a fresh, plausible number is read.
 * - `asOf` is the date the count last changed. `verified` is the date it was last
 *   read successfully; it is bumped at most weekly so quiet days make no commit.
 * - A failed read never invents a number and never writes to the file. If a
 *   platform is not verified for `followers.maxAgeDays` (config.js) days, the
 *   page hides it instead of showing an old number.
 *
 * Handles live in PLATFORMS below. Keep them in step with js/config.js socials.
 */
import { readFile, writeFile, mkdir, appendFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DATA_FILE = resolve(ROOT, "data/followers.json");
const HEARTBEAT_DAYS = 7;
const FORCE = process.env.FORCE === "1";

const BROWSER =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";
const CRAWLERS = [
  "facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)",
  "Twitterbot/1.0",
  "Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)",
  "WhatsApp/2.23.20.0",
  "LinkedInBot/1.0 (compatible; Mozilla/5.0; Apache-HttpClient +http://www.linkedin.com)",
  "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
];

/** "9.13K" -> 9130, "12,335" -> 12335, "1.2M" -> 1200000 */
export function parseAbbrev(text) {
  const m = String(text).replace(/,/g, "").trim().match(/^([\d.]+)\s*([KMB]?)$/i);
  if (!m) return null;
  const mult = { "": 1, K: 1e3, M: 1e6, B: 1e9 }[m[2].toUpperCase()];
  const n = Math.round(parseFloat(m[1]) * mult);
  return Number.isFinite(n) ? n : null;
}

async function get(url, ua, extraHeaders = {}) {
  const res = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(25000),
    headers: { "user-agent": ua, "accept-language": "en-US,en;q=0.9", ...extraHeaders }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

async function tryAgents(url, agents, parse, headers) {
  const errors = [];
  for (const ua of agents) {
    try {
      const html = await get(url, ua, headers);
      const n = parse(html);
      if (n != null) return n;
      const title = (html.match(/<title[^>]*>([^<]{0,60})/i) || [])[1] || "no title";
      errors.push(`no count in page (${html.length} bytes, title "${title.trim()}")`);
    } catch (e) {
      errors.push(e.message);
    }
  }
  throw new Error(errors.join("; "));
}


/** Profile embed JSON for @jprints3dyt contains an exact followers_count.
 *  The profile og:description only has Instagram's rounded public number ("11K"). */
export function parseInstagramEmbed(html) {
  const text = String(html);
  const key = "followers_count";
  let from = 0;
  while (from < text.length) {
    const i = text.indexOf(key, from);
    if (i < 0) return null;
    const before = text.slice(Math.max(0, i - 1200), i);
    const after = text.slice(i, i + 48);
    const n = after.match(/followers_count[^0-9]{1,8}(\d+)/);
    if (n && before.includes("jprints3dyt")) return Number(n[1]);
    from = i + key.length;
  }
  return null;
}

async function fetchInstagram() {
  const errors = [];
  try {
    return await tryAgents("https://www.instagram.com/jprints3dyt/", CRAWLERS, (html) => {
      const m = html.match(/og:description" content="([\d.,]+[KMB]?) Followers/i);
      return m ? parseAbbrev(m[1]) : null;
    });
  } catch (e) {
    errors.push("profile: " + e.message);
  }
  try {
    return await tryAgents(
      "https://www.instagram.com/jprints3dyt/embed/",
      CRAWLERS,
      parseInstagramEmbed
    );
  } catch (e) {
    errors.push("embed: " + e.message);
  }
  const endpoint = process.env.INSTAGRAM_COUNT_URL;
  if (endpoint) {
    try {
      const res = await fetch(endpoint, {
        signal: AbortSignal.timeout(25000),
        headers: { accept: "application/json" }
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const json = await res.json();
      const count = Number(json && json.count);
      if (json && json.username === "jprints3dyt" && Number.isFinite(count) && count > 0) return count;
      throw new Error("response had no jprints3dyt count");
    } catch (e) {
      errors.push("worker: " + e.message);
    }
  }
  throw new Error(errors.join("; "));
}

const PLATFORMS = {
  youtube: {
    label: "subscribers",
    source: "YouTube channel page (public subscriber count, rounded by YouTube to 3 digits)",
    fetch: () =>
      tryAgents(
        "https://www.youtube.com/@Jprints3d",
        [BROWSER],
        (html) => {
          const m = html.match(/"content":"([\d.,]+[KMB]?) subscribers"/);
          if (m) return parseAbbrev(m[1]);
          // YouTube moved the count into an accessibility label, e.g. "9.36 thousand subscribers, 227 videos".
          const n = html.match(/"accessibilityLabel":"([\d.,]+)\s*(thousand|million|billion)?\s*subscribers/i);
          if (!n) return null;
          const suffix = { thousand: "K", million: "M", billion: "B" }[(n[2] || "").toLowerCase()] || "";
          return parseAbbrev(n[1] + suffix);
        },
        { cookie: "CONSENT=YES+1; SOCS=CAI" }
      )
  },
  tiktok: {
    label: "followers",
    source: "TikTok profile page (@jprints3dyt)",
    fetch: () =>
      tryAgents("https://www.tiktok.com/@jprints3dyt", [BROWSER], (html) => {
        if (!html.includes('"uniqueId":"jprints3dyt"')) return null;
        const m = html.match(/"followerCount":(\d+)/);
        return m ? Number(m[1]) : null;
      })
  },
  instagram: {
    label: "followers",
    source: "Instagram profile page og:description (@jprints3dyt; Instagram rounds the public number)",
    fetch: () => fetchInstagram()
  },
  facebook: {
    label: "followers",
    source: "Facebook page og:description (facebook.com/Jprints3D)",
    fetch: () =>
      tryAgents("https://www.facebook.com/Jprints3D/", CRAWLERS, (html) => {
        const m = html.match(/og:description" content="[^"]*?([\d.,]+[KMB]?) followers/i);
        return m ? parseAbbrev(m[1]) : null;
      })
  },
  x: {
    label: "followers",
    source: "X profile page (@Jprints3D); uses the X API instead when an X_BEARER_TOKEN secret is set",
    fetch: async () => {
      const token = process.env.X_BEARER_TOKEN;
      if (token) {
        const res = await fetch(
          "https://api.x.com/2/users/by/username/Jprints3D?user.fields=public_metrics",
          { headers: { authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(25000) }
        );
        if (!res.ok) throw new Error(`X API HTTP ${res.status}`);
        const json = await res.json();
        const n = json?.data?.public_metrics?.followers_count;
        if (typeof n !== "number") throw new Error("X API response had no followers_count");
        return n;
      }
      return tryAgents("https://x.com/Jprints3D", [BROWSER], (html) => {
        const m =
          html.match(/relationship_counts\\?":\{\\?"followers\\?":(\d+)/) ||
          html.match(/followers:(\d+),following:\d+/);
        return m ? Number(m[1]) : null;
      });
    }
  },
  threads: {
    label: "followers",
    source: "Threads profile page og:description (@jprints3dyt)",
    fetch: () =>
      tryAgents("https://www.threads.net/@jprints3dyt", CRAWLERS, (html) => {
        const m = html.match(/og:description" content="([\d.,]+[KMB]?) Followers/i);
        return m ? parseAbbrev(m[1]) : null;
      })
  }
};

function todayPT() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Los_Angeles",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date());
}

function daysBetween(a, b) {
  return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 86400000);
}

/** Reject numbers that look like a parse error (huge swing vs the last good value). */
function plausible(prev, next) {
  if (FORCE || prev == null || prev < 100) return true;
  return next >= prev * 0.6 && next <= prev * 3;
}

export async function run() {
  let data = { platforms: {} };
  try {
    data = JSON.parse(await readFile(DATA_FILE, "utf8"));
  } catch {
    /* first run */
  }
  data.platforms ||= {};
  delete data.lastChecked;
  const before = JSON.stringify(data);
  const today = todayPT();
  const lines = [];
  let failed = 0;

  for (const [key, def] of Object.entries(PLATFORMS)) {
    const rec = (data.platforms[key] ||= {});
    let count = null;
    let error = null;
    try {
      count = await def.fetch();
      if (!plausible(rec.count, count)) {
        error = `implausible value ${count} (was ${rec.count})`;
        count = null;
      }
    } catch (e) {
      error = e.message;
    }
    if (count == null) {
      failed += 1;
      lines.push(`${key}: FAILED, kept ${rec.count ?? "nothing"} verified ${rec.verified ?? "never"} (${error})`);
      continue;
    }
    rec.label = def.label;
    rec.source = def.source;
    if (rec.count !== count) {
      lines.push(`${key}: ${rec.count ?? "none"} -> ${count}`);
      rec.count = count;
      rec.asOf = today;
      rec.verified = today;
    } else if (!rec.verified || daysBetween(rec.verified, today) >= HEARTBEAT_DAYS) {
      lines.push(`${key}: ${count} (unchanged, re-verified)`);
      rec.verified = today;
    } else {
      lines.push(`${key}: ${count} (unchanged)`);
    }
    delete rec.failures;
  }

  const after = JSON.stringify(data);
  if (after !== before) {
    await mkdir(dirname(DATA_FILE), { recursive: true });
    await writeFile(DATA_FILE, JSON.stringify(data, null, 2) + "\n");
  }
  const summary = [`Follower refresh ${today}`, ...lines, after !== before ? "data/followers.json updated" : "no changes"].join("\n");
  console.log(summary);
  if (process.env.GITHUB_STEP_SUMMARY) {
    await appendFile(process.env.GITHUB_STEP_SUMMARY, "```\n" + summary + "\n```\n");
  }
  return { changed: after !== before, failed };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  run().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
