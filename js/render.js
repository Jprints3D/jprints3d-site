/* Renders the links page and media kit from window.SITE in js/config.js.
 * Bump ?v= on this file in the HTML after edits. */
(function () {
  "use strict";

  var site = window.SITE;
  var root = document.getElementById("app");
  if (!site || !root) return;

  var base = document.body.getAttribute("data-base") || "";
  var page = document.body.getAttribute("data-page") || "home";

  var ICONS = {
    youtube:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.54 3.6 12 3.6 12 3.6s-7.54 0-9.38.46A3.02 3.02 0 0 0 .5 6.2 31.8 31.8 0 0 0 0 12a31.8 31.8 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14C4.46 20.4 12 20.4 12 20.4s7.54 0 9.38-.46a3.02 3.02 0 0 0 2.12-2.14A31.8 31.8 0 0 0 24 12a31.8 31.8 0 0 0-.5-5.8zM9.75 15.57V8.43L15.84 12l-6.09 3.57z"/></svg>',
    tiktok:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8zm9.2 1.3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4zM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2a1.8 1.8 0 1 0 1.8 1.8A1.8 1.8 0 0 0 12 10.2z"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.24 3.25h3.31l-7.23 8.26 8.51 11.24h-6.59l-4.71-6.23-5.41 6.23H2.74l7.73-8.84L1.25 3.25h6.83l4.25 5.62 5.91-5.62zm-1.16 17.52h1.83L7.08 5.13H5.12l11.96 15.64z"/></svg>',
    threads:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>',
    facebook:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z"/></svg>',
    discord:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.6 5.3A16.8 16.8 0 0 0 14.5 4l-.2.4c1.5.4 2.9 1 4.2 1.8A13.7 13.7 0 0 0 6.3 6.2C7.6 5.4 9 4.8 10.5 4.4L10.3 4A16.5 16.5 0 0 0 5.4 5.3C2.5 9.4 1.8 13.4 2.1 17.3c1.9 1.4 3.8 2.3 5.6 2.8l.7-1.2a11 11 0 0 1-1.8-.8l.4-.3c3.4 1.6 7.1 1.6 10.4 0l.4.3c-.6.3-1.2.6-1.8.8l.7 1.2c1.8-.5 3.7-1.4 5.6-2.8.4-4.5-.7-8.5-3.7-12zm-9.4 9.3c-1 0-1.9-.9-1.9-2s.8-2 1.9-2 1.9.9 1.9 2-.8 2-1.9 2zm6.4 0c-1 0-1.9-.9-1.9-2s.8-2 1.9-2 1.9.9 1.9 2-.8 2-1.9 2z"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 2v.2l8 5.3 8-5.3V7H4zm16 10V9.5l-7.4 4.9a1 1 0 0 1-1.2 0L4 9.5V17h16z"/></svg>',
    briefcase:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M9 3h6a1 1 0 0 1 1 1v2h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4V4a1 1 0 0 1 1-1zm1 3h4V5h-4v1zM4 10v9h16v-9H4zm7 2h2v2h-2v-2z"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 4h6v6h-2V7.4l-7.3 7.3-1.4-1.4L16.6 6H14V4zM5 6h6v2H7v10h10v-4h2v6H5V6z"/></svg>',
    shop:
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4h10l1 4h2v2h-1.1l-1.6 9.2A2 2 0 0 1 15.3 21H8.7a2 2 0 0 1-2-1.8L5.1 10H4V8h2l1-4zm.4 6-.8 5h10.8l-.8-5H7.4zM9 4l-.5 4h7L15 4H9z"/></svg>'
  };

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function asset(path) {
    if (!path) return "";
    if (/^(https?:|data:|mailto:)/i.test(path)) return path;
    return base + path;
  }

  function isHttpUrl(url) {
    return /^(https?:)?\/\//i.test(url || "");
  }

  function isSafeUrl(url) {
    if (!url) return false;
    if (url.charAt(0) === "/" && url.charAt(1) !== "/") return true;
    return /^(https?:\/\/|mailto:)/i.test(url);
  }

  function attr(url) {
    return escapeHtml(url);
  }

  function linkAttrs(url) {
    if (!isSafeUrl(url)) return "";
    var extra = isHttpUrl(url)
      ? ' target="_blank" rel="noopener noreferrer"'
      : "";
    return ' href="' + attr(url) + '"' + extra;
  }

  function icon(name) {
    return ICONS[name] || ICONS.external;
  }

  function nowMs() {
    if (typeof window !== "undefined" && typeof window.__voteNow === "function") {
      var n = window.__voteNow();
      if (typeof n === "number" && isFinite(n)) return n;
    }
    return Date.now();
  }

  function todayInZone(timeZone, now) {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: timeZone || "America/Los_Angeles",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(now != null ? new Date(now) : new Date(nowMs()));
  }

  /* End of the optional final-day countdown: voteDeadline + finalDayHours. */
  function voteFinalDeadlineMs(vote) {
    if (!vote || !vote.voteDeadline) return NaN;
    var start = Date.parse(vote.voteDeadline);
    if (isNaN(start)) return NaN;
    var hours = vote.finalDayHours;
    if (hours == null || hours === "") hours = 24;
    hours = Number(hours);
    if (!isFinite(hours) || hours < 0) hours = 0;
    return start + hours * 3600000;
  }

  function isVoteVisible(vote, now) {
    if (!vote || !vote.enabled) return false;
    if (now == null) now = nowMs();
    /* When the live countdown is on, hide only after the final deadline so a
     * date-only hideAfter cannot drop the card early (for example at 00:00 UTC). */
    if (vote.countdownEnabled && vote.voteDeadline) {
      var end = voteFinalDeadlineMs(vote);
      if (!isNaN(end)) return now <= end;
    }
    if (vote.hideAfter) {
      var today = todayInZone(vote.hideAfterZone || "America/Los_Angeles", now);
      if (today > vote.hideAfter) return false;
    }
    return true;
  }

  function youtubeId(url) {
    if (!url) return null;
    var match = String(url).match(
      /(?:youtu\.be\/|v=|shorts\/|embed\/)([A-Za-z0-9_-]{11})/
    );
    return match ? match[1] : null;
  }

  function trimNumber(v) {
    return v % 1 === 0 ? String(v) : v.toFixed(1);
  }

  /* 12335 -> "12.3K", 9130 -> "9.1K", 53 -> "53". Rounds down so we never overstate. */
  function compact(n) {
    n = Math.floor(Number(n) || 0);
    if (n < 1000) return String(n);
    if (n < 1000000) return trimNumber(Math.floor(n / 100) / 10) + "K";
    return trimNumber(Math.floor(n / 100000) / 10) + "M";
  }

  function daysBetween(fromIso, toIso) {
    var a = Date.parse(fromIso + "T00:00:00Z");
    var b = Date.parse(toIso + "T00:00:00Z");
    if (isNaN(a) || isNaN(b)) return Infinity;
    return Math.round((b - a) / 86400000);
  }

  /* Resolves to the parsed followers.json, or null when disabled, slow, or broken. */
  function loadFollowers() {
    var cfg = site.followers || {};
    if (!cfg.enabled || !cfg.dataUrl) return Promise.resolve(null);
    var controller = typeof AbortController === "function" ? new AbortController() : null;
    var timer = window.setTimeout(function () {
      if (controller) controller.abort();
    }, 2500);
    return fetch(base + cfg.dataUrl, {
      cache: "no-cache",
      signal: controller ? controller.signal : undefined
    })
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .catch(function () {
        return null;
      })
      .then(function (data) {
        window.clearTimeout(timer);
        return data;
      });
  }

  /* Returns { byIcon: {icon: {count,label}}, total } with only fresh, trusted counts. */
  function usableFollowers(data) {
    var cfg = site.followers || {};
    var out = { byIcon: {}, total: 0, shown: 0 };
    if (!data || !data.platforms) return out;
    var today = todayInZone("America/Los_Angeles");
    var maxAge = cfg.maxAgeDays == null ? 14 : cfg.maxAgeDays;
    var min = cfg.minCountToShow || 0;
    Object.keys(data.platforms).forEach(function (key) {
      var rec = data.platforms[key];
      if (!rec || typeof rec.count !== "number" || !isFinite(rec.count)) return;
      if (rec.count < 0) return;
      /* Hide anything the daily refresh has not been able to verify recently. */
      if (!rec.verified || daysBetween(rec.verified, today) > maxAge) return;
      /* Small counts still roll into the header total; minCountToShow only
         hides the number on that platform's follow button. */
      out.total += rec.count;
      out.shown += 1;
      if (rec.count < min) return;
      out.byIcon[key] = { count: rec.count, label: rec.label || "followers" };
    });
    return out;
  }

  function setSeo(voteOn) {
    var seo = site.seo || {};
    if (seo.title) document.title = seo.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc && seo.description) desc.setAttribute("content", seo.description);
  }

  function injectAnalytics() {
    var token = site.analytics && site.analytics.cloudflareToken;
    if (!token) return;
    var script = document.createElement("script");
    script.defer = true;
    script.src = "https://static.cloudflareinsights.com/beacon.min.js";
    script.setAttribute(
      "data-cf-beacon",
      JSON.stringify({ token: token })
    );
    document.head.appendChild(script);
  }

  function renderProfile(options) {
    options = options || {};
    var p = site.profile || {};
    var html =
      '<header class="profile">' +
      (p.avatar
        ? '<img class="avatar" src="' +
          attr(asset(p.avatar)) +
          '" alt="' +
          escapeHtml(p.avatarAlt || p.name || "Jprints3D logo") +
          '" width="120" height="120">'
        : "") +
      "<h1>" +
      escapeHtml(p.name || "Jprints3D") +
      "</h1>" +
      (p.bio && options.showBio !== false
        ? '<p class="bio">' + escapeHtml(p.bio) + "</p>"
        : "") +
      "</header>";
    return html;
  }

  function renderSocials() {
    var socials = site.socials || [];
    if (!socials.length) return "";
    var items = socials
      .filter(function (s) {
        return s && s.url && isSafeUrl(s.url);
      })
      .map(function (s) {
        var rel = isHttpUrl(s.url) ? ' rel="me noopener noreferrer"' : "";
        var href =
          ' href="' + attr(s.url) + '"' + (isHttpUrl(s.url) ? ' target="_blank"' : "");
        return (
          '<a class="social"' +
          href +
          rel +
          ' aria-label="' +
          escapeHtml(s.name) +
          '"><span class="social-icon">' +
          icon(s.icon) +
          "</span></a>"
        );
      })
      .join("");
    return '<nav class="socials" aria-label="Social profiles">' + items + "</nav>";
  }

  /* Major-platform buttons, sorted by a fresh count when one exists. */
  function renderPrimaryPlatforms(followers) {
    var counts = (followers && followers.byIcon) || {};
    var items = (site.primary || [])
      .filter(function (item) {
        return item && item.url && isSafeUrl(item.url);
      })
      .map(function (item, index) {
        var rec = item.icon ? counts[item.icon] : null;
        var copy = {
          label: item.label,
          url: item.url,
          icon: item.icon,
          _count: rec && typeof rec.count === "number" ? rec.count : -1,
          _index: index
        };
        if (copy._count >= 0) {
          copy._display = compact(copy._count);
          copy._full = copy._display + " " + (rec.label || "followers");
        }
        return copy;
      });
    items.sort(function (a, b) {
      if (b._count !== a._count) return b._count - a._count;
      return a._index - b._index;
    });
    return items
      .map(function (item) {
        var name = item.icon || "";
        var safe = /^(youtube|tiktok|instagram|facebook)$/.test(name) ? name : "";
        var classes = "btn btn-platform" + (safe ? " btn-platform-" + safe : "");
        var countHtml = item._display
          ? '<span class="btn-count">' + escapeHtml(item._display) + "</span>"
          : "";
        var ic = item.icon
          ? '<span class="btn-icon">' + icon(item.icon) + "</span>"
          : "";
        var label = item.label || "";
        var aria = item._full ? label + ", " + item._full : label;
        return (
          '<a class="' +
          classes +
          '"' +
          linkAttrs(item.url) +
          ' aria-label="' +
          escapeHtml(aria) +
          '">' +
          ic +
          '<span class="btn-label">' +
          escapeHtml(label) +
          "</span>" +
          countHtml +
          "</a>"
        );
      })
      .join("");
  }

  function renderFollowersTotal(followers) {
    var cfg = site.followers || {};
    if (!followers || !followers.shown || cfg.showTotal === false) return "";
    return (
      '<p class="followers-total"><strong>' +
      escapeHtml(compact(followers.total)) +
      "+</strong> " +
      escapeHtml(cfg.totalLabel || "followers") +
      "</p>"
    );
  }

  function renderVote(voteOn) {
    var vote = site.vote || {};
    if (!voteOn) return "";
    var title = vote.title || "2026 3D Printing Industry Awards";
    var subtitle = vote.subtitle || "Nominee: Emerging Content Creator of the Year";
    var cta = vote.cta || "Vote";
    return (
      '<a class="card card-vote"' +
      linkAttrs(vote.url) +
      ">" +
      (vote.image
        ? '<img class="thumb thumb-light" src="' +
          attr(asset(vote.image)) +
          '" alt="' +
          escapeHtml(vote.imageAlt || "3D Printing Industry") +
          '" width="64" height="64">'
        : "") +
      '<span class="card-copy">' +
      '<span class="card-title">' +
      escapeHtml(title) +
      '</span><span class="card-sub">' +
      escapeHtml(subtitle) +
      "</span>" +
      renderVoteCountdown(vote) +
      "</span>" +
      (cta
        ? '<span class="vote-cta">' + escapeHtml(cta) + "</span>"
        : "") +
      "</a>"
    );
  }

  function renderVoteCountdown(vote) {
    if (!vote || !vote.countdownEnabled || !vote.voteDeadline) return "";
    if (isNaN(Date.parse(vote.voteDeadline))) return "";
    return (
      '<span class="vote-countdown" data-deadline="' +
      escapeHtml(vote.voteDeadline) +
      '" aria-live="polite"></span>'
    );
  }

  function formatVoteRemaining(ms, withSeconds) {
    var total = Math.max(0, Math.floor(ms / 1000));
    var days = Math.floor(total / 86400);
    var hours = Math.floor((total % 86400) / 3600);
    var mins = Math.floor((total % 3600) / 60);
    var secs = total % 60;
    var parts = [];
    if (days > 0) parts.push(days + "d");
    if (days > 0 || hours > 0) parts.push(hours + "h");
    parts.push(mins + "m");
    if (withSeconds || (days === 0 && hours === 0)) parts.push(secs + "s");
    return parts.join(" ");
  }

  function voteCountdownPhase(vote, now) {
    if (!vote || !vote.countdownEnabled || !vote.voteDeadline) return null;
    var first = Date.parse(vote.voteDeadline);
    if (isNaN(first)) return null;
    if (now == null) now = nowMs();
    var finalEnd = voteFinalDeadlineMs(vote);
    if (now <= first) {
      return {
        phase: "main",
        text: "Voting closes in " + formatVoteRemaining(first - now, false)
      };
    }
    if (now <= finalEnd) {
      return {
        phase: "final",
        text: "Final day to vote: " + formatVoteRemaining(finalEnd - now, true) + " left"
      };
    }
    return { phase: "closed", text: "Voting closed", closed: true };
  }

  var voteCountdownTimer = 0;

  function startVoteCountdown() {
    if (voteCountdownTimer) {
      window.clearInterval(voteCountdownTimer);
      voteCountdownTimer = 0;
    }
    var el = root.querySelector(".vote-countdown");
    if (!el) return;
    var vote = site.vote || {};
    function tick() {
      var phase = voteCountdownPhase(vote, nowMs());
      if (!phase) {
        if (el.parentNode) el.parentNode.removeChild(el);
        window.clearInterval(voteCountdownTimer);
        voteCountdownTimer = 0;
        return;
      }
      el.textContent = phase.text;
      if (phase.closed) {
        window.clearInterval(voteCountdownTimer);
        voteCountdownTimer = 0;
      }
    }
    tick();
    voteCountdownTimer = window.setInterval(tick, 1000);
  }

  function renderFeaturedShort() {
    var short = site.featuredShort || {};
    if (!short.enabled || !short.url || !isSafeUrl(short.url)) return "";
    var id = youtubeId(short.url);
    var thumb = id
      ? "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"
      : "";
    return (
      '<a class="card card-short"' +
      linkAttrs(short.url) +
      ">" +
      (thumb
        ? '<img src="' +
          attr(thumb) +
          '" alt="" width="160" height="90">'
        : "") +
      '<span class="card-copy"><span class="card-title">' +
      escapeHtml(short.label || "Latest Short") +
      "</span></span></a>"
    );
  }

  function renderButton(item, className) {
    if (!item || !item.url || !isSafeUrl(item.url)) return "";
    var classes = "btn " + (className || "btn-quiet");
    var sub = item.subtitle
      ? '<span class="btn-sub">' + escapeHtml(item.subtitle) + "</span>"
      : "";
    var ic = item.icon
      ? '<span class="btn-icon">' + icon(item.icon) + "</span>"
      : "";
    return (
      "<a class=\"" +
      classes +
      '"' +
      linkAttrs(item.url) +
      ">" +
      ic +
      '<span class="btn-text"><span class="btn-label">' +
      escapeHtml(item.label || item.title || "") +
      "</span>" +
      sub +
      "</span></a>"
    );
  }

  function renderLinkRow(item, className) {
    if (!item || item.enabled === false || !item.url || !isSafeUrl(item.url)) {
      return "";
    }
    var sub = item.subtitle
      ? '<span class="btn-sub">' + escapeHtml(item.subtitle) + "</span>"
      : "";
    var tile = item.imageTile === "light" || item.imageTile === "dark" ? item.imageTile : "";
    var thumbClass = "thumb" + (tile ? " thumb-" + tile : "");
    var thumb = item.image
      ? '<img class="' +
        thumbClass +
        '" src="' +
        attr(asset(item.image)) +
        '" alt="' +
        escapeHtml(item.imageAlt || "") +
        '" width="64" height="64">'
      : item.icon
        ? '<span class="btn-icon">' + icon(item.icon) + "</span>"
        : "";
    var link =
      '<a class="btn ' +
      (className || "btn-quiet") +
      '"' +
      linkAttrs(item.url) +
      ">" +
      thumb +
      '<span class="btn-text"><span class="btn-label">' +
      escapeHtml(item.title || item.label || "") +
      "</span>" +
      sub +
      "</span></a>";
    if (!item.code) return '<div class="link-row">' + link + "</div>";
    return (
      '<div class="link-row has-code">' +
      link +
      '<button type="button" class="code-btn" data-code="' +
      escapeHtml(item.code) +
      '" aria-label="Copy code ' +
      escapeHtml(item.code) +
      '"><span class="code-value">' +
      escapeHtml(item.code) +
      '</span><span class="code-state">Copy</span></button></div>'
    );
  }

  function renderShop() {
    var shop = site.shop || {};
    if (!shop.enabled) return "";
    var html = "";
    if (shop.url && isSafeUrl(shop.url)) {
      html +=
        '<a class="card card-shop"' +
        linkAttrs(shop.url) +
        ">" +
        (shop.image
          ? '<img class="shop-logo" src="' +
            attr(asset(shop.image)) +
            '" alt="' +
            escapeHtml(shop.imageAlt || "") +
            '" width="56" height="56">'
          : "") +
        '<span class="card-copy"><span class="shop-title">' +
        escapeHtml(shop.label || "Shop J Prints") +
        "</span>" +
        (shop.subtitle
          ? '<span class="shop-sub">' + escapeHtml(shop.subtitle) + "</span>"
          : "") +
        "</span>" +
        '<span class="shop-cta">' +
        escapeHtml(shop.ctaLabel || "Shop") +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.2 5.3 19.9 12l-6.7 6.7-1.4-1.4 4.3-4.3H4v-2h12.1l-4.3-4.3 1.4-1.4z"/></svg></span>' +
        "</a>";
    }
    var products = (shop.products || []).filter(function (p) {
      return p && p.name;
    });
    if (products.length) {
      html +=
        '<div class="products" aria-label="Featured products">' +
        products
          .map(function (p) {
            var href = p.url && isSafeUrl(p.url) ? p.url : shop.url;
            var inner =
              (p.image
                ? '<img src="' +
                  attr(asset(p.image)) +
                  '" alt="' +
                  escapeHtml(p.imageAlt || p.name) +
                  '">'
                : '<span class="product-placeholder" aria-hidden="true"></span>') +
              '<span class="product-name">' +
              escapeHtml(p.name) +
              "</span>" +
              (p.price
                ? '<span class="product-price">' + escapeHtml(p.price) + "</span>"
                : "");
            if (href && isSafeUrl(href)) {
              return "<a class=\"product\"" + linkAttrs(href) + ">" + inner + "</a>";
            }
            return '<div class="product">' + inner + "</div>";
          })
          .join("") +
        "</div>";
    }
    return html;
  }

  function appsAndSitesSection() {
    return site.appsAndSites || {};
  }

  function appsAndSitesItems() {
    var items = appsAndSitesSection().items;
    return Array.isArray(items) ? items : [];
  }

  function getItemById(id) {
    var items = appsAndSitesItems();
    var i;
    for (i = 0; i < items.length; i++) {
      if (items[i] && items[i].id === id) return items[i];
    }
    return null;
  }

  /* Levelwise lives in appsAndSites.items. Fall back to a leftover
   * site.levelwise object so older config still routes correctly. */
  function getLevelwise() {
    return getItemById("levelwise") || site.levelwise || {};
  }

  function levelwiseWebUrl(lw) {
    lw = lw || getLevelwise();
    var url = lw.webUrl || lw.siteUrl || "";
    return url && isSafeUrl(url) ? url : "";
  }

  function levelwiseIosUrl(lw) {
    lw = lw || getLevelwise();
    var url = lw.iosUrl || lw.appStoreUrl || "";
    return url && isSafeUrl(url) ? url : "";
  }

  function levelwiseAndroidUrl(lw) {
    lw = lw || getLevelwise();
    var url = lw.androidUrl || "";
    return url && isSafeUrl(url) ? url : "";
  }

  function isAppleDevice(nav) {
    nav = nav || (typeof navigator !== "undefined" ? navigator : {});
    var ua = nav.userAgent || "";
    var platform = nav.platform || "";
    if (/iPhone|iPad|iPod/i.test(ua) || /iPhone|iPad|iPod/i.test(platform)) {
      return true;
    }
    /* iPadOS 13+ may report as Mac with touch; macOS is also Apple. */
    if (/Macintosh|Mac OS X|MacIntel|MacPPC|Mac68K/i.test(ua) || /Mac/i.test(platform)) {
      return true;
    }
    return false;
  }

  function isAndroidDevice(nav) {
    nav = nav || (typeof navigator !== "undefined" ? navigator : {});
    return /Android/i.test(nav.userAgent || "");
  }

  function applyLevelwiseDestination() {
    var el = root.querySelector("a.btn-levelwise");
    if (!el) return;
    var lw = getLevelwise();
    var name = lw.label || "Levelwise";
    var href = levelwiseWebUrl(lw);
    var cta = "Website";
    var aria = name + " website";
    if (isAppleDevice() && levelwiseIosUrl(lw)) {
      href = levelwiseIosUrl(lw);
      cta = "App Store";
      aria = name + " on the App Store";
    } else if (isAndroidDevice() && levelwiseAndroidUrl(lw)) {
      href = levelwiseAndroidUrl(lw);
      cta = "Google Play";
      aria = name + " on Google Play";
    }
    if (lw.subtitle) aria += ". " + lw.subtitle;
    if (href) el.setAttribute("href", href);
    var pill = el.querySelector(".lw-cta");
    if (pill) pill.textContent = cta;
    el.setAttribute("aria-label", aria);
  }

  function renderLevelwiseCard(lw) {
    lw = lw || getLevelwise();
    if (!lw || lw.enabled === false) return "";
    /* Default href is the website so non-JS crawlers do not get the App Store. */
    var url = levelwiseWebUrl(lw);
    if (!url) return "";
    var name = lw.label || "Levelwise";
    var aria = name + " website" + (lw.subtitle ? ". " + lw.subtitle : "");
    var thumb = lw.logo
      ? '<img class="thumb thumb-levelwise" src="' +
        attr(asset(lw.logo)) +
        '" alt="' +
        escapeHtml(lw.logoAlt || name) +
        '" width="64" height="64">'
      : "";
    var sub = lw.subtitle
      ? '<span class="btn-sub">' + escapeHtml(lw.subtitle) + "</span>"
      : "";
    return (
      '<a class="btn btn-levelwise"' +
      linkAttrs(url) +
      ' aria-label="' +
      escapeHtml(aria) +
      '">' +
      thumb +
      '<span class="btn-text"><span class="btn-label">' +
      escapeHtml(name) +
      "</span>" +
      sub +
      '</span><span class="lw-cta">Website</span></a>'
    );
  }

  function cssToken(value) {
    var token = String(value || "")
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return token;
  }

  function renderSiteCard(item) {
    if (!item || item.enabled === false) return "";
    var url = item.url || item.webUrl || "";
    if (!url || !isSafeUrl(url)) return "";
    var name = item.label || "";
    if (!name) return "";
    var token = cssToken(item.id || name);
    var cta = item.cta || "Website";
    var aria = name + " website" + (item.subtitle ? ". " + item.subtitle : "");
    var thumbClass = "thumb";
    if (token) thumbClass += " thumb-" + token;
    if (item.logoTile === "light") thumbClass += " thumb-light";
    if (item.logoTile === "dark") thumbClass += " thumb-dark";
    var thumb = item.logo
      ? '<img class="' +
        thumbClass +
        '" src="' +
        attr(asset(item.logo)) +
        '" alt="' +
        escapeHtml(item.logoAlt || name) +
        '" width="64" height="64">'
      : "";
    var sub = item.subtitle
      ? '<span class="btn-sub">' + escapeHtml(item.subtitle) + "</span>"
      : "";
    var btnClass = "btn btn-site";
    if (token) btnClass += " btn-" + token;
    var ctaClass = "site-cta";
    if (token) ctaClass += " cta-" + token;
    return (
      '<a class="' +
      btnClass +
      '"' +
      linkAttrs(url) +
      ' aria-label="' +
      escapeHtml(aria) +
      '">' +
      thumb +
      '<span class="btn-text"><span class="btn-label">' +
      escapeHtml(name) +
      "</span>" +
      sub +
      '</span><span class="' +
      ctaClass +
      '">' +
      escapeHtml(cta) +
      "</span></a>"
    );
  }

  function renderAppsAndSites() {
    var section = appsAndSitesSection();
    var items = appsAndSitesItems();
    var cards = [];
    var i, item, card;
    if (!items.length && site.levelwise && site.levelwise.enabled !== false) {
      items = [site.levelwise];
    }
    for (i = 0; i < items.length; i++) {
      item = items[i];
      if (!item || item.enabled === false) continue;
      if (item.id === "levelwise" || (!item.id && item.iosUrl)) {
        card = renderLevelwiseCard(item);
      } else {
        card = renderSiteCard(item);
      }
      if (card) cards.push('<div class="link-row">' + card + "</div>");
    }
    if (!cards.length) return "";
    return (
      '<section class="section section-apps">' +
      "<h2>" +
      escapeHtml(section.heading || "My apps & sites") +
      "</h2>" +
      cards.join("") +
      "</section>"
    );
  }

  function renderSection(title, items, className) {
    var rows = (items || [])
      .map(function (item) {
        return renderLinkRow(item, className);
      })
      .filter(Boolean);
    if (!rows.length) return "";
    return (
      '<section class="section">' +
      (title ? "<h2>" + escapeHtml(title) + "</h2>" : "") +
      rows.join("") +
      "</section>"
    );
  }

  function renderFooter() {
    var footer = site.footer || {};
    return (
      '<footer class="footer">' +
      (footer.disclaimer
        ? "<p>" + escapeHtml(footer.disclaimer) + "</p>"
        : "") +
      (footer.affiliate
        ? "<p>" + escapeHtml(footer.affiliate) + "</p>"
        : "") +
      "</footer>"
    );
  }

  function signupEndpoint() {
    var cfg = site.signup || {};
    var endpoint = (cfg.endpoint || "").trim();
    if (endpoint) return endpoint;
    var host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") {
      return "http://127.0.0.1:8787/subscribe";
    }
    return "";
  }

  function isValidEmail(value) {
    if (!value) return false;
    var email = String(value).trim();
    if (email.length > 254) return false;
    return /^[a-z0-9._%+\-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email);
  }

  function renderSignup() {
    var cfg = site.signup || {};
    if (!cfg.enabled) return "";
    var heading = cfg.heading || "Join the list";
    var subtitle = cfg.subtitle || "New builds and drops, straight to your inbox";
    var button = cfg.buttonText || "Join";
    return (
      '<section class="section section-signup">' +
      "<h2>" +
      escapeHtml(heading) +
      "</h2>" +
      '<form class="card card-signup" data-signup-form novalidate>' +
      (subtitle
        ? '<p class="signup-lead">' + escapeHtml(subtitle) + "</p>"
        : "") +
      '<div class="signup-row">' +
      '<label class="sr-only" for="signup-email">Email address</label>' +
      '<input id="signup-email" class="signup-input" type="email" name="email" autocomplete="email" inputmode="email" enterkeyhint="send" required placeholder="you@email.com" maxlength="254" spellcheck="false" autocapitalize="none" aria-describedby="signup-status">' +
      '<button type="submit" class="signup-submit">' +
      escapeHtml(button) +
      "</button>" +
      "</div>" +
      '<div class="signup-hp" aria-hidden="true">' +
      '<label for="signup-hp">Leave this blank</label>' +
      '<input id="signup-hp" type="text" name="hp" value="" tabindex="-1" autocomplete="off">' +
      "</div>" +
      '<p class="signup-status" id="signup-status" role="status" aria-live="polite"></p>' +
      "</form>" +
      "</section>"
    );
  }

  function bindSignup() {
    var form = root.querySelector("[data-signup-form]");
    if (!form) return;
    var cfg = site.signup || {};
    var input = form.querySelector("#signup-email");
    var button = form.querySelector(".signup-submit");
    var status = form.querySelector("#signup-status");
    var honeypot = form.querySelector("input[name=\"hp\"]");
    var defaultLabel = button ? button.textContent : "Join";

    function setStatus(type, message) {
      if (!status) return;
      status.className = "signup-status" + (type ? " is-" + type : "");
      status.textContent = message || "";
      form.classList.toggle("is-success", type === "success" || type === "exists");
      form.classList.toggle("is-error", type === "error");
      if (input) {
        if (type === "error") input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (form.getAttribute("data-busy") === "1") return;

      var email = input ? input.value : "";
      var endpoint = signupEndpoint();
      if (!endpoint) {
        setStatus(
          "error",
          cfg.unavailableMessage ||
            "Signup isn't available right now. Please try again later."
        );
        return;
      }
      if (!isValidEmail(email)) {
        setStatus(
          "error",
          cfg.invalidMessage || "Please enter a valid email address."
        );
        if (input) input.focus();
        return;
      }

      form.setAttribute("data-busy", "1");
      if (button) {
        button.disabled = true;
        button.textContent = cfg.pendingText || "Joining…";
      }
      setStatus("", "");

      fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          email: String(email).trim(),
          hp: honeypot ? honeypot.value : "",
          source: "jprints3d.com"
        })
      })
        .then(function (res) {
          return res
            .json()
            .then(function (data) {
              return { okHttp: res.ok, data: data || {} };
            })
            .catch(function () {
              return { okHttp: res.ok, data: {} };
            });
        })
        .then(function (result) {
          var data = result.data;
          if (data.status === "new") {
            setStatus(
              "success",
              data.message ||
                cfg.successMessage ||
                "You're in! Thanks for joining."
            );
            if (input) input.disabled = true;
            if (button) button.textContent = cfg.doneText || "Joined";
            form.setAttribute("data-complete", "1");
            return;
          }
          if (data.status === "exists") {
            setStatus(
              "exists",
              data.message ||
                cfg.existsMessage ||
                "You're already on the list."
            );
            if (input) input.disabled = true;
            if (button) button.textContent = cfg.doneText || "Joined";
            form.setAttribute("data-complete", "1");
            return;
          }
          setStatus(
            "error",
            data.message ||
              cfg.errorMessage ||
              "Something went wrong. Please try again."
          );
          if (button) {
            button.disabled = false;
            button.textContent = defaultLabel;
          }
          form.removeAttribute("data-busy");
        })
        .catch(function () {
          setStatus(
            "error",
            cfg.errorMessage || "Something went wrong. Please try again."
          );
          if (button) {
            button.disabled = false;
            button.textContent = defaultLabel;
          }
          form.removeAttribute("data-busy");
        });
    });
  }

  function renderHome(followersData) {
    var voteOn = isVoteVisible(site.vote);
    setSeo(voteOn);
    var followers = usableFollowers(followersData);
    var secondary = (site.secondary || [])
      .map(function (item) {
        return renderButton(item, "btn-quiet");
      })
      .join("");
    root.innerHTML =
      '<div class="page">' +
      renderProfile() +
      renderFollowersTotal(followers) +
      renderSocials() +
      '<div class="stack">' +
      renderVote(voteOn) +
      renderFeaturedShort() +
      renderShop() +
      renderPrimaryPlatforms(followers) +
      secondary +
      renderSignup() +
      renderSection("Affiliates", site.affiliates, "btn-quiet") +
      renderAppsAndSites() +
      "</div>" +
      renderFooter() +
      '<div class="sr-live" aria-live="polite"></div>' +
      "</div>";
  }

  function renderMediaKit() {
    setSeo(false);
    var kit = site.mediaKit || {};
    if (kit.title) document.title = kit.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc && kit.description) desc.setAttribute("content", kit.description);

    var voteOn = isVoteVisible(site.vote);
    var socialList = (site.socials || [])
      .filter(function (s) {
        return s && s.url && isSafeUrl(s.url);
      })
      .map(function (s) {
        return (
          "<li><a" +
          linkAttrs(s.url) +
          ' rel="me noopener noreferrer">' +
          escapeHtml(s.name) +
          "</a></li>"
        );
      })
      .join("");

    var press = "";
    if (voteOn && site.vote) {
      press =
        "<h2>Press</h2><p>Nominee: Emerging Content Creator of the Year, 2026 3D Printing Industry Awards." +
        (site.vote.url && isSafeUrl(site.vote.url)
          ? ' <a' + linkAttrs(site.vote.url) + ">Vote here</a>."
          : "") +
        "</p>";
    }

    var email = kit.contactEmail || "jkj3dp@gmail.com";
    var extras = "";
    if (site.shop && site.shop.enabled && site.shop.url) {
      extras +=
        "<p>Shop: <a" +
        linkAttrs(site.shop.url) +
        ">" +
        escapeHtml(site.shop.label || "Shop J Prints") +
        "</a>. Inspired pieces, made to order.</p>";
    } else if (kit.shopNote) {
      extras += "<p>" + escapeHtml(kit.shopNote) + "</p>";
    }
    var lw = getLevelwise();
    if (lw && lw.enabled !== false && (lw.label || lw.webUrl || lw.iosUrl)) {
      extras +=
        "<p>Levelwise is Jacob’s free iOS goals and habits app" +
        (levelwiseWebUrl(lw)
          ? " (<a" + linkAttrs(levelwiseWebUrl(lw)) + ">levelwiseapp.com</a>)"
          : "") +
        ".</p>";
    }

    root.innerHTML =
      '<div class="page page-kit">' +
      renderProfile({ showBio: false }) +
      (kit.intro ? '<p class="kit-intro">' + escapeHtml(kit.intro) + "</p>" : "") +
      "<section class=\"kit-block\"><h2>Platforms</h2><ul class=\"kit-list\">" +
      socialList +
      "</ul></section>" +
      (press ? '<section class="kit-block">' + press + "</section>" : "") +
      '<section class="kit-block"><h2>' +
      escapeHtml(kit.contactLabel || "Business inquiries") +
      "</h2><p><a href=\"mailto:" +
      attr(email) +
      '">' +
      escapeHtml(email) +
      "</a></p></section>" +
      '<section class="kit-block"><h2>Logo</h2><p><a href="' +
      attr(asset((site.profile && site.profile.avatar) || "assets/avatar.jpg")) +
      '" download>Download the Jprints3D logo</a>. ' +
      escapeHtml(kit.logoNote || "") +
      "</p></section>" +
      (extras ? '<section class="kit-block">' + extras + "</section>" : "") +
      '<footer class="footer"><p><a href="/">Back to links</a></p>' +
      (site.footer && site.footer.disclaimer
        ? "<p>" + escapeHtml(site.footer.disclaimer) + "</p>"
        : "") +
      "</footer></div>";
  }

  function bindCopy() {
    var live = document.querySelector(".sr-live");
    root.addEventListener("click", function (event) {
      var btn = event.target.closest(".code-btn");
      if (!btn) return;
      event.preventDefault();
      var code = btn.getAttribute("data-code") || "";
      if (!code) return;
      var done = function () {
        var state = btn.querySelector(".code-state");
        if (state) state.textContent = "Copied";
        btn.classList.add("copied");
        if (live) live.textContent = "Copied " + code;
        window.setTimeout(function () {
          if (state) state.textContent = "Copy";
          btn.classList.remove("copied");
          if (live) live.textContent = "";
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(done).catch(function () {
          fallbackCopy(code, done);
        });
      } else {
        fallbackCopy(code, done);
      }
    });
  }

  function fallbackCopy(text, done) {
    var input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.left = "-9999px";
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      done();
    } catch (err) {
      /* ignore */
    }
    document.body.removeChild(input);
  }

  window.__voteCountdown = {
    nowMs: nowMs,
    voteFinalDeadlineMs: voteFinalDeadlineMs,
    voteCountdownPhase: voteCountdownPhase,
    isVoteVisible: isVoteVisible,
    formatVoteRemaining: formatVoteRemaining,
    startVoteCountdown: startVoteCountdown
  };

  window.__levelwise = {
    isAppleDevice: isAppleDevice,
    isAndroidDevice: isAndroidDevice,
    applyLevelwiseDestination: applyLevelwiseDestination,
    webUrl: levelwiseWebUrl,
    iosUrl: levelwiseIosUrl,
    androidUrl: levelwiseAndroidUrl
  };

  injectAnalytics();
  if (page === "media-kit") {
    renderMediaKit();
  } else {
    loadFollowers().then(function (data) {
      renderHome(data);
      applyLevelwiseDestination();
      startVoteCountdown();
      bindCopy();
      bindSignup();
    });
  }
})();
