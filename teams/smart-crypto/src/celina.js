// Celina API client: one fetch wrapper with a cache, a credit counter and a
// fixture mode. Docs: https://usecelina.xyz/api
//
//   POST https://api.usecelina.xyz/v1/<tool>   (1 credit per call)
//   Authorization: Bearer celina_...
//   body: JSON object of snake_case inputs, e.g. {"address": "0x..."}
//
// The response body is the tool result itself (bigints arrive as strings).
// Errors come back as {"error": "..."}.

import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { TtlCache } from "./cache.js";

const here = path.dirname(fileURLToPath(import.meta.url));
export const FIXTURES_DIR = path.resolve(here, "..", "fixtures");

export const DEFAULT_TTL_MS = 15 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 10_000;
// Celina charges once the request body passes validation, even if the tool then
// fails (400 from the tool, 502 from the chain). 401/402/404/503 are not charged.
const CHARGED_STATUSES = new Set([200, 400, 502]);

export class CelinaError extends Error {
  /** code: not_configured | out_of_credits | credit_limit | rejected | unreachable | upstream */
  constructor(message, { status = 502, tool, code = "upstream" } = {}) {
    super(message);
    this.name = "CelinaError";
    this.status = status;
    this.tool = tool;
    this.code = code;
  }
}

export const usingFixtures = () => process.env.USE_FIXTURES === "true";
const baseUrl = () => (process.env.CELINA_BASE_URL || "https://api.usecelina.xyz").replace(/\/+$/, "");
const dailyLimit = () => Number(process.env.CREDIT_LIMIT_DAILY) || 0;

// ---------------------------------------------------------------- usage counter

const usage = { day: "", today: 0, month: "", thisMonth: 0, byTool: {}, recent: [], since: new Date().toISOString() };

function rollPeriods() {
  const day = new Date().toISOString().slice(0, 10); // UTC, like Celina's monthly reset
  const month = day.slice(0, 7);
  if (usage.day !== day) Object.assign(usage, { day, today: 0 });
  if (usage.month !== month) Object.assign(usage, { month, thisMonth: 0 });
}

function recordCall(tool, status, ms, charged) {
  rollPeriods();
  if (charged) {
    usage.today += 1;
    usage.thisMonth += 1;
    usage.byTool[tool] = (usage.byTool[tool] || 0) + 1;
  }
  usage.recent.unshift({ at: new Date().toISOString(), tool, status, ms, charged });
  usage.recent.length = Math.min(usage.recent.length, 50);
  console.log(
    `[celina] ${tool} -> ${status} in ${ms}ms (credits today: ${usage.today}, this month: ${usage.thisMonth})`,
  );
}

export function getUsage() {
  rollPeriods();
  return {
    mode: usingFixtures() ? "fixtures" : "live",
    countingSince: usage.since,
    creditsToday: usage.today,
    creditsThisMonth: usage.thisMonth,
    dailyLimit: dailyLimit() || null,
    byTool: { ...usage.byTool },
    recent: usage.recent.slice(0, 20),
    cacheEntries: cache.size,
  };
}

// ---------------------------------------------------------------- calls

const cache = new TtlCache();
const inflight = new Map();

/**
 * Call a Celina tool through the cache.
 * ttlMs: number, Infinity, or a function (data) => number, so callers can cache
 * confirmed transactions forever but pending ones only briefly.
 * Returns { data, cached, fetchedAt }.
 */
export async function callTool(tool, args = {}, { ttlMs = DEFAULT_TTL_MS } = {}) {
  const key = `${tool}:${JSON.stringify(args)}`;
  const hit = cache.get(key);
  if (hit) return { ...hit, cached: true };

  // Two people checking the same address at once share one paid call.
  if (inflight.has(key)) return inflight.get(key);

  const pending = (async () => {
    const data = usingFixtures() ? await readFixture(tool, args) : await fetchTool(tool, args);
    const entry = { data, fetchedAt: new Date().toISOString() };
    cache.set(key, entry, typeof ttlMs === "function" ? ttlMs(data) : ttlMs);
    return { ...entry, cached: false };
  })();

  inflight.set(key, pending);
  try {
    return await pending;
  } finally {
    inflight.delete(key);
  }
}

/** Make one real, paid call to Celina with no caching. Used by callTool and scripts/capture.js. */
export async function fetchTool(tool, args = {}) {
  const apiKey = process.env.CELINA_API_KEY;
  if (!apiKey) {
    throw new CelinaError("CELINA_API_KEY is not set", { status: 500, tool, code: "not_configured" });
  }
  rollPeriods();
  const limit = dailyLimit();
  if (limit && usage.today >= limit) {
    throw new CelinaError(`Daily credit limit of ${limit} reached`, { status: 429, tool, code: "credit_limit" });
  }

  const started = Date.now();
  let res;
  try {
    res = await fetch(`${baseUrl()}/v1/${tool}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    recordCall(tool, "network-error", Date.now() - started, false);
    throw new CelinaError(`Could not reach Celina: ${err.message}`, { status: 502, tool, code: "unreachable" });
  }

  const body = await res.json().catch(() => null);
  recordCall(tool, res.status, Date.now() - started, CHARGED_STATUSES.has(res.status));

  if (!res.ok) {
    const message = typeof body?.error === "string" ? body.error : `HTTP ${res.status}`;
    throw new CelinaError(message, { status: res.status, tool, code: errorCode(res.status) });
  }
  return body;
}

/** GET /v1/tools: the live tool list with each tool's inputs. Costs no credits. */
export async function fetchCatalog() {
  const apiKey = process.env.CELINA_API_KEY;
  if (!apiKey) throw new CelinaError("CELINA_API_KEY is not set", { status: 500, code: "not_configured" });
  let res;
  try {
    res = await fetch(`${baseUrl()}/v1/tools`, {
      headers: { Authorization: `Bearer ${apiKey}` },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch (err) {
    throw new CelinaError(`Could not reach Celina: ${err.message}`, { status: 502, code: "unreachable" });
  }
  const body = await res.json().catch(() => null);
  if (!res.ok) {
    const message = typeof body?.error === "string" ? body.error : `HTTP ${res.status}`;
    throw new CelinaError(message, { status: res.status, code: errorCode(res.status) });
  }
  return body;
}

function errorCode(status) {
  if (status === 402) return "out_of_credits";
  if (status === 401 || status === 503) return "not_configured";
  if (status === 400 || status === 404) return "rejected";
  return "upstream";
}

// ---------------------------------------------------------------- fixtures

/** File name for a fixture: the address, hash or token symbol, lowercased. */
export function fixtureName(args = {}) {
  const value = args.address ?? args.hash ?? args.token ?? "_";
  return String(value).toLowerCase().replace(/[^a-z0-9_]/g, "") || "_";
}

/** Serve fixtures/<tool>/<name>.json, falling back to fixtures/<tool>/_default.json. Costs no credits. */
async function readFixture(tool, args) {
  const dir = path.join(FIXTURES_DIR, tool);
  for (const name of [fixtureName(args), "_default"]) {
    try {
      return JSON.parse(await readFile(path.join(dir, `${name}.json`), "utf8"));
    } catch (err) {
      if (err.code !== "ENOENT") throw err;
    }
  }
  throw new CelinaError(`No fixture for ${tool} ${fixtureName(args)}`, { status: 400, tool, code: "rejected" });
}

/** For tests. */
export function resetCelinaState() {
  cache.clear();
  inflight.clear();
}
