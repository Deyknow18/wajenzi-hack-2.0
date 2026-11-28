# Smart Crypto

**Check a Celo wallet before you send money, in English or Swahili.**

Paste a wallet address and Smart Crypto tells you, in plain words, whether it looks safe to pay: **green** (looks OK), **yellow** (be careful) or **red** (high risk), with the reasons. Paste a transaction hash and it tells you who sent what to whom, and whether it went through.

| | |
|---|---|
| **Live demo** | [wajenzi-hack-2-0.primecloud.cloud](https://wajenzi-hack-2-0.primecloud.cloud/) |
| **Partners** | [Celina](https://usecelina.xyz) (AI & Web3) and [PrimeCloud](https://primecloud.cloud) (Cloud) |
| **Languages** | English, Kiswahili |

## Team

Team name: **Smart Crypto**

- Keith ([Keithclinton](https://github.com/Keithclinton))
- Claire Mutindi ([claire-bit](https://github.com/claire-bit))
- Robert ([dev-roba](https://github.com/dev-roba))
- Timothy Mutwiri ([Rensytimsy](https://github.com/Rensytimsy))

## The problem

More people now get paid and send money in stablecoins on Celo. One wrong address, or a scammer's fresh wallet, and the money is gone for good. Block explorers show long hex strings and technical terms that most people can't read, so they send and hope.

## Try it in 30 seconds

1. Open the live demo link above.
2. Tap a sample: **Busy wallet, good reputation** shows green, while **Brand-new wallet** and **Token contract (USDm)** show yellow. All the samples are real Celo mainnet addresses.
3. Tap **SW** at the top to read the same result in Kiswahili.
4. Open **Explain a transaction** and tap **USDT payment**.

Or type any Celo mainnet address. A result is saved for 15 minutes, so checking it again is instant.

## How we use the partners

### Celina: the facts

Each wallet check makes four Celina API calls on Celo mainnet at the same time:

| Celina tool | What it tells us | How we use it |
|---|---|---|
| `get_account` | Transactions sent, CELO balance, whether it's a smart contract | Brand-new wallets and contracts get a warning; active wallets count in their favour |
| `get_stablecoin_balances` | USDm, USDC, USDT and other stablecoin holdings | Shown for context |
| `check_humanness` | Verified as a unique human by Self or GoodDollar | Counts in the wallet's favour |
| `get_agentkarma_reputation` | AgentKarma reputation score, out of 100 | A low score makes the verdict red |

The transaction explainer uses `get_transaction` (sender, recipient, call data, block and status) and `get_token_info` (each token's contract address and decimals). A direct payment is a call to a token's `transfer` function, so we decode who was paid and how much straight from the call data. It recognises CELO, USDm, KESm, USDC, USDT and USAT.

### PrimeCloud: hosting

The whole app (web page and API) is one container built from [Dockerfile](Dockerfile) and deployed on PrimeCloud. The Celina and Claude keys are set as PrimeCloud environment variables, so they stay on the server and never reach the browser.

### Claude: plain-language summaries

Plain code decides the verdict, not AI. Claude only rewrites the facts and verdict as 2–3 plain sentences in the chosen language. If the AI is switched off, slow (over 5 seconds) or unavailable, the app writes the summary from a template, so the demo always works.

## How the verdict is decided

| Signal | Effect |
|---|---|
| AgentKarma reputation below 30/100 | **Red** |
| Brand-new wallet (never sent a transaction) | **Yellow** |
| Fewer than 5 transactions sent | **Yellow** |
| It's a smart contract, not a person's wallet | **Yellow** |
| 5 or more transactions sent | Good sign |
| Verified human (Self or GoodDollar) | Good sign |
| AgentKarma reputation 70/100 or higher | Good sign |
| Balances, missing reputation record | Shown, no effect |

Any red signal makes the result red. Otherwise any yellow signal makes it yellow. A result is green only when there is at least one good sign and nothing worrying. The thresholds live in [src/rules.js](src/rules.js).

```text
Browser ──> Smart Crypto container on PrimeCloud ──> Celina API (Celo mainnet facts)
             page + /api/check + /api/tx        └─> Claude API (plain-language summary)
```

## Security and privacy

- **Keys stay on the server.** The Celina key (and the optional Claude key) exist only as PrimeCloud environment variables. They are not in the code, the Docker image or the web page, and the browser only talks to our own server.
- **No secrets in the repository.** `.env` files are ignored by git, and the only one committed is `.env.example`, with empty values.
- **No personal data.** There are no accounts and no database. The app looks up public Celo addresses and keeps results in memory for 15 minutes.
- **Limits against abuse.** Each visitor can make about 10 checks a minute, and paid Celina calls stop at a daily cap.
- **A locked admin page.** The credit counter at `/admin` returns "Not found" unless you have the admin token, and it shows only counts.
- **Least privilege.** The container runs as the unprivileged `node` user.

## Limitations

- Celo mainnet only, because that is what Celina's API reads.
- A green result is a guide, not a guarantee. A scammer can use a wallet that looks normal.
- Most wallets have no humanness or reputation record yet, so the verdict often rests on activity alone.
- The transaction explainer reads direct payments: CELO sends and token `transfer` calls. For anything else, such as a swap, it says a contract was called but can't list what moved, because Celina's `get_transaction` doesn't return the event logs.

## Run it yourself

You need Node.js 22 or newer.

```bash
cd teams/smart-crypto
npm install
npm run demo        # saved sample data, no keys needed: http://localhost:8000
```

To use live Celo data, copy `.env.example` to `.env`, add your `CELINA_API_KEY` from [console.usecelina.xyz](https://console.usecelina.xyz), and optionally `ANTHROPIC_API_KEY` for AI summaries. Then:

```bash
npm run dev         # live Celina calls, restarts when you edit code
npm test            # runs on saved data only: no credits, no AI calls
```

With Docker:

```bash
docker build -t smart-crypto teams/smart-crypto
docker run -p 8000:8000 -e USE_FIXTURES=true smart-crypto
```

## Deploy on PrimeCloud

1. Push this repository to GitHub.
2. In the PrimeCloud console, create an application from the GitHub repository. Choose your branch and set the Dockerfile path to `teams/smart-crypto/Dockerfile`.
   - If the build fails because it can't find `package.json`, PrimeCloud is building from the repository root. Instead, build the image locally, push it to a registry such as `ghcr.io`, and deploy it with the "container image" option.
3. Set the target port to `8000` (the app also reads `$PORT`). Use `/healthz` as the health check path.
4. In the Environment tab, add `CELINA_API_KEY`, and optionally `ANTHROPIC_API_KEY`, `ADMIN_TOKEN` and `CREDIT_LIMIT_DAILY`.
5. Put the `*.primecloud.cloud` URL in the table at the top of this README.

The PrimeCloud trial lasts 72 hours, and trial containers sleep after 15 minutes without visitors. Deploy close to judging, and open the link once before judges arrive so it's awake.

## Configuration

| Variable | Default | What it does |
|---|---|---|
| `CELINA_API_KEY` | required for live data | Celina API key (`celina_…`) |
| `ANTHROPIC_API_KEY` | empty (summaries come from templates) | Turns on AI summaries |
| `USE_FIXTURES` | `false` | `true` serves saved responses from [fixtures/](fixtures/) and spends no credits |
| `PORT` | `8000` | Port to listen on (PrimeCloud sets it) |
| `RATE_LIMIT_PER_MIN` | `10` | Checks per minute per visitor (`0` turns it off) |
| `CREDIT_LIMIT_DAILY` | none | Stops paid Celina calls after this many today |
| `ADMIN_TOKEN` | none | Turns on `/admin?token=…`, a page counting credits used |
| `LLM_MODEL` | `claude-opus-5-5` | Claude model for summaries |
| `LLM_TIMEOUT_MS` | `5000` | How long to wait for the AI before falling back to the template |
| `TOKEN_SYMBOLS` | `CELO,USDm,KESm,USDC,USDT,USAT` | Tokens the transaction explainer can name |
| `CELINA_CONCURRENCY` | `1` | Celina calls at once. Celina returned errors to parallel calls, so the default is one at a time |

### Celina credits

Each Celina call costs 1 credit, and the free plan has 200 credits a month. A fresh wallet check uses 4 credits (a "no reputation record" answer costs a credit too), so the free plan covers about 50 new wallets. Explaining a transaction costs 1 credit, plus 6 once per restart to load the token list. Several things stretch that:

- Results are cached for 15 minutes, and token details until restart, so repeat checks are free.
- Each visitor can make about 10 checks a minute.
- `CREDIT_LIMIT_DAILY` puts a hard cap on paid calls per day.
- If credits run out or Celina is down, set `USE_FIXTURES=true` and the sample buttons keep working.

## Project layout

```text
teams/smart-crypto/
├── Dockerfile, .env.example, package.json
├── src/
│   ├── server.js     start-up, port, graceful shutdown
│   ├── app.js        routes: /api/check, /api/tx, /healthz, /admin
│   ├── celina.js     Celina client: cache, credit counter, fixture mode
│   ├── check.js      wallet check: four Celina calls, then the rules
│   ├── facts.js      raw Celina responses -> simple facts
│   ├── rules.js      facts -> green / yellow / red and reasons
│   ├── tx.js         transaction explainer: decodes token transfers
│   ├── summarize.js  Claude summary with template fallback
│   ├── i18n.js       English and Swahili text
│   └── samples.js    the sample buttons
├── public/           the web page (HTML, CSS, JS; no build step)
├── fixtures/         saved Celina responses for offline use
├── scripts/capture.js  saves real Celina responses as fixtures
└── test/             unit and API tests
```

## License

MIT, like the rest of this repository.
