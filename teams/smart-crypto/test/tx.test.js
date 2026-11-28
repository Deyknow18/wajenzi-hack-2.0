import assert from "node:assert/strict";
import { test } from "node:test";
import { txTemplate } from "../src/i18n.js";
import { TRANSFER_TOPIC, decodeTransfers, receiptStatus } from "../src/tx.js";

const pad = (hex) => `0x${hex.replace(/^0x/, "").padStart(64, "0")}`;
const A = "0x1111111111111111111111111111111111111111";
const B = "0x4444444444444444444444444444444444444444";
const TOKEN = "0x765de816845861e75a25fca122bb6898b8b1282a";

test("decodes an ERC-20 Transfer log", () => {
  const [t] = decodeTransfers([
    { address: TOKEN, topics: [TRANSFER_TOPIC, pad(A), pad(B)], data: pad((20n * 10n ** 18n).toString(16)) },
  ]);
  assert.deepEqual(t, { token: TOKEN, from: A, to: B, kind: "erc20", raw: "20000000000000000000" });
});

test("decodes an ERC-721 Transfer (token id in the 4th topic)", () => {
  const [t] = decodeTransfers([{ address: TOKEN, topics: [TRANSFER_TOPIC, pad(A), pad(B), pad("2a")], data: "0x" }]);
  assert.equal(t.kind, "nft");
  assert.equal(t.tokenId, "42");
});

test("ignores other events and junk", () => {
  assert.deepEqual(decodeTransfers([{ address: TOKEN, topics: ["0x1234", pad(A), pad(B)], data: "0x" }]), []);
  assert.deepEqual(decodeTransfers(undefined), []);
  assert.deepEqual(decodeTransfers([null, { topics: "nope" }]), []);
});

test("receipt status in viem and raw RPC forms", () => {
  assert.equal(receiptStatus({ status: "success" }), "success");
  assert.equal(receiptStatus({ status: "0x1" }), "success");
  assert.equal(receiptStatus({ status: "reverted" }), "failed");
  assert.equal(receiptStatus({ status: 0 }), "failed");
  assert.equal(receiptStatus(null), "pending");
});

test("transaction template", () => {
  const tx = { status: "success", block: "31415926", transfers: [{ kind: "token", from: A, to: B, amount: "20.00", symbol: "USDm" }] };
  assert.equal(txTemplate(tx, "en"), "From 0x1111…1111 to 0x4444…4444: 20.00 USDm. Confirmed in block 31415926, status: success.");
  assert.equal(
    txTemplate({ ...tx, status: "failed" }, "en"),
    "No money or tokens moved in this transaction. Included in block 31415926, but it failed, so nothing moved.",
  );
  assert.match(txTemplate(tx, "sw"), /^Kutoka 0x1111…1111 kwenda 0x4444…4444: 20\.00 USDm\./);
});
