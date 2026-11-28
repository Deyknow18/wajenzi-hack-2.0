// Call Celina for real and save the responses as fixtures. Every call costs 1 credit.
//
//   npm run capture -- wallet 0xADDRESS        all four wallet tools (4 credits)
//   npm run capture -- tx 0xHASH               get_transaction (1 credit)
//   npm run capture -- tokens                  get_token_info for each TOKEN_SYMBOLS entry
//   npm run capture -- <tool> key=value ...    any single tool, e.g. get_account address=0x...
//
// Reads CELINA_API_KEY from .env (via npm run) or the environment.

import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { CelinaError, FIXTURES_DIR, fetchTool, fixtureName } from "../src/celina.js";
import { ADDRESS_RE, TX_HASH_RE } from "../src/format.js";

const DEFAULT_SYMBOLS = ["CELO", "USDm", "USDC", "USDT", "USAT"];
const [command, ...rest] = process.argv.slice(2);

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

let failures = 0;
for (const [tool, args] of calls) {
  try {
    const data = await fetchTool(tool, args);
    const file = path.join(FIXTURES_DIR, tool, `${fixtureName(args)}.json`);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, `${JSON.stringify(data, null, 2)}\n`);
    console.log(`\n${tool} ${JSON.stringify(args)}\n${JSON.stringify(data, null, 2)}\nSaved ${path.relative(process.cwd(), file)}`);
  } catch (err) {
    failures += 1;
    const detail = err instanceof CelinaError ? `${err.status} ${err.message}` : err.message;
    console.error(`\n${tool} ${JSON.stringify(args)} failed: ${detail}`);
  }
}
process.exit(failures ? 1 : 0);
