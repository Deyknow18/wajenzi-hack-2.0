// Facts are read from real Celina responses captured on Celo mainnet (fixtures/).

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { accountFacts, humanFacts, reputationFacts, stablecoinFacts } from "../src/facts.js";
import { displayAmount, formatUnits, shortAddress } from "../src/format.js";

const fixture = (tool, name) => JSON.parse(readFileSync(new URL(`../fixtures/${tool}/${name}.json`, import.meta.url), "utf8"));
const AGENT = "0x6446ad9821021eeb9f85b8a18b0153d58166d161";
const SENDER = "0x01500cf913bc2b5b818247e46f69f6bc65ca0e54";
const USDM = "0x765de816845861e75a25fca122bb6898b8b1282a";

test("formatUnits handles decimals exactly", () => {
  assert.equal(formatUnits("20000000000000000000", 18), "20");
  assert.equal(formatUnits("1500000", 6), "1.5");
  assert.equal(formatUnits("1", 18), "0.000000000000000001");
  assert.equal(formatUnits("0x7a120", 6), "0.5");
  assert.equal(formatUnits("not a number", 18), null);
});

test("displayAmount rounds for people", () => {
  assert.equal(displayAmount("85"), "85.00");
  assert.equal(displayAmount("0.053169"), "0.05");
  assert.equal(displayAmount("0.00123"), "0.0012");
  assert.equal(displayAmount("0"), "0.00");
  assert.equal(displayAmount(undefined), null);
});

test("shortAddress", () => {
  assert.equal(shortAddress("0x765DE816845861e75A25fCA122bb6898B8B1282a"), "0x765D…282a");
});

test("get_account: balance, nonce, contract flag", () => {
  assert.deepEqual(accountFacts(fixture("get_account", AGENT)), { isContract: false, nonce: 576, celo: "349.81" });
  assert.deepEqual(accountFacts(fixture("get_account", SENDER)), { isContract: false, nonce: 225, celo: "0.00" });
  assert.equal(accountFacts(fixture("get_account", USDM)).isContract, true);
  assert.deepEqual(accountFacts(fixture("get_account", "_default")), { isContract: false, nonce: 0, celo: "0.00" });
});

test("get_stablecoin_balances: symbols and rounded amounts", () => {
  assert.deepEqual(stablecoinFacts(fixture("get_stablecoin_balances", AGENT)), [
    { symbol: "USDm", amount: "0.97" },
    { symbol: "JPYm", amount: "155.72" },
    { symbol: "USDT", amount: "9.54" },
    { symbol: "USDGLO", amount: "0.96" },
  ]);
  assert.deepEqual(stablecoinFacts(fixture("get_stablecoin_balances", "_default")), []);
});

test("check_humanness: overall flag and which rail passed", () => {
  assert.deepEqual(humanFacts(fixture("check_humanness", SENDER)), { human: false, via: [] });
  const verified = { selfAgent: { checked: true, isHuman: false }, goodDollar: { checked: true, isHuman: true }, isHumanOverall: true };
  assert.deepEqual(humanFacts(verified), { human: true, via: ["GoodDollar"] });
  assert.deepEqual(humanFacts({ selfAgent: { checked: false }, goodDollar: { checked: false } }), { human: null, via: [] });
});

test("get_agentkarma_reputation: 0-100 score and tier; null means no record", () => {
  assert.deepEqual(reputationFacts(fixture("get_agentkarma_reputation", AGENT)), { score: 0.85, tier: "Very Good" });
  assert.deepEqual(reputationFacts({ provider: { score: 1 } }), { score: 0.01, tier: null });
  assert.deepEqual(reputationFacts(null), { score: null, tier: null });
});
