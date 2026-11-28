// Express app: the static page, the two API routes, a health check and a
// hidden admin page. server.js starts it; tests import createApp directly.

import { timingSafeEqual } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { TtlCache } from "./cache.js";
import { CelinaError, DEFAULT_TTL_MS, getUsage, usingFixtures } from "./celina.js";
import { checkWallet } from "./check.js";
import { ADDRESS_RE, TX_HASH_RE, shortAddress } from "./format.js";
import { errorText, pickLang, reasonText, txTemplate, walletTemplate } from "./i18n.js";
import { SAMPLES } from "./samples.js";
import { summarize } from "./summarize.js";
import { explainTransaction } from "./tx.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(here, "..", "public");

export function createApp({ rateLimitPerMinute = Number(process.env.RATE_LIMIT_PER_MIN ?? 10) } = {}) {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1); // PrimeCloud's proxy sets X-Forwarded-For; needed for per-IP limits
  app.use(express.json({ limit: "10kb" }));

  const limiter = createRateLimiter(rateLimitPerMinute);
  const summaries = new TtlCache({ maxEntries: 2000 });

  async function cachedSummary(kind, payload, lang, fallback) {
    const key = `${kind}:${lang}:${JSON.stringify(payload)}`;
    const hit = summaries.get(key);
    if (hit) return hit;
    const result = await summarize({ kind, payload, lang, fallback });
    if (result.source === "ai") summaries.set(key, result, DEFAULT_TTL_MS); // templates are free to rebuild
    return result;
  }

  app.get("/healthz", (req, res) => res.json({ ok: true, mode: usingFixtures() ? "fixtures" : "live" }));

  app.get("/api/samples", (req, res) => res.json(SAMPLES));

  // POST /api/check { address, lang } -> verdict, reasons, facts, summary
  app.post("/api/check", limiter, async (req, res) => {
    const lang = (res.locals.lang = pickLang(req.body?.lang));
    res.locals.route = "check";
    const address = String(req.body?.address ?? "").trim();
    if (!ADDRESS_RE.test(address)) return res.status(400).json({ error: errorText("bad_address", lang) });

    const result = await checkWallet(address);
    const signals = result.signals.map((s) => ({ level: s.level, code: s.code, text: reasonText(s, lang) }));
    const reasons = signals.map((s) => s.text);
    const { summary, source } = await cachedSummary(
      "wallet",
      { verdict: result.verdict, reasons, facts: result.facts },
      lang,
      walletTemplate(result.verdict, result.signals, lang),
    );

    res.json({
      address: address.toLowerCase(),
      verdict: result.verdict,
      reasons,
      signals,
      facts: result.facts,
      summary,
      summarySource: source,
      cached: result.cached,
      checkedAt: result.checkedAt,
    });
  });

  // POST /api/tx { hash, lang } -> status, block, transfers, summary
  app.post("/api/tx", limiter, async (req, res) => {
    const lang = (res.locals.lang = pickLang(req.body?.lang));
    res.locals.route = "tx";
    const hash = String(req.body?.hash ?? "").trim();
    if (!TX_HASH_RE.test(hash)) return res.status(400).json({ error: errorText("bad_hash", lang) });

    const tx = await explainTransaction(hash);
    const description = txTemplate(tx, lang);
    const { summary, source } = await cachedSummary(
      "tx",
      {
        status: tx.status,
        block: tx.block,
        transfers: tx.transfers.map((t) => ({
          from: shortAddress(t.from),
          to: shortAddress(t.to),
          what: t.kind === "nft" ? `NFT #${t.tokenId}` : `${t.amount} ${t.symbol ?? "(unknown token)"}`,
        })),
        description,
      },
      lang,
      description,
    );

    res.json({ hash: hash.toLowerCase(), ...tx, summary, summarySource: source });
  });

  // Hidden usage page: /admin?token=<ADMIN_TOKEN>. Returns 404 when ADMIN_TOKEN is not set.
  app.get("/admin", adminGuard, (req, res) => res.type("html").send(adminPage(getUsage())));
  app.get("/admin.json", adminGuard, (req, res) => res.json(getUsage()));

  app.use(express.static(PUBLIC_DIR));

  app.use("/api", (req, res) => res.status(404).json({ error: "Not found" }));

  // Errors become { error: "message the user can read" } in the user's language.
  app.use((err, req, res, next) => {
    const [status, code] = classifyError(err, res.locals.route);
    const log = status >= 500 ? console.error : console.warn;
    log(`[${req.method} ${req.path}] ${status} ${code}: ${err?.message ?? err}`);
    if (res.headersSent) return next(err);
    res.status(status).json({ error: errorText(code, res.locals.lang ?? "en") });
  });

  return app;
}

