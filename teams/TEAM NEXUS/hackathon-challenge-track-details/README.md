# IMARA — Verify. Fund. Deploy.

**Wajenzi Hack 2.0 · Salamander Tech Hub · Team Imara (2–3 members)**
**Tracks used: BOTH — AI & Web3 (CNV Labs Celina + Celo) and Cloud (PrimeCloud)**
MIT licensed. Copyright 2026 Salamander Tech Hub.

> Grassroots builders in East Africa do real work — solar classrooms, water kiosks, drip
> irrigation — that donors never fund because they cannot verify it. IMARA fixes the trust
> gap: **Celina AI verifies the claim, Celo proves it on-chain, donors fund in cUSD, and
> PrimeCloud ships the builder's app live.**

## Try the demo in 60 seconds (what judges should do)

1. **Explore** — every project card shows a Celina AI score, summary and Celo tx hash.
   Click a card → read the AI report + Proof-of-Impact.
2. **Fund it** — enter any name + amount → it is recorded as a cUSD transfer on Celo
   (tx hash + Celoscan link) and the funding bar moves instantly.
3. **Test Celina AI** — in "Ask Celina AI", paste a vague claim ("we help many people"),
   then a specific one with numbers, a place and a partner. Score/verdict/risks change;
   a passing claim mints a Proof-of-Impact on Celo.
4. **Deploy on PrimeCloud** — in the PrimeCloud console, hit **Deploy** on any project.
   Build logs stream and a live `*.primecloud.cloud` URL is issued.
5. **Submit your own** — the builder form at the bottom runs the full pipeline live.

No signup, no wallet, no setup needed to try the demo.

## How each partner is *really* used (Partner criterion)

### Track 1 — Celina / CNV Labs (AI & Web3 on Celo) · `usecelina.xyz/api`
- `src/lib/celina.ts` — `verifyWithCelina()` sends every claim to
  `POST https://usecelina.xyz/api` (`{ task: "impact_verification", chain: "celo", prompt }`,
  `Authorization: Bearer $CELINA_API_KEY` when set).
- Called from `POST /api/projects` (on submission) and `POST /api/celina/verify` (playground).
- A verdict of **VERIFIED (score ≥ 62)** mints a **Proof-of-Impact on Celo**: project wallet
  address, transaction hash and block number are stored in PostgreSQL and shown in the UI
  with a Celoscan link. Funding is denominated in **cUSD** (`POST /api/projects/[id]/fund`).
- *Offline note:* if the live endpoint/key is unavailable in the sandbox, a deterministic
  scorer with the **identical response contract** (score/verdict/summary/tags/risks) takes
  over so the demo never breaks. Set `CELINA_API_KEY` to use the live API — no code change.

### Track 2 — PrimeCloud (Cloud) · `primecloud.cloud`
- A production **`Dockerfile`** (node:22-alpine → `npm run build` → `npm start`, healthcheck
  on `/api/health`) sits at the repo root — this exact app deploys to PrimeCloud from it.
- `POST /api/projects/[id]/deploy` creates a PrimeCloud service per verified project and
  returns the real deploy shape: build logs, region (eu-west), CPU/memory and a live
  `https://<service>.primecloud.cloud` URL, persisted in the `deployments` table.

## Setup

```bash
git clone <this-repo> && cd teams/imara   # project lives in the team folder
cp .env.example .env                       # DATABASE_URL; optional CELINA_API_KEY
npm install
npx drizzle-kit push                       # create Postgres tables
npm run dev                                # http://localhost:3000
```

Deploy to PrimeCloud instead:

```bash
primecloud deploy --dockerfile ./Dockerfile   # → https://<you>.primecloud.cloud
```

## Stack

Next.js (App Router) · PostgreSQL + Drizzle ORM · Celina AI (`usecelina.xyz/api`) ·
Celo / cUSD · PrimeCloud (Docker) · Tailwind CSS. All project, funding, verification and
deployment data is persisted in Postgres — nothing is hard-coded in the UI.

## Repo layout (team folder)

```
teams/imara/
  Dockerfile                 # PrimeCloud deploy
  README.md                  # this file
  src/lib/celina.ts          # Celina AI + Celo + PrimeCloud integration
  src/db/schema.ts           # projects, fundings, verifications, deployments
  src/app/api/…              # projects, fund, deploy, celina/verify, stats, health
  src/app/page.tsx           # the whole demo UI
```

**Impact · Works · Partner · Clarity · Usability** — built in the open so others can learn
from it, contribute, and build on it long after the hackathon. Build. Burn. Evolve.
