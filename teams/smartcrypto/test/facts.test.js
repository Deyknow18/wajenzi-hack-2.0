import assert from "node:assert/strict";
import { test } from "node:test";
import { accountFacts, humanFacts, reputationFacts, stablecoinFacts } from "../src/facts.js";
import { displayAmount, formatUnits, shortAddress } from "../src/format.js";

test("formatUnits handles decimals exactly", () => {
  assert.equal(formatUnits("20000000000000000000", 18), "20");
  assert.equal(formatUnits("1500000", 6), "1.5");
  assert.equal(formatUnits("1", 18), "0.000000000000000001");
  assert.equal(formatUnits("0x1158e460913d00000", 18), "20");
  assert.equal(formatUnits("not a number", 18), null);
});

test("displayAmount rounds for people", () => {
  assert.equal(displayAmount("85"), "85.00");
  assert.equal(displayAmount("1.2"), "1.20");
  assert.equal(displayAmount("0.00123"), "0.0012");
  assert.equal(displayAmount("0"), "0.00");
});

test("shortAddress", () => {
  assert.equal(shortAddress("0x765DE816845861e75A25fCA122bb6898B8B1282a"), "0x765D…282a");
});

test("account balance in several likely shapes", () => {
  assert.equal(accountFacts({ balance: { wei: "1200000000000000000", formatted: "1.2" } }).celo, "1.20");
  assert.equal(accountFacts({ balance: { wei: "1200000000000000000" } }).celo, "1.20");
  assert.equal(accountFacts({ balance: "1200000000000000000" }).celo, "1.20");
  assert.equal(accountFacts({ balance: "1.2" }).celo, "1.20");
  assert.equal(accountFacts({ nonce: "142", isContract: "false" }).nonce, 142);
  assert.equal(accountFacts({ isContract: true }).isContract, true);
});

test("stablecoins as an array or wrapped, with raw or formatted amounts", () => {
  const expected = [{ symbol: "USDm", amount: "85.00" }];
  assert.deepEqual(stablecoinFacts([{ symbol: "USDm", formatted: "85" }]), expected);
  assert.deepEqual(stablecoinFacts({ balances: [{ symbol: "USDm", balance: "85000000000000000000", decimals: 18 }] }), expected);
  assert.deepEqual(stablecoinFacts([{ symbol: "USDC", balance: "2500000", decimals: 6 }]), [{ symbol: "USDC", amount: "2.50" }]);
  assert.deepEqual(stablecoinFacts([{ symbol: "USDT", formatted: "0" }]), []);
  assert.deepEqual(stablecoinFacts({ unexpected: true }), []);
});

test("humanness passes on either rail", () => {
  assert.deepEqual(humanFacts({ passed: true, gooddollar: { isWhitelisted: true } }), { human: true, via: ["GoodDollar"] });
  assert.deepEqual(humanFacts({ passed: true, self: { isVerified: true } }), { human: true, via: ["Self"] });
  assert.deepEqual(humanFacts({ passed: false }), { human: false, via: [] });
});

test("reputation score is normalised to 0..1", () => {
  assert.deepEqual(reputationFacts({ provider: { score: 0.82 } }), { score: 0.82 });
  assert.deepEqual(reputationFacts({ consumer: { score: 45 } }), { score: 0.45 });
  assert.deepEqual(reputationFacts({ face: "both" }), { score: null });
});
