import React, { useState } from 'react';
import { ArrowLeft, Cpu, ShieldCheck, Bot, Terminal, ArrowUpRight, Play } from 'lucide-react';
import { celina } from '../services/celina';

export const HowItWorksPage: React.FC = () => {
  const [testResult, setTestResult] = useState<string | null>(null);
  const [testingEndpoint, setTestingEndpoint] = useState<string | null>(null);

  const handleRunTest = async (type: 'identity' | 'network' | 'balances') => {
    setTestingEndpoint(type);
    setTestResult(null);
    try {
      if (type === 'identity') {
        const res = await celina.verifyGoodDollarIdentity('0x71C5682F2665c1A45da5bB56E5a2eC6615b3e492');
        setTestResult(JSON.stringify(res, null, 2));
      } else if (type === 'network') {
        const res = await celina.getNetworkStatus();
        setTestResult(JSON.stringify(res, null, 2));
      } else {
        const res = await celina.getTokenBalances('0x71C5682F2665c1A45da5bB56E5a2eC6615b3e492');
        setTestResult(JSON.stringify(res, null, 2));
      }
    } catch (err) {
      setTestResult(String(err));
    } finally {
      setTestingEndpoint(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-100 font-sans selection:bg-neutral-800">
      {/* Top Floating Nav */}
      <header className="fixed top-5 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
        <div className="max-w-4xl mx-auto flex items-center justify-between pointer-events-auto">
          <a
            href="/"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#141414]/90 backdrop-blur-xl border border-white/[0.08] text-xs text-neutral-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to App</span>
          </a>

          <div className="flex items-center gap-2">
            <a
              href="/pitch"
              className="px-3.5 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.1] text-neutral-300 hover:text-white border border-white/[0.08] text-xs transition-colors flex items-center gap-1.5"
            >
              <span>View Pitch Deck</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="/#vote"
              className="px-3.5 py-1.5 rounded-full bg-white text-black font-medium text-xs transition-colors"
            >
              Launch Booth
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-32 pb-24 px-4 sm:px-6 max-w-4xl mx-auto space-y-16">
        {/* Page Hero */}
        <div className="space-y-4">
          <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
            Technical Architecture
          </div>
          <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-white leading-tight">
            How Kura Works Under the Hood
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 font-normal leading-relaxed max-w-2xl">
            A technical guide to Kura's 4-layer stack: Celo blockchain settlement, Celina MCP tool catalog, GoodDollar proof-of-humanity, and constrained AI policy auditing.
          </p>
        </div>

        {/* Layer 1: Celo Blockchain */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Cpu className="w-4 h-4 text-neutral-400" />
            <h2 className="text-lg font-medium">1. Blockchain Settlement Layer (Celo)</h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Kura settles all certified ballots on the Celo mainnet. Celo is chosen for its sub-cent gas fees (~$0.001 per vote), carbon-negative footprint, 1-block finality (~5 seconds), and native support for local stablecoins (cUSD, cKES, cEUR).
          </p>
          <div className="p-4 rounded-xl bg-[#141414] text-xs font-mono text-neutral-300 space-y-1.5">
            <div className="text-neutral-500 text-[11px] uppercase tracking-wider">Parameters:</div>
            <div>* Consensus: Proof of Stake (BFT with 110 validators)</div>
            <div>* Chain ID: 42220 (Celo Mainnet) / 44787 (Alfajores Testnet)</div>
            <div>* Gas Token: CELO or cUSD / cKES natively</div>
            <div>* Average Transaction Cost: $0.0008 USD</div>
          </div>
        </section>

        {/* Layer 2: Celina MCP API */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Terminal className="w-4 h-4 text-neutral-400" />
            <h2 className="text-lg font-medium">2. Intelligence & Tool Layer (Celina API)</h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Celina (developed by CNV Labs, <a href="https://usecelina.xyz" target="_blank" rel="noreferrer" className="text-white underline">usecelina.xyz</a>) is a Model Context Protocol (MCP) server and REST API connecting AI agents to the Celo blockchain. Kura consumes 3 primary Celina tools:
          </p>
          <div className="space-y-3 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-[#141414] space-y-1">
              <span className="text-white font-medium">POST /v1/verify_gooddollar_identity</span>
              <p className="text-neutral-400 font-sans text-xs">
                Queries GoodDollar's decentralized identity registry on Celo. Verifies whether an address has completed biometric liveness (FaceAuth V3) and holds active Universal Basic Income (UBI) entitlement.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#141414] space-y-1">
              <span className="text-white font-medium">POST /v1/get_network_status</span>
              <p className="text-neutral-400 font-sans text-xs">
                Retrieves real-time Celo block height, gas fee recommendations, and RPC node latency before transmitting ballot transactions.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#141414] space-y-1">
              <span className="text-white font-medium">POST /v1/get_token_balances</span>
              <p className="text-neutral-400 font-sans text-xs">
                Validates voter stake or community token holdings for token-weighted governance where configured.
              </p>
            </div>
          </div>
        </section>

        {/* Live Interactive Celina Tool Console */}
        <section className="p-6 rounded-2xl bg-[#141414] space-y-4 font-mono text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-white font-medium font-sans">Live Celina Tool Tester</span>
            </div>
            <span className="text-neutral-500 text-[11px]">https://api.usecelina.xyz</span>
          </div>

          <p className="text-neutral-400 font-sans text-xs">
            Test Kura's live Celina integration directly in your browser:
          </p>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleRunTest('identity')}
              disabled={Boolean(testingEndpoint)}
              className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.1] text-white transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
              <Play className="w-3 h-3 text-neutral-400" />
              <span>Verify GoodDollar Identity</span>
            </button>
            <button
              onClick={() => handleRunTest('network')}
              disabled={Boolean(testingEndpoint)}
              className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.1] text-white transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
              <Play className="w-3 h-3 text-neutral-400" />
              <span>Get Network Status</span>
            </button>
            <button
              onClick={() => handleRunTest('balances')}
              disabled={Boolean(testingEndpoint)}
              className="px-3 py-1.5 rounded-full bg-white/[0.06] hover:bg-white/[0.1] text-white transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
              <Play className="w-3 h-3 text-neutral-400" />
              <span>Get Balances</span>
            </button>
          </div>

          {testingEndpoint && (
            <div className="text-neutral-400 py-2">Executing request to Celina...</div>
          )}

          {testResult && (
            <pre className="p-4 rounded-xl bg-black/60 text-emerald-300 text-[11px] overflow-x-auto leading-relaxed border border-white/[0.04]">
              {testResult}
            </pre>
          )}
        </section>

        {/* Layer 3: AI Manifesto Auditor */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Bot className="w-4 h-4 text-neutral-400" />
            <h2 className="text-lg font-medium">3. Autonomous AI Manifesto Auditor</h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Candidate manifestos are parsed into structured claims, pledges, and proposed budgets. An objective evaluation model cross-references pledged capital expenditures against available treasury resources to generate:
          </p>
          <ul className="space-y-2 text-xs sm:text-sm text-neutral-400 list-disc list-inside">
            <li><strong className="text-neutral-200">Budget Feasibility Rating (0–100):</strong> Evaluates if revenues support ongoing operational costs.</li>
            <li><strong className="text-neutral-200">Risk Flags:</strong> Detects unfunded promises, administrative bottlenecks, or regulatory conflicts.</li>
            <li><strong className="text-neutral-200">Zero-Authority Guardrail:</strong> Per Kura's security model, the AI has no signing authority, no write access, and cannot cast or modify votes.</li>
          </ul>
        </section>

        {/* Layer 4: Cryptographic Ballots */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <ShieldCheck className="w-4 h-4 text-neutral-400" />
            <h2 className="text-lg font-medium">4. Sybil Resistance & Inclusion Proofs</h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Each vote generates an anonymized hash:
            <code className="text-xs font-mono text-neutral-300 bg-white/[0.06] px-1.5 py-0.5 rounded mx-1">
              voterHash = keccak256(voterAddress + electionSalt)
            </code>
            This prevents voter coercion while allowing voters to mathematically prove that their ballot was included in the block without revealing their individual choice.
          </p>
        </section>

        {/* Next Steps CTA */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06]">
          <div className="text-xs text-neutral-500">
            Open-source under the MIT License. Built for Wajenzi Hack 2.0.
          </div>
          <div className="flex items-center gap-3 text-xs">
            <a
              href="/pitch"
              className="px-4 py-2 rounded-full bg-[#141414] hover:bg-[#1a1a1a] text-white transition-colors"
            >
              Read the 10-Slide Pitch Deck
            </a>
            <a
              href="/#vote"
              className="px-4 py-2 rounded-full bg-white text-black font-medium hover:bg-neutral-200 transition-colors"
            >
              Test the Live Voting Booth
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};
