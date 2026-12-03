import assert from "node:assert/strict";
import { test } from "node:test";
import { buildFacts } from "../src/facts.js";
import { reasonText, walletTemplate } from "../src/i18n.js";
import { evaluate } from "../src/rules.js";

const base = {
  isContract: false,
  nonce: 142,
  celo: "1.20",
  stablecoins: [{ symbol: "USDm", amount: "85.00" }],
  human: true,
  humanVia: ["GoodDollar"],
  reputation: { score: 0.8 },
};

const codes = (signals) => signals.map((s) => s.code);

test("active, verified wallet with good reputation is green", () => {
  const { verdict, signals } = evaluate(base);
  assert.equal(verdict, "green");
  assert.deepEqual(codes(signals), ["active", "human", "good_reputation", "holds"]);
  assert.equal(reasonText(signals[1], "en"), "Verified human (GoodDollar)");
});

test("brand-new wallet is yellow", () => {
  const { verdict, signals } = evaluate({ ...base, nonce: 0, human: false, reputation: { score: null } });
  assert.equal(verdict, "yellow");
  assert.equal(signals[0].code, "brand_new");
});

test("a few transactions is yellow even when verified", () => {
  assert.equal(evaluate({ ...base, nonce: 2 }).verdict, "yellow");
});

test("smart contract is yellow and skips nonce rules", () => {
  const { verdict, signals } = evaluate({ ...base, isContract: true, nonce: 1 });
  assert.equal(verdict, "yellow");
  assert.ok(codes(signals).includes("contract"));
  assert.ok(!codes(signals).includes("few_tx"));
});

test("low reputation is red, whatever else is true", () => {
  const { verdict, signals } = evaluate({ ...base, reputation: { score: 0.1 } });
  assert.equal(verdict, "red");
  assert.equal(signals[0].code, "low_reputation");
});

test("failed humanness and reputation calls are reported, not fatal", () => {
  const facts = buildFacts({ account: { nonce: 50, isContract: false, balance: "0" } });
  const { verdict, signals } = evaluate(facts);
  assert.equal(verdict, "green");
  assert.ok(codes(signals).includes("human_unknown"));
  assert.ok(codes(signals).includes("reputation_unknown"));
});

test("no good or bad signals at all means yellow", () => {
  const { verdict } = evaluate({ ...base, nonce: null, human: null, reputation: null });
  assert.equal(verdict, "yellow");
});

test("template summary in both languages", () => {
  const { verdict, signals } = evaluate(base);
  assert.equal(walletTemplate(verdict, signals, "en"), "This wallet looks normal. Sent 142 transactions. Verified human (GoodDollar).");
  assert.match(walletTemplate(verdict, signals, "sw"), /^Pochi hii inaonekana ya kawaida\. Imetuma miamala 142\./);
});
