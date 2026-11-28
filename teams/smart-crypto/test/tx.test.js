import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { txTemplate } from "../src/i18n.js";
import { TRANSFER_TOPIC, decodeTokenCall, decodeTransfers, txStatus } from "../src/tx.js";

const pad = (hex) => `0x${hex.replace(/^0x/, "").padStart(64, "0")}`;
const A = "0x1111111111111111111111111111111111111111";
const B = "0x4444444444444444444444444444444444444444";
const C = "0x9999999999999999999999999999999999999999";
const USDT = "0x48065fbbe25f71c9282ddf5e1cd6d6a887483d5e";
const REAL_TX = "0x472ee5b14bf15e7e35eeb5c9ab806f8b28a58a2f4ebf91bd296ebc38b078dbb8";

test("decodes transfer() from the real captured USDT payment", () => {
  const tx = JSON.parse(readFileSync(new URL(`../fixtures/get_transaction/${REAL_TX}.json`, import.meta.url), "utf8"));
  assert.deepEqual(decodeTokenCall(tx), {
    kind: "erc20",
    token: USDT,
    from: "0x01500cf913bc2b5b818247e46f69f6bc65ca0e54",
    to: "0x8100707bd1f2b272f9e44afd9967b730ddfda113",
    raw: "500000",
  });
});

test("decodes transferFrom()", () => {
  const input = `0x23b872dd${pad(A).slice(2)}${pad(B).slice(2)}${pad("3e8").slice(2)}`;
  assert.deepEqual(decodeTokenCall({ from: C, to: USDT, input }), { kind: "erc20", token: USDT, from: A, to: B, raw: "1000" });
});

test("other calls and plain sends are not token transfers", () => {
  assert.equal(decodeTokenCall({ from: A, to: B, input: "0x" }), null);
  assert.equal(decodeTokenCall({ from: A, to: B, input: "0x4e71d92d" }), null);
  assert.equal(decodeTokenCall({ from: A, to: null, input: "0xa9059cbb" }), null);
});

test("decodes Transfer logs when a receipt has them", () => {
  const [t] = decodeTransfers([{ address: USDT, topics: [TRANSFER_TOPIC, pad(A), pad(B)], data: pad("7a120") }]);
  assert.deepEqual(t, { token: USDT, from: A, to: B, kind: "erc20", raw: "500000" });
  assert.deepEqual(decodeTransfers(undefined), []);
});

test("status values", () => {
  assert.equal(txStatus("success"), "success");
  assert.equal(txStatus("0x1"), "success");
  assert.equal(txStatus("reverted"), "failed");
  assert.equal(txStatus(0), "failed");
  assert.equal(txStatus(undefined), "unknown");
});

test("transaction template", () => {
  const tx = { status: "success", block: "83957706", transfers: [{ kind: "token", from: A, to: B, amount: "0.50", symbol: "USDT" }] };
  assert.equal(txTemplate(tx, "en"), "From 0x1111…1111 to 0x4444…4444: 0.50 USDT. Confirmed in block 83957706, status: success.");
  assert.equal(
    txTemplate({ ...tx, status: "failed" }, "en"),
    "No money or tokens moved in this transaction. Included in block 83957706, but it failed, so nothing moved.",
  );
  assert.match(
    txTemplate({ status: "success", block: "1", transfers: [], contractCall: C }, "en"),
    /^This transaction called a contract \(0x9999…9999\)\. It isn't a simple payment/,
  );
  assert.match(txTemplate(tx, "sw"), /^Kutoka 0x1111…1111 kwenda 0x4444…4444: 0\.50 USDT\./);
});
