# Contributing to Kura

Thank you for your interest in contributing to Kura. As an open-source project created under the Salamander Tech Hub Wajenzi Hack 2.0 initiative, all contributions remain licensed under the MIT License.

## Guiding Principles

1. **Radical Simplicity:** Interfaces should be functional, high-density, and devoid of unnecessary decorative chrome. We draw aesthetic inspiration from minimal component benches (such as bencho.dev).
2. **Strictly No Emojis:** Do not include emojis in code comments, commit messages, component markup, or documentation. Use standard typographic hierarchy, semantic icons from `lucide-react`, and clean text badges (e.g., `[VERIFIED]`, `[REJECTED]`).
3. **Sybil Resistance First:** Any new governance or voting feature must preserve proof-of-humanity verification guarantees provided by the GoodDollar integration via Celina.
4. **Lightweight Tooling:** We standardize on `pnpm` and `vite` for fast, lightweight builds.

---

## Development Setup

### Prerequisites
* Node.js v18 or higher (v22 recommended)
* pnpm v9 or higher (`corepack enable && corepack prepare pnpm@latest --activate`)

### Installation
```bash
git clone https://github.com/bethwel3001/wajenzi-hack-2.0.git
cd wajenzi-hack-2.0/teams/jenga
pnpm install
```

### Running Locally
```bash
pnpm dev
```
The development server will start at `http://localhost:3000`.

### Type Checking & Building
```bash
pnpm build
```
This runs `tsc` followed by `vite build`. All code must compile with zero type errors.

---

## Codebase Architecture

```text
teams/jenga/
  ├── src/
  │   ├── components/         # Minimalist UI components (Header, ElectionTabs, etc.)
  │   ├── services/           # Celina API client, AI auditor, on-chain voting engine
  │   ├── types/              # Strict TypeScript data models
  │   ├── App.tsx             # Workspace orchestrator
  │   ├── main.tsx            # Application entry
  │   └── index.css           # Minimal Tailwind base styles
  ├── Dockerfile              # PrimeCloud container definition
  ├── package.json            # pnpm package manifest
  └── vite.config.ts          # Vite bundler configuration
```

---

## Code Quality Standards

* **TypeScript:** Strict mode is enforced. Avoid `any`; define explicit interfaces in `src/types/index.ts`.
* **Tailwind CSS:** Use the neutral palette (`neutral-800`, `neutral-900`, `neutral-950`) with subtle borders. Avoid loud neon gradients.
* **Component Modularity:** Keep components decoupled from backend state; use services in `src/services/` for business logic and API calls.
* **Celina API Conventions:** Follow the official tool catalog conventions (`POST /v1/{tool_name}`) with Bearer authorization and appropriate error boundaries.

---

## Submitting Pull Requests

1. Create a descriptive feature branch:
   ```bash
   git checkout -b feat/your-feature-name
   ```
2. Verify that the build succeeds without warnings:
   ```bash
   pnpm build
   ```
3. Commit with standard conventional commit prefixes (`feat:`, `fix:`, `docs:`, `refactor:`):
   ```bash
   git commit -m "feat(auditor): add budget sensitivity filter"
   ```
4. Push and open a pull request against `main`.

---

## License
By contributing to Kura, you agree that your contributions will be licensed under the project's [MIT License](../../LICENSE).
