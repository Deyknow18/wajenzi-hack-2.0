# Security Policy: Kura (Team Jenga)

Kura is an open-source, AI-assisted, sybil-resistant voting app built on Celo, using the Celina API for GoodDollar proof-of-humanity checks. Because the code is public, **security comes from design, not secrecy**. This document explains our threat model, what we protect, what we do not yet protect, and how to report problems.

> **Status:** Hackathon prototype (Wajenzi Hack 2.0). Deployed on a Celo **testnet** only. **Do not use Kura for real, high-stakes elections or with real funds** until the limitations below are resolved and an independent audit is done.

---

## 1. Reporting a vulnerability

Please report privately and give us a reasonable window to fix before public disclosure.

- **Preferred:** GitHub private vulnerability reporting (Security tab → "Report a vulnerability") on this repository.
- **Email:** `sjemnyango9@gmail.com`
- Include: description, steps to reproduce, affected file/contract, and impact.
- **Please do not** open a public issue for an unpatched vulnerability, test against other people's data, or run denial-of-service tests against the live demo.

**Our commitment:** acknowledge within 72 hours, give a status update within 7 days, and credit reporters (if they wish) once fixed.

---

## 2. Scope

**In scope**
- Smart contract(s) in `contracts/`
- Server/API code in `src/` (auth, voting, Celina client, AI endpoints)
- Docker/deployment configuration
- The live demo deployment

**Out of scope**
- Vulnerabilities in third-party services (Celina, GoodDollar, Celo, PrimeCloud, the LLM provider). Report those to the respective vendors.
- Social engineering, physical attacks, spam or volumetric DoS
- Findings that require a compromised user device

---

## 3. Threat model

| # | Threat | Example | Mitigation | Status |
|---|--------|---------|------------|--------|
| T1 | **Fake or duplicate voters** | One person with many wallets, or bots | GoodDollar proof-of-humanity verified **server-side** via Celina; one vote per verified identity enforced in the contract | Mitigated |
| T2 | **Ineligible voters** | A real human who is not part of the electorate | Admin-defined allowlist committed as a **Merkle root**; voter submits a Merkle proof | Mitigated |
| T3 | **Client-side forgery** | Attacker sets `verified: true` in the browser or calls the API directly | Server never trusts client-supplied verification state; eligibility and one-vote rules live in the contract | Mitigated |
| T4 | **Double voting** | Replaying a transaction or voting twice | Per-voter nullifier/mapping in the contract; replay-safe signatures with nonces | Mitigated |
| T5 | **Admin abuse** | Election creator alters results or extends the deadline | Fixed voting window, results frozen after close, no admin function can modify cast votes, roles documented below | Mitigated |
| T6 | **Vote buying and coercion** | Public votes tied to wallets prove how someone voted | Commit-reveal in v1; full anonymity (zero-knowledge) is roadmap | **Partially mitigated, see Known limitations** |
| T7 | **AI prompt injection** | A candidate hides instructions in their manifesto to manipulate the assistant | Manifests treated as untrusted data, delimited in prompts; the AI has **no tools or side effects**; output cannot affect votes | Mitigated |
| T8 | **AI misinformation or bias** | Hallucinated claims about a candidate | Answers only from uploaded manifestos, must quote source passages, refuses to recommend a candidate, shows a disclaimer | Reduced, not eliminated |
| T9 | **Secret leakage** | API keys or private keys committed to a public repo | No secrets in the repo, `.env*` ignored, secret scanning on every push, keys rotated on any suspected leak | Mitigated |
| T10 | **Supply-chain attack** | Malicious or vulnerable dependency | Lockfile, pinned versions, `npm audit`, Dependabot, minimal dependencies | Mitigated |
| T11 | **API abuse and cost drain** | Spamming the chat or verification endpoints | Per-IP and per-wallet rate limits, request size limits, timeouts | Mitigated |
| T12 | **Upstream outage or tampering** | Celina returns errors or unexpected data | Schema validation of every response, timeouts, **fail closed** (no verification result means no vote), never silent pass | Mitigated |

---

## 4. Security design principles