function classifyError(err, route) {
  if (err instanceof CelinaError) {
    switch (err.code) {
      case "out_of_credits":
      case "credit_limit":
        return [503, "out_of_credits"];
      case "not_configured":
        return [503, "not_configured"];
      case "rejected":
        return route === "tx" ? [404, "tx_not_found"] : [400, "lookup_failed"];
      default:
        return [502, "upstream_down"];
    }
  }
  if (err?.type === "entity.parse.failed" || err?.type === "entity.too.large") return [400, "bad_request"];
  return [500, "unknown"];
}

/** About `perMinute` requests per IP per rolling minute. 0 turns it off. */
function createRateLimiter(perMinute) {
  const hits = new Map();
  const sweep = setInterval(() => {
    const cutoff = Date.now() - 60_000;
    for (const [ip, times] of hits) {
      const kept = times.filter((t) => t > cutoff);
      if (kept.length) hits.set(ip, kept);
      else hits.delete(ip);
    }
  }, 60_000);
  sweep.unref();

  return (req, res, next) => {
    if (!perMinute) return next();
    const now = Date.now();
    const times = (hits.get(req.ip) ?? []).filter((t) => t > now - 60_000);
    if (times.length >= perMinute) {
      res.set("Retry-After", String(Math.ceil((times[0] + 60_000 - now) / 1000)));
      return res.status(429).json({ error: errorText("rate_limited", pickLang(req.body?.lang)) });
    }
    times.push(now);
    hits.set(req.ip, times);
    next();
  };
}

function adminGuard(req, res, next) {
  const expected = process.env.ADMIN_TOKEN;
  const given = String(req.query.token ?? req.get("x-admin-token") ?? "");
  const ok =
    Boolean(expected) &&
    Buffer.byteLength(given) === Buffer.byteLength(expected) &&
    timingSafeEqual(Buffer.from(given), Buffer.from(expected));
  if (!ok) return res.status(404).type("text").send("Not found");
  next();
}

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function adminPage(u) {
  const rows = (pairs) => pairs.map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`).join("");
  const byTool = Object.entries(u.byTool).sort((a, b) => b[1] - a[1]);
  const recent = u.recent.map((c) => [`${c.at.slice(11, 19)} ${c.tool}`, `${c.status} · ${c.ms}ms${c.charged ? " · 1 credit" : ""}`]);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Smart Crypto admin</title><meta http-equiv="refresh" content="30">
<style>body{font:15px/1.5 system-ui,sans-serif;max-width:640px;margin:24px auto;padding:0 16px;color:#1f2328;background:#fff}
h1{font-size:20px}h2{font-size:16px;margin-top:28px}table{border-collapse:collapse;width:100%}th,td{text-align:left;padding:6px 8px;border-bottom:1px solid #d0d7de}
th{font-weight:500;color:#59636e;width:55%}.big{font-size:32px;font-weight:600}p{color:#59636e}</style></head><body>
<h1>Celina credits</h1>
<p>Mode: <strong>${escapeHtml(u.mode)}</strong>. Counts are estimates kept in memory since ${escapeHtml(u.countingSince)} (they reset when the container restarts). The free plan has 200 credits per UTC month; check the real balance at console.usecelina.xyz.</p>
<table>${rows([
    ["Credits used today (UTC)", u.creditsToday],
    ["Credits used this month", u.creditsThisMonth],
    ["Daily limit (CREDIT_LIMIT_DAILY)", u.dailyLimit ?? "none"],
    ["Cached Celina responses", u.cacheEntries],
  ])}</table>
<h2>By tool</h2><table>${byTool.length ? rows(byTool) : "<tr><td>No paid calls yet</td></tr>"}</table>
<h2>Recent calls</h2><table>${recent.length ? rows(recent) : "<tr><td>None yet</td></tr>"}</table>
</body></html>`;
}
