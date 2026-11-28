// End-to-end tests against the real Express app in fixture mode, using Celina
// responses captured on Celo mainnet. No Celina credits, no Claude calls.

import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { createApp } from "../src/app.js";

const AGENT = "0x6446ad9821021eeb9f85b8a18b0153d58166d161"; // 576 txs, AgentKarma 85
const SENDER = "0x01500cf913bc2b5b818247e46f69f6bc65ca0e54"; // 225 txs, no AgentKarma record
const FRESH = "0xa50aa506cb8f77fbbd7334bbe6c6be2b5ed06850"; // never used
const USDM = "0x765DE816845861e75A25fCA122bb6898B8B1282a"; // token contract
const PAYMENT = "0x472ee5b14bf15e7e35eeb5c9ab806f8b28a58a2f4ebf91bd296ebc38b078dbb8"; // 0.50 USDT

let server;
let base;

before(async () => {
  process.env.USE_FIXTURES = "true";
  delete process.env.ANTHROPIC_API_KEY; // never call Claude from tests
  delete process.env.ADMIN_TOKEN;
  delete process.env.TOKEN_SYMBOLS;
  server = createApp({ rateLimitPerMinute: 0 }).listen(0, "127.0.0.1");
  await once(server, "listening");
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => server.close());

async function post(path, body, baseUrl = base) {
  const res = await fetch(baseUrl + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
}

test("busy wallet with good reputation is green", async () => {
  const { status, body } = await post("/api/check", { address: AGENT, lang: "en" });
  assert.equal(status, 200);
  assert.equal(body.verdict, "green");
  assert.deepEqual(body.reasons.slice(0, 2), ["Sent 576 transactions", "Good AgentKarma reputation (85/100)"]);
  assert.ok(body.reasons.includes("Not verified as a unique human"));
  assert.equal(body.facts.celo, "349.81");
  assert.deepEqual(body.facts.reputation, { score: 0.85, tier: "Very Good" });
  assert.equal(body.summarySource, "template");
  assert.match(body.summary, /^This wallet looks normal\. Sent 576 transactions\./);
});

test("no AgentKarma record is 'no record', not a failed check", async () => {
  const { body } = await post("/api/check", { address: SENDER });
  assert.equal(body.verdict, "green");
  assert.deepEqual(body.facts.reputation, { score: null, tier: null });
  assert.ok(!body.reasons.includes("Couldn't check reputation"));
  assert.deepEqual(body.facts.stablecoins, [{ symbol: "USDT", amount: "0.05" }]);
});

test("second check of the same address is served from cache", async () => {
  await post("/api/check", { address: SENDER });
  const { body } = await post("/api/check", { address: SENDER.toUpperCase().replace("0X", "0x") });
  assert.equal(body.cached, true);
});

test("brand-new wallet is yellow", async () => {
  const { body } = await post("/api/check", { address: FRESH });
  assert.equal(body.verdict, "yellow");
  assert.equal(body.signals[0].code, "brand_new");
  assert.ok(body.reasons.includes("Holds no CELO or stablecoins"));
});

test("token contract is yellow", async () => {
  const { body } = await post("/api/check", { address: USDM });
  assert.equal(body.verdict, "yellow");
  assert.equal(body.facts.isContract, true);
  assert.equal(body.signals[0].code, "contract");
});

test("Swahili reasons and summary", async () => {
  const { body } = await post("/api/check", { address: AGENT, lang: "sw" });
  assert.ok(body.reasons.includes("Imetuma miamala 576"));
  assert.match(body.summary, /^Pochi hii inaonekana ya kawaida\./);
});

test("invalid address is rejected before any lookup", async () => {
  const { status, body } = await post("/api/check", { address: "0x123" });
  assert.equal(status, 400);
  assert.match(body.error, /doesn't look like a Celo address/);
});

test("malformed JSON gets a readable error", async () => {
  const { status, body } = await post("/api/check", "{not json");
  assert.equal(status, 400);
  assert.equal(typeof body.error, "string");
});

test("real USDT payment is explained", async () => {
  const { status, body } = await post("/api/tx", { hash: PAYMENT, lang: "en" });
  assert.equal(status, 200);
  assert.equal(body.status, "success");
  assert.equal(body.block, "83957706");
  assert.equal(body.contractCall, null);
  assert.equal(body.transfers.length, 1);
  assert.deepEqual(
    { symbol: body.transfers[0].symbol, amount: body.transfers[0].amount, to: body.transfers[0].to },
    { symbol: "USDT", amount: "0.50", to: "0x8100707bd1f2b272f9e44afd9967b730ddfda113" },
  );
  assert.equal(body.summary, "From 0x0150…0e54 to 0x8100…a113: 0.50 USDT. Confirmed in block 83957706, status: success.");
});

test("unknown transaction is a readable 404", async () => {
  const { status, body } = await post("/api/tx", { hash: `0x${"b".repeat(64)}`, lang: "en" });
  assert.equal(status, 404);
  assert.match(body.error, /couldn't find that transaction/);
});

test("invalid hash is rejected", async () => {
  const { status } = await post("/api/tx", { hash: "0xabc" });
  assert.equal(status, 400);
});

test("health check, samples and static page", async () => {
  assert.deepEqual(await (await fetch(`${base}/healthz`)).json(), { ok: true, mode: "fixtures" });
  const samples = await (await fetch(`${base}/api/samples`)).json();
  assert.ok(samples.wallets.length >= 1 && samples.transactions.length >= 1);
  const page = await fetch(`${base}/`);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /Smart Crypto/);
});

test("every sample works in fixture mode", async () => {
  const samples = await (await fetch(`${base}/api/samples`)).json();
  for (const w of samples.wallets) assert.equal((await post("/api/check", { address: w.address })).status, 200, w.address);
  for (const t of samples.transactions) assert.equal((await post("/api/tx", { hash: t.hash })).status, 200, t.hash);
});

test("admin page is hidden unless ADMIN_TOKEN is set and given", async () => {
  assert.equal((await fetch(`${base}/admin`)).status, 404);
  process.env.ADMIN_TOKEN = "s3cret-token";
  try {
    assert.equal((await fetch(`${base}/admin?token=wrong`)).status, 404);
    const res = await fetch(`${base}/admin.json?token=s3cret-token`);
    assert.equal(res.status, 200);
    assert.equal((await res.json()).mode, "fixtures");
  } finally {
    delete process.env.ADMIN_TOKEN;
  }
});

test("rate limit returns 429 with a readable message", async () => {
  const limited = createApp({ rateLimitPerMinute: 2 }).listen(0, "127.0.0.1");
  await once(limited, "listening");
  const url = `http://127.0.0.1:${limited.address().port}`;
  try {
    assert.equal((await post("/api/check", { address: AGENT }, url)).status, 200);
    assert.equal((await post("/api/check", { address: AGENT }, url)).status, 200);
    const third = await post("/api/check", { address: AGENT }, url);
    assert.equal(third.status, 429);
    assert.match(third.body.error, /Too many checks/);
  } finally {
    limited.close();
  }
});