1. **The contract is the source of truth.** The UI and the AI never decide an outcome. They display and advise only.
2. **The AI has no authority.** It cannot sign transactions, cast votes, modify tallies, or access secrets.
3. **Never trust the client.** All verification, eligibility, and validation happen server-side and/or on-chain.
4. **Fail closed.** If verification, Celina, or the network is unavailable, voting is denied, not allowed.
5. **Least privilege.** Contract roles, API keys, and wallet permissions are as narrow as possible.
6. **Minimal data.** We store only what is needed (wallet addresses, hashed commitments). No national IDs, no personal data we do not need.
7. **Transparency.** Limitations are documented honestly (see section 8).

---

## 5. Smart contract security

- Built on audited **OpenZeppelin** components for access control and utilities.
- **One vote per verified voter**, enforced on-chain.
- **Merkle-proof eligibility** so the full voter list is not stored in plain text on-chain.
- **Fixed election window**; results are final after close.
- **Reentrancy protection** on state-changing functions.
- **Roles (documented):**
  - `Election admin`: creates the election, sets the allowlist root and window. **Cannot** change or delete cast votes.
  - `Voter`: casts one vote with a valid proof.
  - No other privileged roles.
- **Testing:** unit tests cover double vote, vote after close, vote without eligibility, invalid proof, admin tampering attempts, and replay.
- **Static analysis:** Slither is run on the contracts; findings are triaged in `docs/`.
- **Deployment:** testnet only. Deployer wallet is a **throwaway** with testnet funds only.
- **Not audited.** No independent audit has been performed.

---

## 6. Application and API security

- **Secrets stay server-side.** The browser never receives Celina or LLM keys. All partner calls go through our backend.
- **Input validation** on every endpoint (schema validation, length limits, type checks).
- **Wallet authentication** via signed messages with nonces and expiry (SIWE-style), not just a typed address.
- **Rate limiting** on login, verification, voting, and AI endpoints.
- **Security headers** (CSP, `X-Content-Type-Options`, `Referrer-Policy`, frame protection) and strict CORS.
- **Safe error handling:** no stack traces or secrets in responses or logs.
- **Logging:** no private keys, API keys, or unnecessary wallet-linked data.

---

## 7. Open-source and deployment hygiene

**Secrets**
- Never commit secrets. Use `.env` locally (git-ignored) and the PrimeCloud environment settings in deployment.
- `.env.example` contains **placeholders only**.
- Secret scanning (e.g. gitleaks / GitHub secret scanning) runs before pushes and in CI.
- **If a secret is ever exposed, rotate it immediately.** Deleting the commit is not enough.

**Dependencies**
- Lockfile committed, versions pinned, `npm audit` in CI, Dependabot enabled.
- New dependencies require justification; prefer fewer, well-maintained packages.

**Containers**
- Minimal base image, runs as a **non-root** user.
- `.env`, `.git`, and local files are excluded from the image via `.dockerignore`.
- No secrets baked into image layers.

**Repository**
- Branch protection and review for `main` where possible.
- Open-source license included; contributions follow this policy.

---

## 8. Known limitations (read before using)

We prefer to state these plainly rather than overclaim.

1. **Ballot privacy is incomplete.** Votes are pseudonymous, not anonymous. Commit-reveal reduces early leakage, but after reveal, a vote can be linked to a wallet. This leaves room for coercion and vote buying. **Roadmap:** zero-knowledge proofs (Semaphore-style) for anonymous voting.
2. **GoodDollar proves "unique human," not "authorized voter."** Eligibility relies on the admin-provided allowlist, so an admin who builds a bad allowlist can include or exclude people.
3. **Admin trust.** The election admin controls the allowlist and timing. Cast votes cannot be altered, but who is allowed to vote is an admin decision.
4. **Third-party dependency.** Verification depends on Celina and GoodDollar availability and correctness. Outages deny voting (fail closed).
5. **AI can be wrong.** Summaries may contain errors. Voters should read the original manifestos, and the AI must never be treated as an authority.
6. **Testnet only and unaudited.** Not suitable for binding elections.
7. **Wallet and onboarding friction.** Voters need a Celo wallet and completed GoodDollar verification.

---

## 9. Responsible use

Kura is a prototype to explore trustworthy, transparent voting for communities such as student bodies, cooperatives, and DAOs. Before any real-world use, we recommend: an independent smart contract audit, a privacy upgrade (zero-knowledge), a penetration test, and a clear governance policy for the election admin role.

---

## 10. Contact

- Security reports: `sjemnyango9@gmail.com`
- Team: Jenga
- Repository: `https://github.com/bethwel3001/wajenzi-hack-2.0`

*Last updated: 28 November 2026*
