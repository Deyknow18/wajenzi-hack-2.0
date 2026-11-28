# Fixtures

Saved Celina responses. With `USE_FIXTURES=true` (or `npm run demo`), the app reads these files instead of calling Celina, so it costs no credits.

- Build the UI all day without spending credits.
- If Celina is down during judging, set `USE_FIXTURES=true` on PrimeCloud and the sample buttons still work.

## Layout

```text
fixtures/<tool>/<address, hash or symbol, lowercased>.json
fixtures/<tool>/_default.json   used when there is no file for that address
fixtures/_catalog.json          Celina's live tool list (GET /v1/tools)
```

A file shaped like `{ "__error": { "status": 400, "message": "..." } }` replays a Celina error. For example, `get_agentkarma_reputation/_default.json` replays the 400 "Not found" that Celina returns for an address with no AgentKarma record.

## Where they came from

Every file for a specific address, hash or symbol is a real response from Celina's API on Celo mainnet, captured on 2026-11-28. The `_default.json` files were written by hand in the same shape, and describe an unused wallet.

## Capture more

```bash
npm run capture -- catalog                      # free: confirms tool names and inputs
npm run capture -- wallet 0xRealWalletAddress   # 4 credits: all four wallet tools
npm run capture -- tx 0xRealTransactionHash     # 1 credit
npm run capture -- tokens                       # 1 credit per symbol in TOKEN_SYMBOLS
npm run capture -- get_account address=0x...    # any single tool, 1 credit
```

Each command prints the response and saves it here. Add new sample addresses to [src/samples.js](../src/samples.js) so the page offers them.
