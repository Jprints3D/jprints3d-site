/**
 * Email list signup for jprints3d.com.
 * POST /subscribe  { email, hp?, source? }
 * GET  /export     Authorization: Bearer <EXPORT_TOKEN>
 *
 * Emails are stored in Cloudflare D1. This file has no secrets.
 */

const PRODUCTION_ORIGINS = new Set([
  "https://jprints3d.com",
  "https://www.jprints3d.com"
]);

const LOCAL_ORIGIN = /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i;

const EMAIL_RE = /^[a-z0-9._%+\-]+@[a-z0-9.-]+\.[a-z]{2,}$/i;
const MAX_EMAIL_LENGTH = 254;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 8;

const rateLimit = new Map();

const MESSAGES = {
  new: "You're in! Thanks for joining.",
  exists: "You're already on the list.",
  invalid: "Please enter a valid email address.",
  rate: "Please try again in a few minutes.",
  error: "Something went wrong. Please try again."
};

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowOrigin = corsOrigin(origin);
    const url = new URL(request.url);
    const path = normalizePath(url.pathname);

    if (request.method === "OPTIONS") {
      return preflight(allowOrigin, request);
    }

    try {
      if (path === "/subscribe" && request.method === "POST") {
        return withCors(await handleSubscribe(request, env), allowOrigin);
      }
      if (path === "/export" && request.method === "GET") {
        return handleExport(request, env);
      }
      if ((path === "/subscribe" || path === "/export") && request.method !== "POST" && request.method !== "GET") {
        return withCors(json({ ok: false, error: "method_not_allowed" }, 405), allowOrigin);
      }
      return withCors(json({ ok: false, error: "not_found" }, 404), allowOrigin);
    } catch (err) {
      return withCors(
        json({ ok: false, error: "server_error", message: MESSAGES.error }, 500),
        allowOrigin
      );
    }
  }
};

function normalizePath(pathname) {
  let path = pathname.replace(/\/+$/, "") || "/";
  if (path.startsWith("/api/")) path = path.slice(4);
  return path || "/";
}

function corsOrigin(origin) {
  if (!origin) return "";
  if (PRODUCTION_ORIGINS.has(origin)) return origin;
  if (LOCAL_ORIGIN.test(origin)) return origin;
  return "";
}

function corsHeaders(allowOrigin) {
  const headers = {
    Vary: "Origin",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400"
  };
  if (allowOrigin) {
    headers["Access-Control-Allow-Origin"] = allowOrigin;
  }
  return headers;
}

function preflight(allowOrigin, request) {
  const headers = corsHeaders(allowOrigin);
  if (!allowOrigin && request.headers.get("Origin")) {
    return new Response(null, { status: 204, headers: { Vary: "Origin" } });
  }
  return new Response(null, { status: 204, headers });
}

function withCors(response, allowOrigin) {
  const headers = corsHeaders(allowOrigin);
  const next = new Response(response.body, response);
  for (const [key, value] of Object.entries(headers)) {
    next.headers.set(key, value);
  }
  return next;
}

function json(body, status) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

async function handleSubscribe(request, env) {
  if (!env || !env.DB) {
    return json({ ok: false, error: "server_error", message: MESSAGES.error }, 500);
  }

  const ip = clientIp(request);
  if (isRateLimited(ip)) {
    return json({ ok: false, error: "rate_limit", message: MESSAGES.rate }, 429);
  }

  let payload = {};
  const contentType = request.headers.get("Content-Type") || "";
  try {
    if (contentType.includes("application/json")) {
      payload = await request.json();
    } else {
      const text = await request.text();
      payload = text ? JSON.parse(text) : {};
    }
  } catch (err) {
    return json({ ok: false, error: "invalid_email", message: MESSAGES.invalid }, 400);
  }

  if (payload && typeof payload.hp === "string" && payload.hp.trim() !== "") {
    return json({ ok: true, status: "new", message: MESSAGES.new });
  }

  const email = normalizeEmail(payload && payload.email);
  if (!email) {
    return json({ ok: false, error: "invalid_email", message: MESSAGES.invalid }, 400);
  }

  const source = normalizeSource(payload && payload.source);

  try {
    await env.DB.prepare(
      "INSERT INTO subscribers (email, created_at, source) VALUES (?, ?, ?)"
    )
      .bind(email, new Date().toISOString(), source)
      .run();
    return json({ ok: true, status: "new", message: MESSAGES.new });
  } catch (err) {
    if (isUniqueViolation(err)) {
      return json({ ok: true, status: "exists", message: MESSAGES.exists });
    }
    return json({ ok: false, error: "server_error", message: MESSAGES.error }, 500);
  }
}

