# Fixtures

Saved Celina responses. With `USE_FIXTURES=true` (or `npm run demo`), the app reads these files instead of calling Celina, so it costs no credits.

- Build the UI all day without spending credits.
- If Celina is down during judging, set `USE_FIXTURES=true` on PrimeCloud and the sample buttons still work.

## Layout

```text
fixtures/<tool>/<address, hash or symbol, lowercased>.json
fixtures/<tool>/_default.json   used when there is no file for that address
```

`_default.json` describes a brand-new, empty wallet, so any address you type in fixture mode gets a "Be careful" result.

## These first files are synthetic

The Celina docs describe each tool's result in words but give no example JSON, so these files were written from those descriptions. Their field names are educated guesses, and the `0x1111…`, `0x3333…` and `0xaaaa…` values are placeholders, not real wallets.

Replace them with real responses as soon as you have a Celina key:

```bash
npm run capture -- catalog                      # free: confirms tool names and inputs
npm run capture -- wallet 0xRealWalletAddress   # 4 credits: all four wallet tools
npm run capture -- tx 0xRealTransactionHash     # 1 credit
npm run capture -- tokens                       # 1 credit per symbol in TOKEN_SYMBOLS
npm run capture -- get_account address=0x...    # any single tool, 1 credit
```

Each command prints the response and saves it here. Then:

1. Compare the real field names with what [src/facts.js](../src/facts.js) and [src/tx.js](../src/tx.js) read, and tighten the readers.
2. Put the same addresses and hash into [src/samples.js](../src/samples.js), so fixture mode and live mode match.
3. Delete the placeholder files.
