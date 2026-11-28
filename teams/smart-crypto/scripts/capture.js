// Call Celina for real and save the responses as fixtures. Every tool call costs 1 credit.
//
//   npm run capture -- catalog                 the live tool list and inputs (free, no credits)
//   npm run capture -- wallet 0xADDRESS        all four wallet tools (4 credits)
//   npm run capture -- tx 0xHASH               get_transaction (1 credit)
//   npm run capture -- tokens                  get_token_info for each TOKEN_SYMBOLS entry
//   npm run capture -- <tool> key=value ...    any single tool, e.g. get_account address=0x...
//
// Reads CELINA_API_KEY from .env (via npm run) or the environment.

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { CelinaError, FIXTURES_DIR, fetchCatalog, fetchTool, fixtureName, isNotFound } from "../src/celina.js";
import { ADDRESS_RE, TX_HASH_RE } from "../src/format.js";

const DEFAULT_SYMBOLS = ["CELO", "USDm", "KESm", "USDC", "USDT", "USAT"];
// The Celina tools this app calls, and the inputs it sends to each.
const USED_TOOLS = {
  get_account: ["address"],
  get_stablecoin_balances: ["address"],
  check_humanness: ["address"],
  get_agentkarma_reputation: ["address"],
  get_transaction: ["hash"],
  get_token_info: ["token"],
};
const [command, ...rest] = process.argv.slice(2);

if (command === "catalog") {
  try {
    const catalog = await fetchCatalog();
    const file = path.join(FIXTURES_DIR, "_catalog.json");
    await writeFile(file, `${JSON.stringify(catalog, null, 2)}\n`);
    const tools = Array.isArray(catalog?.tools) ? catalog.tools : [];
    console.log(`Celina lists ${tools.length} tools. Saved ${path.relative(process.cwd(), file)} (no credits used).\n`);
    for (const [name, sent] of Object.entries(USED_TOOLS)) {
      const tool = tools.find((t) => t?.name === name);
      if (!tool) {
        console.log(`MISSING  ${name}: not in the catalog, so the app's call to it will fail`);
        continue;
      }
      console.log(`ok       ${name} (we send: ${sent.join(", ")})\n         inputs: ${JSON.stringify(tool.inputs)}`);
    }
    process.exit(0);
  } catch (err) {
    console.error(`Catalog request failed: ${err instanceof CelinaError ? `${err.status} ${err.message}` : err.message}`);
    process.exit(1);
  }
}

function plan() {
  if (command === "wallet") {
    const address = rest[0];
    if (!ADDRESS_RE.test(address ?? "")) fail("Usage: npm run capture -- wallet 0xADDRESS");
    const args = { address: address.toLowerCase() };
    return ["get_account", "get_stablecoin_balances", "check_humanness", "get_agentkarma_reputation"].map((tool) => [tool, args]);
  }
  if (command === "tx") {
    const hash = rest[0];
    if (!TX_HASH_RE.test(hash ?? "")) fail("Usage: npm run capture -- tx 0xHASH");
    return [["get_transaction", { hash: hash.toLowerCase() }]];
  }
  if (command === "tokens") {
    const symbols = (process.env.TOKEN_SYMBOLS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
    return (symbols.length ? symbols : DEFAULT_SYMBOLS).map((token) => ["get_token_info", { token }]);
  }
  if (command && /^[a-z_]+$/.test(command)) {
    const args = Object.fromEntries(
      rest.map((pair) => {
        const i = pair.indexOf("=");
        if (i < 1) fail(`Expected key=value, got "${pair}"`);
        const value = pair.slice(i + 1);
        return [pair.slice(0, i), value === "true" ? true : value === "false" ? false : value];
      }),
    );
    return [[command, args]];
  }
  fail("Usage: npm run capture -- wallet 0xADDRESS | tx 0xHASH | tokens | <tool> key=value ...");
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

const calls = plan();
console.log(`Making ${calls.length} Celina call(s), ${calls.length} credit(s).`);

async function save(tool, args, data) {
  const file = path.join(FIXTURES_DIR, tool, `${fixtureName(args)}.json`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, `${JSON.stringify(data, null, 2)}\n`);
  return path.relative(process.cwd(), file);
}

let failures = 0;
for (const [tool, args] of calls) {
  try {
    const data = await fetchTool(tool, args);
    const file = await save(tool, args, data);
    console.log(`\n${tool} ${JSON.stringify(args)}\n${JSON.stringify(data, null, 2)}\nSaved ${file}`);
  } catch (err) {
    if (isNotFound(err)) {
      // "No record" is a real answer (and it cost a credit), so keep it as a fixture too.
      const file = await save(tool, args, { __error: { status: err.status, message: err.message } });
      console.log(`\n${tool} ${JSON.stringify(args)}: no record (${err.status} ${err.message})\nSaved ${file}`);
      continue;
    }
    failures += 1;
    const detail = err instanceof CelinaError ? `${err.status} ${err.message}` : err.message;
    console.error(`\n${tool} ${JSON.stringify(args)} failed: ${detail}`);
  }
}
process.exit(failures ? 1 : 0);
