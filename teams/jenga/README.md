# Kura — AI-Audited, Sybil-Proof On-Chain Voting System

> **Build Open. Build Africa.**  
> Built by **Team Jenga** for **Wajenzi Hack 2.0** (Salamander Tech Hub).

---

## 👥 Team Information

* **Team Name:** `Jenga`
* **Product Name:** `Kura` *(Swahili for "vote" or "ballot")*
* **Track:** AI & Web3 (Powered by Celina) & Cloud (Powered by PrimeCloud)
* **Team Members:**
  * Bethwel ([@bethwel3001](https://github.com/bethwel3001))
  * *(Open for team members / contributors)*

---

## 💡 What We Built

**Kura** is a decentralized, AI-augmented voting and governance platform designed to eliminate election fraud, voter apathy, and misinformation across Africa and emerging markets.

### The Problem

Elections and collective decisions—whether in **university student unions**, **cooperatives & SACCOs**, **grassroots community projects**, or **civic referendums**—suffer from two fundamental flaws:

1. **Voter Fraud & Centralized Tampering:** Duplicate voter registration, ghost voters, ballot stuffing, and opaque central tally databases destroy trust in outcomes.
2. **Voter Apathy & Misinformation:** Candidates publish dense 40-page manifestos or complex legal resolutions that regular voters rarely have the time or technical background to analyze. Decisions are often made based on hollow slogans rather than informed policy comparison.

### The Solution

Kura merges **AI agent intelligence** with the **Celo blockchain** and **Celina API** into a transparent, accessible 4-stage voting pipeline:

1. **AI Manifesto Auditor:** An impartial AI agent digests all candidate manifestos and referendum resolutions. Voters can ask natural-language questions (e.g., *"Compare Candidate A and Candidate B on campus internet and bursaries"*) and receive objective, citation-backed analyses and fact-checks.
2. **Sybil-Resistant Voter Verification via Celina:** Prior to casting a ballot, the voter's address is verified against GoodDollar's Proof-of-Humanity protocol via the Celina API. Only authenticated, unique living humans can vote—preventing bot farms and duplicate ballots (**1 Verified Human = 1 Vote**).
3. **Cryptographically Verifiable Ballots on Celo:** Votes are cast onto the Celo mainnet with sub-cent gas fees (~$0.001), generating an immutable cryptographic receipt for every voter.
4. **Live Public Audit Ledger:** An unalterable real-time tally open to any observer, media, or auditor. No midnight server blackouts or disputed spreadsheet edits.

---

## 🔄 Architecture & Flow

```mermaid
flowchart TD
    subgraph Candidates ["1. Election Setup"]
        C1["Candidate Manifestos & Pledges"]
        C2["Referendum Clauses & Resolutions"]
    end

    subgraph AI ["2. AI Election Auditor"]
        Agent["Kura AI Policy Agent"]
        C1 --> Agent
        C2 --> Agent
        VoterQ["Voter: 'Compare candidates on student bursaries'"] --> Agent
        Agent --> Analysis["Objective Fact-Check & Trade-off Analysis"]
    end

    subgraph Verification ["3. Celina Humanity Gate"]
        Wallet["Voter Celo Wallet"]
        Celina["Celina API: verify_gooddollar_identity"]
        Wallet --> Celina
        Celina -->|Verified Human| Eligible["Ballot Granted (1 Human = 1 Vote)"]
        Celina -->|Bot / Duplicate| Blocked["Access Denied (Sybil Detected)"]
    end

    subgraph Blockchain ["4. Celo On-Chain Execution"]
        Eligible --> CastVote["Cast Ballot Transaction"]
        CastVote --> CeloNet["Celo Blockchain (~$0.001 fee)"]
        CeloNet --> Receipt["Cryptographic Ballot Receipt"]
        CeloNet --> LiveLedger["Live Public Tally Dashboard"]
    end
```

---

## 🛠️ How Partner Technologies Are Used

### 1. Celina API (`https://api.usecelina.xyz`) — AI & Web3
Kura integrates with the **Celina Tool Catalog & MCP API** to anchor AI decisions and voter rights to on-chain state:
* **`POST /v1/verify_gooddollar_identity`**: Gating mechanism for Sybil resistance. Verifies that the voter is a live, whitelisted human via GoodDollar’s decentralized identity registry on Celo.
* **`POST /v1/get_network_status`**: Audits Celo block height, gas parameters, and network latency prior to submitting ballots.
* **`POST /v1/get_token_balances`**: Checks wallet staking eligibility, community token balances, or governance token holdings where token-weighted voting is configured.

### 2. PrimeCloud — Cloud Deployment
* Kura is fully containerized via a production-grade `Dockerfile`.
* Deployed directly to **[PrimeCloud](https://primecloud.cloud/)** for scalable, high-availability public access.

---

## 🚀 Key Features

* **Interactive AI Debate & Policy Checker:** Chat in plain English or Swahili with the AI to understand candidate stances, budget feasibility, and historical promises.
* **1-Human-1-Vote Guarantee:** Zero bot manipulation thanks to Celina's GoodDollar identity verification.
* **Mobile-First & Ultra-Low Cost:** Optimized for smartphone browsers and low-bandwidth networks, utilizing Celo's near-zero transaction fees.
* **Live Tamper-Proof Tally:** Instant updates as ballots are signed on-chain.
* **Cryptographic Voter Receipt:** Every voter receives a verifiable transaction hash to prove their vote was recorded without exposing their secret choice.

---

## 🔗 Live Demo & Links

* **Live Demo:** `https://kura.primecloud.cloud` *(Deployed link)*
* **Demo Video / Walkthrough:** *(Coming soon)*
* **GitHub Repository:** [wajenzi-hack-2.0 / teams/jenga](https://github.com/bethwel3001/wajenzi-hack-2.0/tree/main/teams/jenga)

---

## 💻 How to Run Locally

### Prerequisites
* **Node.js** (v18 or higher)
* **Docker** (optional, for containerized run)
* **Celina API Key** (obtainable from [console.usecelina.xyz](https://console.usecelina.xyz))

### 1. Clone & Navigate
```bash
git clone https://github.com/bethwel3001/wajenzi-hack-2.0.git
cd wajenzi-hack-2.0/teams/jenga
```

### 2. Environment Configuration
Create a `.env.local` file inside `teams/jenga/`:
```env
CELINA_API_KEY=celina_your_api_key_here
NEXT_PUBLIC_CELO_RPC_URL=https://forno.celo.org
```

### 3. Install & Run
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Run with Docker
```bash
docker build -t kura-app .
docker run -p 3000:3000 --env-file .env.local kura-app
```

---

## 🗺️ Roadmap & Future Scope

1. **Zero-Knowledge Secret Ballots:** Incorporate MACI / ZK-Snarks to keep individual ballot choices 100% private while proving the aggregate tally mathematically.
2. **Voice & USSD Voting Agent:** Integrate voice transcription in Swahili/local languages to allow feature-phone users in rural areas to query manifestos and vote via SMS/USSD.
3. **Multi-Community Templates:** Pre-configured voting presets for university student guilds, SACCO annual general meetings, and DAO treasury grants.

---

## 📄 License
This project is open-source under the [MIT License](../../LICENSE).  
Copyright © 2026 Team Jenga / Salamander Tech Hub.
