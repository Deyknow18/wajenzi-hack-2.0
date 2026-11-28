// Turn raw Celina responses into a small set of facts the rules can use.
//
// Celina's docs describe each tool's result in words, not with example JSON,
// so these readers accept a few likely field names. Once you have captured real
// responses (npm run capture -- wallet 0x...), tighten them to the real shapes.

import { displayAmount, formatUnits, toBigInt } from "./format.js";

/**
 * raw: { account, stablecoins, humanness, reputation }, each the tool's response,
 * or undefined if that call failed. Only `account` is required.
 */
export function buildFacts(raw) {
  const account = accountFacts(raw.account);
  const human = raw.humanness === undefined ? { human: null, via: [] } : humanFacts(raw.humanness);
  return {
    isContract: account.isContract,
    nonce: account.nonce,
    celo: account.celo,
    stablecoins: raw.stablecoins === undefined ? null : stablecoinFacts(raw.stablecoins),
    human: human.human,
    humanVia: human.via,
    reputation: raw.reputation === undefined ? null : reputationFacts(raw.reputation),
  };
}

// get_account: "native CELO balance, nonce, and whether the address is a contract"
export function accountFacts(raw = {}) {
  return {
    isContract: toBool(raw?.isContract ?? raw?.is_contract ?? raw?.contract) ?? false,
    nonce: toInt(raw?.nonce ?? raw?.transactionCount ?? raw?.txCount),
    celo: readAmount(raw?.balance ?? raw?.celo ?? raw?.nativeBalance, 18) ?? "0.00",
  };
}

// get_stablecoin_balances: "array of stablecoin balance entries" (zero balances omitted)
export function stablecoinFacts(raw) {
  const list = Array.isArray(raw)
    ? raw
    : (raw?.balances ?? raw?.stablecoins ?? raw?.tokens ?? raw?.results ?? []);
  if (!Array.isArray(list)) return [];
  return list
    .map((entry) => ({
      symbol: String(entry?.symbol ?? entry?.token ?? entry?.name ?? "?"),
      amount: readAmount(entry, Number(entry?.decimals ?? 18)),
    }))
    .filter((entry) => entry.amount !== null && Number(entry.amount) > 0);
}

// check_humanness: { address, passed, self?: { isVerified }, gooddollar?: { isWhitelisted, isWhitelistedRoot } }
export function humanFacts(raw) {
  const via = [];
  if (raw?.self?.isVerified === true || raw?.self?.verified === true) via.push("Self");
  if (raw?.gooddollar?.isWhitelisted === true || raw?.gooddollar?.isWhitelistedRoot === true) via.push("GoodDollar");
  const passed = typeof raw?.passed === "boolean" ? raw.passed : via.length > 0;
  return { human: passed, via };
}

// get_agentkarma_reputation: { address, face, provider?, consumer?, autonomy? }
// The scale of the score is not documented. Scores above 1 are treated as 0-100.
export function reputationFacts(raw) {
  const score = findScore(raw?.provider) ?? findScore(raw?.consumer) ?? findScore(raw);
  return { score };
}

function findScore(obj) {
  if (!obj || typeof obj !== "object") return null;
  for (const key of ["score", "reputationScore", "reputation_score", "karma"]) {
    const n = Number(obj[key]);
    if (obj[key] !== null && obj[key] !== undefined && Number.isFinite(n)) {
      const normalized = n > 1 ? n / 100 : n;
      return Math.min(1, Math.max(0, normalized));
    }
  }
  if (obj.reputation && typeof obj.reputation === "object") return findScore(obj.reputation);
  return null;
}

/**
 * Read an amount that may be a formatted decimal ("85.0"), an integer in the
 * smallest unit ("85000000000000000000"), or an object holding either.
 * smallest: true = integer is in the smallest unit, false = already a decimal,
 * undefined = guess (long integers are smallest units).
 */
function readAmount(value, decimals, smallest) {
  if (value === null || value === undefined) return null;
  if (typeof value === "object") {
    const formatted = value.formatted ?? value.balanceFormatted ?? value.formattedBalance ?? value.display;
    if (formatted !== null && formatted !== undefined) return readAmount(String(formatted), decimals, false);
    const exact = value.wei ?? value.raw;
    if (exact !== null && exact !== undefined) return readAmount(exact, Number(value.decimals ?? decimals), true);
    const loose = value.value ?? value.balance ?? value.amount;
    const hasDecimals = value.decimals !== null && value.decimals !== undefined;
    if (loose !== null && loose !== undefined) {
      return readAmount(loose, Number(value.decimals ?? decimals), hasDecimals ? true : undefined);
    }
    return null;
  }
  const s = String(value).trim().replace(/,/g, "");
  if (/^\d+$/.test(s)) {
    const isSmallest = smallest ?? s.length > 6;
    return displayAmount(isSmallest ? formatUnits(s, decimals) : s);
  }
  if (/^\d*\.\d+$/.test(s)) return displayAmount(s);
  if (/^0x[0-9a-f]+$/i.test(s)) return displayAmount(formatUnits(toBigInt(s), decimals));
  return null;
}

function toInt(value) {
  const n = Number(value);
  return value !== null && value !== undefined && Number.isInteger(n) ? n : null;
}

function toBool(value) {
  if (typeof value === "boolean") return value;
  if (value === "true") return true;
  if (value === "false") return false;
  return null;
}
