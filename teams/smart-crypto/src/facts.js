// Turn raw Celina responses into a small set of facts the rules can use.
// Shapes below were captured from Celina's API on Celo mainnet (see fixtures/).

import { displayAmount, formatUnits } from "./format.js";

/**
 * raw: { account, stablecoins, humanness, reputation }, each the tool's response,
 * or undefined if that call failed. reputation is null when AgentKarma has no
 * record for the address. Only `account` is required.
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

// get_account -> { address, network, balanceWei: "349812822941345378654", balanceCelo: 349.81, nonce: 576, isContract: false }
export function accountFacts(raw) {
  const celo =
    raw?.balanceWei !== undefined && raw?.balanceWei !== null
      ? displayAmount(formatUnits(raw.balanceWei, 18))
      : displayAmount(raw?.balanceCelo ?? 0);
  return {
    isContract: raw?.isContract === true,
    nonce: Number.isInteger(raw?.nonce) ? raw.nonce : null,
    celo: celo ?? "0.00",
  };
}

// get_stablecoin_balances -> { totalChecked, stablecoins: [{ symbol, address, issuer, raw, formatted }] }
// Zero balances are left out by Celina.
export function stablecoinFacts(raw) {
  const list = Array.isArray(raw?.stablecoins) ? raw.stablecoins : [];
  return list
    .map((coin) => ({ symbol: String(coin?.symbol ?? "?"), amount: displayAmount(coin?.formatted) }))
    .filter((coin) => coin.amount !== null && Number(coin.amount) > 0);
}

// check_humanness -> { selfAgent: { checked, isHuman }, goodDollar: { checked, isHuman, isWhitelistedRoot }, isHumanOverall }
export function humanFacts(raw) {
  const via = [];
  if (raw?.selfAgent?.isHuman === true) via.push("Self");
  if (raw?.goodDollar?.isHuman === true || raw?.goodDollar?.isWhitelistedRoot === true) via.push("GoodDollar");
  const checked = raw?.selfAgent?.checked === true || raw?.goodDollar?.checked === true;
  const human = typeof raw?.isHumanOverall === "boolean" ? raw.isHumanOverall : checked ? via.length > 0 : null;
  return { human, via };
}

// get_agentkarma_reputation -> { provider: { score: 85, trustTier: "Very Good", hasSignal }, consumer: {...} }
// Scores are 0-100. Celina answers 400 "Not found" when AgentKarma has no record (we pass null).
export function reputationFacts(raw) {
  const face = [raw?.provider, raw?.consumer].find((f) => Number.isFinite(f?.score));
  if (!face) return { score: null, tier: null };
  return {
    score: Math.min(1, Math.max(0, face.score / 100)),
    tier: typeof face.trustTier === "string" ? face.trustTier : null,
  };
}
