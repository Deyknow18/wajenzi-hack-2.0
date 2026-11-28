// Wallet check: 4 Celina calls in parallel (4 credits, or 0 when cached),
// then facts -> rules. The language-specific parts happen in app.js.

import { callTool } from "./celina.js";
import { buildFacts } from "./facts.js";
import { evaluate } from "./rules.js";

const TOOLS = {
  account: "get_account", // nonce, contract flag, CELO balance
  stablecoins: "get_stablecoin_balances", // stablecoin holdings
  humanness: "check_humanness", // verified human or not
  reputation: "get_agentkarma_reputation", // reputation
};

export async function checkWallet(address) {
  // Lowercase addresses skip checksum validation, so mixed-case typos can't be rejected after charging.
  const args = { address: address.toLowerCase() };
  const names = Object.keys(TOOLS);
  const results = await Promise.allSettled(
    names.map((name) =>
      // AgentKarma has no record for most wallets: Celina answers 400 "Not found". Treat that as "no record".
      callTool(TOOLS[name], args, name === "reputation" ? { notFoundAs: null } : {}),
    ),
  );
  const byName = Object.fromEntries(names.map((name, i) => [name, results[i]]));

  // Without the account there is nothing to judge. The other three can fail and the check still works.
  if (byName.account.status === "rejected") throw byName.account.reason;
  for (const name of names) {
    if (byName[name].status === "rejected") {
      console.warn(`[check] ${TOOLS[name]} failed for ${args.address}: ${byName[name].reason?.message}`);
    }
  }

  const raw = Object.fromEntries(
    names.map((name) => [name, byName[name].status === "fulfilled" ? byName[name].value.data : undefined]),
  );
  const facts = buildFacts(raw);
  const { verdict, signals } = evaluate(facts);

  return {
    verdict,
    signals,
    facts,
    cached: results.every((r) => r.status === "fulfilled" && r.value.cached),
    checkedAt: byName.account.value.fetchedAt,
  };
}
