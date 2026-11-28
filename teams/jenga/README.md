# Kura - AI-Audited, Sybil-Proof On-Chain Voting System

> **Build Open. Build Africa.**  
> Built by **Team Jenga** for **Wajenzi Hack 2.0** (Salamander Tech Hub).

---

## Team Information

* **Team Name:** Jenga
* **Product Name:** Kura (Swahili for "vote" or "ballot")
* **Track:** AI & Web3 (Powered by Celina) & Cloud (Powered by PrimeCloud)
* **Team Members:**
  * Bethwel ([@bethwel3001](https://github.com/bethwel3001))

---

## What We Built

Kura is a decentralized, AI-augmented voting and collective decision-making platform designed to eliminate election fraud, voter apathy, and misinformation across Africa and emerging markets.

### The Problem

Elections and collective decisions—whether in university student unions, agricultural cooperatives (SACCOs), grassroots communities, or DAO public goods funding—suffer from two structural vulnerabilities:

1. **Voter Fraud and Centralized Manipulation:** Duplicate voter registration, ghost voters, bot clusters, and opaque central tally databases erode trust in democratic outcomes.
2. **Voter Apathy and Misinformation:** Candidates publish dense 40-page manifestos or complex legal resolutions that regular voters rarely have the time to audit. Decisions are often made based on slogans rather than objective policy scrutiny.

### The Solution

Kura connects AI agent intelligence with the Celo blockchain and Celina API into a transparent, accessible 4-stage voting pipeline:

1. **AI Manifesto Auditor:** An impartial AI policy agent digests candidate manifestos and referendum resolutions. Voters can ask natural-language questions (e.g., *"Compare candidates on student bursaries"* or *"Which candidate poses the highest budget deficit risk?"*) and receive objective, citation-backed analyses.
2. **Sybil-Resistant Voter Verification via Celina:** Before casting a ballot, the voter's Celo address is authenticated against GoodDollar's Proof-of-Humanity registry via the Celina API (`POST /v1/verify_gooddollar_identity`). Only authenticated, unique living humans can vote, preventing bot farms and duplicate ballots (**1 Verified Human = 1 Vote**).
3. **Cryptographically Verifiable Ballots on Celo:** Votes are recorded directly into the Celo state with sub-cent gas fees (~$0.001), generating an immutable cryptographic receipt for every voter.
4. **Live Public Audit Ledger:** An unalterable real-time tally open to any observer, media, or auditor. No midnight server blackouts or disputed spreadsheet modifications.

---

## Design Philosophy

Inspired by minimalist component design systems (such as bencho.dev), Kura prioritizes:
* **High Information Density:** Clean typography (Inter and JetBrains Mono), neutral borders, and monochromatic dark surfaces.
* **Radical Simplicity:** Zero decorative fluff, zero emojis, and zero unnecessary visual distraction.
* **Tactile Verification:** Instant telemetry, copyable cryptographic transaction hashes, and live on-chain inclusion proofs.

---

## Architecture and Protocol Flow

```mermaid
flowchart TD
    subgraph Candidates ["1. Election Setup"]
        C1["Candidate Manifestos and Pledges"]
        C2["Referendum Clauses and Resolutions"]
    end

    subgraph AI ["2. AI Election Auditor"]
        Agent["Kura AI Policy Agent"]
        C1 --> Agent
        C2 --> Agent
        VoterQ["Voter: 'Compare candidates on student bursaries'"] --> Agent
        Agent --> Analysis["Objective Fact-Check and Trade-off Analysis"]
    end

    subgraph Verification ["3. Celina Humanity Gate"]
        Wallet["Voter Celo Wallet"]
        Celina["Celina API: verify_gooddollar_identity"]
        Wallet --> Celina
        Celina -->|Verified Human| Eligible["Ballot Granted (1 Human = 1 Vote)"]
        Celina -->|Bot or Duplicate| Blocked["Access Denied (Sybil Detected)"]
    end

    subgraph Blockchain ["4. Celo On-Chain Execution"]
        Eligible --> CastVote["Cast Ballot Transaction"]
        CastVote --> CeloNet["Celo Blockchain (~$0.001 fee)"]
        CeloNet --> Receipt["Cryptographic Ballot Receipt"]
        CeloNet --> LiveLedger["Live Public Tally Dashboard"]
    end
```

---

## Partner Technology Integrations

### 1. Celina API (https://api.usecelina.xyz) - AI & Web3
Kura integrates with the Celina Tool Catalog and MCP API to ground agent decisions and voter rights in on-chain state:
* **`POST /v1/verify_gooddollar_identity`**: Gating mechanism for Sybil resistance. Verifies that the voter is a live, whitelisted human via GoodDollar decentralized identity on Celo.
* **`POST /v1/get_network_status`**: Audits Celo block height, gas parameters, and network latency prior to submitting ballots.
* **`POST /v1/get_token_balances`**: Checks wallet staking eligibility, community token balances, or governance token holdings where token-weighted voting is configured.
* **Celina Tool Inspector:** A built-in telemetry panel allowing judges and developers to inspect live JSON request/response payloads, latency, and tool statuses in real time.

### 2. PrimeCloud - Cloud Container Deployment
* Kura is fully containerized via a production-grade multi-stage `Dockerfile` (`node:22-alpine` builder + `nginx:alpine` runtime).
* Deployed directly to [PrimeCloud](https://primecloud.cloud/) for scalable, high-availability public access.

---

## Key Features

* **Interactive AI Policy Checker:** Chat in plain English to interrogate candidate stances, budget feasibility, and historical pledges.
* **Ethos Calibration:** Select voter personas (*Pragmatic Builder*, *Fiscal Guardian*, *Welfare & Equity*) to calculate personalized manifesto alignment scores.
* **Side-by-Side Policy Matrix:** Compare candidate pledges across all categories in an organized tabular matrix.
* **1-Human-1-Vote Guarantee:** Zero bot manipulation via Celina's GoodDollar identity verification.
* **Live Tamper-Proof Tally:** Instant updates as ballots are signed on-chain.
* **Zero-Knowledge Inclusion Proof:** Voters can search their anonymized voter hash or transaction hash to verify their ballot was counted without exposing their secret vote.

---

## Live Demo and Links

* **Live Demo:** `https://kura.primecloud.cloud` *(Deployed link)*
* **GitHub Repository:** [wajenzi-hack-2.0 / teams/jenga](https://github.com/bethwel3001/wajenzi-hack-2.0/tree/main/teams/jenga)

---

## How to Run Locally

### Prerequisites
* **Node.js** (v18 or higher)
* **pnpm** (`npm install -g pnpm` or `corepack enable`)
* **Docker** (optional, for containerized run)
* **Celina API Key** (optional, obtainable from [console.usecelina.xyz](https://console.usecelina.xyz))

### 1. Clone and Navigate
```bash
git clone https://github.com/bethwel3001/wajenzi-hack-2.0.git
cd wajenzi-hack-2.0/teams/jenga
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Run Development Server
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
pnpm build
```

### 5. Run with Docker (PrimeCloud Simulation)
```bash
docker build -t kura-app .
docker run -p 8080:80 kura-app
```
Open [http://localhost:8080](http://localhost:8080) to test the container build.

---

## Roadmap

1. **Zero-Knowledge Secret Ballots:** Incorporate MACI and ZK-Snarks to keep individual ballot choices private while proving the aggregate tally mathematically.
2. **Voice and USSD Voting Agent:** Integrate localized speech-to-text (Swahili, Hausa, Yoruba) for feature-phone voters in rural areas.
3. **Cross-Community Templates:** Pre-configured voting presets for university student guilds, SACCO annual general meetings, and DAO treasury grants.

---

## License
This project is open-source under the [MIT License](../../LICENSE).  
Copyright (c) 2026 Team Jenga / Salamander Tech Hub.
