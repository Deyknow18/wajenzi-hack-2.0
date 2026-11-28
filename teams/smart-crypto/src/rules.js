// Plain, deterministic rules: facts in, verdict and signals out. The AI never
// decides the verdict; it only puts these results into words.
//
// Each signal is { level, code, params }:
//   bad  -> makes the verdict red
//   warn -> makes the verdict yellow
//   good -> needed for a green verdict
//   info -> shown to the user, does not change the verdict

export const THRESHOLDS = {
  activeNonce: 5, // sent at least this many transactions -> "active"
  lowReputation: 0.3, // reputation below this -> red
  goodReputation: 0.7, // reputation at or above this -> good
};

const LEVEL_ORDER = { bad: 0, warn: 1, good: 2, info: 3 };

export function evaluate(facts, t = THRESHOLDS) {
  const signals = [];
  const add = (level, code, params = {}) => signals.push({ level, code, params });

  // Activity. A contract's nonce says little about it, so skip nonce rules for contracts.
  if (facts.isContract) {
    add("warn", "contract");
  } else if (facts.nonce === 0) {
    add("warn", "brand_new");
  } else if (facts.nonce !== null && facts.nonce < t.activeNonce) {
    add("warn", "few_tx", { n: facts.nonce });
  } else if (facts.nonce !== null) {
    add("good", "active", { n: facts.nonce });
  }

  // Humanness (Self Agent ID or GoodDollar).
  if (facts.human === true) add("good", "human", { via: facts.humanVia ?? [] });
  else if (facts.human === false) add("info", "not_human");
  else add("info", "human_unknown");

  // Reputation (AgentKarma). Most wallets have no record, which is neutral.
  if (facts.reputation === null) {
    add("info", "reputation_unknown");
  } else if (facts.reputation.score !== null) {
    const score = facts.reputation.score;
    if (score < t.lowReputation) add("bad", "low_reputation", { score });
    else if (score >= t.goodReputation) add("good", "good_reputation", { score });
    else add("info", "reputation", { score });
  }

  // Holdings, for context only.
  const items = [];
  if (Number(facts.celo) > 0) items.push(`${facts.celo} CELO`);
  for (const coin of facts.stablecoins ?? []) items.push(`${coin.amount} ${coin.symbol}`);
  if (items.length) add("info", "holds", { items });
  else if (!facts.isContract && facts.stablecoins !== null) add("info", "empty");

  signals.sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]);
  return { verdict: verdictFor(signals), signals };
}

function verdictFor(signals) {
  if (signals.some((s) => s.level === "bad")) return "red";
  if (signals.some((s) => s.level === "warn")) return "yellow";
  if (signals.some((s) => s.level === "good")) return "green";
  return "yellow"; // not enough information to say it looks fine
}
