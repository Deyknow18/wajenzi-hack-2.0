// End-to-end tests against the real Express app in fixture mode: no Celina
// credits, no Claude calls.

import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import { createApp } from "../src/app.js";

let server;
let base;

before(async () => {
  process.env.USE_FIXTURES = "true";
  delete process.env.ANTHROPIC_API_KEY; // never call Claude from tests
  delete process.env.ADMIN_TOKEN;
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

test("active, verified sample wallet is green", async () => {
  const { status, body } = await post("/api/check", { address: "0x1111111111111111111111111111111111111111", lang: "en" });
  assert.equal(status, 200);
  assert.equal(body.verdict, "green");
  assert.ok(body.reasons.includes("Verified human (GoodDollar)"));
  assert.ok(body.reasons.includes("Sent 142 transactions"));
  assert.deepEqual(body.facts.stablecoins, [{ symbol: "USDm", amount: "85.00" }]);
  assert.equal(body.facts.celo, "1.20");
  assert.equal(body.summarySource, "template");
  assert.match(body.summary, /^This wallet looks normal\./);
  assert.equal(typeof body.checkedAt, "string");
});

test("second check of the same address is served from cache", async () => {
  const address = "0x1111111111111111111111111111111111111111";
  await post("/api/check", { address });
  const { body } = await post("/api/check", { address: address.toUpperCase().replace("0X", "0x") });
  assert.equal(body.cached, true);
});

test("unknown address in fixture mode is a brand-new wallet", async () => {
  const { body } = await post("/api/check", { address: "0x2222222222222222222222222222222222222222" });
  assert.equal(body.verdict, "yellow");
  assert.equal(body.signals[0].code, "brand_new");
});

test("token contract is yellow", async () => {
  const { body } = await post("/api/check", { address: "0x765DE816845861e75A25fCA122bb6898B8B1282a" });
  assert.equal(body.verdict, "yellow");
  assert.equal(body.facts.isContract, true);
});

test("low-reputation wallet is red", async () => {
  const { body } = await post("/api/check", { address: "0x3333333333333333333333333333333333333333" });
  assert.equal(body.verdict, "red");
});

test("Swahili reasons and summary", async () => {
  const { body } = await post("/api/check", { address: "0x1111111111111111111111111111111111111111", lang: "sw" });
  assert.ok(body.reasons.includes("Imetuma miamala 142"));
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

test("sample transaction is explained", async () => {
  const hash = "0xaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";
  const { status, body } = await post("/api/tx", { hash, lang: "en" });
  assert.equal(status, 200);
  assert.equal(body.status, "success");
  assert.equal(body.block, "31415926");
  assert.equal(body.transfers.length, 1);
  assert.equal(body.transfers[0].symbol, "USDm");
  assert.equal(body.transfers[0].amount, "20.00");
  assert.equal(
    body.summary,
    "From 0x1111…1111 to 0x4444…4444: 20.00 USDm. Confirmed in block 31415926, status: success.",
  );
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
    const address = "0x1111111111111111111111111111111111111111";
    assert.equal((await post("/api/check", { address }, url)).status, 200);
    assert.equal((await post("/api/check", { address }, url)).status, 200);
    const third = await post("/api/check", { address }, url);
    assert.equal(third.status, 429);
    assert.match(third.body.error, /Too many checks/);
  } finally {
    limited.close();
  }
});