async function handleExport(request, env) {
  const token = (env && env.EXPORT_TOKEN) || "";
  if (!token) {
    return json({ ok: false, error: "not_found" }, 404);
  }
  const provided = exportToken(request);
  if (!provided || !timingSafeEqual(provided, token)) {
    return json({ ok: false, error: "unauthorized" }, 401);
  }
  if (!env.DB) {
    return json({ ok: false, error: "server_error", message: MESSAGES.error }, 500);
  }

  const result = await env.DB.prepare(
    "SELECT email, created_at, source FROM subscribers ORDER BY created_at ASC"
  ).all();
  const rows = (result && result.results) || [];
  const lines = ["email,created_at,source"];
  for (const row of rows) {
    lines.push(
      [csvField(row.email), csvField(row.created_at), csvField(row.source)].join(",")
    );
  }
  const body = lines.join("\r\n") + "\r\n";
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="jprints3d-subscribers.csv"',
      "Cache-Control": "no-store"
    }
  });
}

function exportToken(request) {
  const header = request.headers.get("Authorization") || "";
  const match = header.match(/^Bearer\s+(.+)$/i);
  if (match) return match[1].trim();
  return new URL(request.url).searchParams.get("token") || "";
}

function normalizeEmail(value) {
  if (typeof value !== "string") return "";
  const email = value.trim().toLowerCase();
  if (!email || email.length > MAX_EMAIL_LENGTH) return "";
  if (email.includes("..") || email.startsWith(".") || email.endsWith(".")) return "";
  if (!EMAIL_RE.test(email)) return "";
  return email;
}

function normalizeSource(value) {
  if (typeof value !== "string") return "jprints3d.com";
  const source = value.trim().slice(0, 64);
  if (!source || !/^[a-z0-9][a-z0-9._\-]*$/i.test(source)) return "jprints3d.com";
  return source;
}

function clientIp(request) {
  return (
    request.headers.get("CF-Connecting-IP") ||
    (request.headers.get("X-Forwarded-For") || "").split(",")[0].trim() ||
    "unknown"
  );
}

function isRateLimited(ip) {
  const now = Date.now();
  const bucket = rateLimit.get(ip) || [];
  const fresh = bucket.filter(function (t) {
    return now - t < RATE_WINDOW_MS;
  });
  if (fresh.length >= RATE_MAX) {
    rateLimit.set(ip, fresh);
    return true;
  }
  fresh.push(now);
  rateLimit.set(ip, fresh);
  if (rateLimit.size > 2000) pruneRateLimit(now);
  return false;
}

function pruneRateLimit(now) {
  for (const [key, times] of rateLimit) {
    const fresh = times.filter(function (t) {
      return now - t < RATE_WINDOW_MS;
    });
    if (!fresh.length) rateLimit.delete(key);
    else rateLimit.set(key, fresh);
  }
}

function isUniqueViolation(err) {
  const parts = [];
  let current = err;
  for (let i = 0; i < 4 && current; i++) {
    if (current.message) parts.push(String(current.message));
    if (current.code != null) parts.push(String(current.code));
    current = current.cause;
  }
  const text = parts.join(" ");
  return /UNIQUE constraint failed/i.test(text) || /\b2067\b/.test(text) || /\b19\b/.test(text) && /constraint/i.test(text);
}

function csvField(value) {
  const text = value == null ? "" : String(value);
  if (/[",\r\n]/.test(text)) return '"' + text.replace(/"/g, '""') + '"';
  return text;
}

function timingSafeEqual(a, b) {
  const encoder = new TextEncoder();
  const left = encoder.encode(a);
  const right = encoder.encode(b);
  if (left.length !== right.length) {
    let dummy = 0;
    for (let i = 0; i < left.length; i++) dummy |= left[i];
    return false;
  }
  let diff = 0;
  for (let i = 0; i < left.length; i++) diff |= left[i] ^ right[i];
  return diff === 0;
}
