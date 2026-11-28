import React, { useState } from 'react';
import { ArrowLeft, Cpu, ShieldCheck, Terminal, ArrowUpRight, Play, Camera, Smartphone, Sparkles, CheckCircle2 } from 'lucide-react';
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
            Technical Architecture & Guide
          </div>
          <h1 className="text-3xl sm:text-5xl font-medium tracking-tight text-white leading-tight">
            How Kura Works Under the Hood
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 font-normal leading-relaxed max-w-2xl">
            A comprehensive guide to Kura: zero-crypto voter onboarding, Explore AI Insights policy auditing, the Celina MCP gateway, and decentralized Celo settlement.
          </p>
        </div>

        {/* Section 1: Zero-Crypto Voter Onboarding */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <h2 className="text-lg font-medium">1. Consumer Onboarding: Zero Wallets, Zero Seed Phrases</h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Everyday voters do not need to understand blockchains or manage hexadecimal addresses. Kura abstracts away all Web3 complexity using two consumer-friendly authentication rails:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-5 rounded-2xl bg-[#141414] space-y-3">
              <div className="flex items-center gap-2 text-white text-sm font-medium">
                <Camera className="w-4 h-4 text-emerald-400" />
                <span>1-Tap Biometric Face Scan</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                The voter looks into their front camera for 3 seconds. Powered by GoodDollar FaceAuth v3, a zero-knowledge biometric check verifies they are an authentic living human. A deterministic cryptographic key is derived from the verified session without storing personal facial data.
              </p>
              <div className="text-[11px] font-mono text-neutral-500">
                Guarantees: 1 living person = 1 vote. Blocks bot scripts and photo attacks.
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#141414] space-y-3">
              <div className="flex items-center gap-2 text-white text-sm font-medium">
                <Smartphone className="w-4 h-4 text-emerald-400" />
                <span>Everyday Mobile Phone Number</span>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Voters enter their standard phone number (e.g. 0712 345 678), exactly like using M-Pesa. Celo's native SocialConnect / ODIS (Oblivious Decentralized Identity Service) privately maps their phone number to a smart account using threshold encryption, keeping the actual phone number off-chain.
              </p>
              <div className="text-[11px] font-mono text-neutral-500">
                Guarantees: Accessible on any smartphone or basic phone without crypto setup.
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Explore AI Insights Deep-Dive */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Sparkles className="w-4 h-4 text-neutral-300" />
            <h2 className="text-lg font-medium">2. How "Explore AI Insights" Works</h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Candidate manifestos are typically 40-page PDFs filled with dense jargon, uncosted promises, and vague slogans that 82% of voters never read. Explore AI Insights acts as an impartial, automated policy auditor:
          </p>

          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-xl bg-[#141414] space-y-1.5">
              <div className="flex items-center gap-2 text-white font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400" />
                <span>Step A: Ingestion & Pledge Extraction</span>
              </div>
              <p className="text-neutral-400 text-xs">
                The pipeline ingests candidate manifestos, speeches, and campaign whitepapers. It extracts discrete, verifiable commitments (e.g., "50% campus cafeteria subsidy", "gigabit fiber links", "solar inverter hubs") and tags them by domain (Welfare, Infrastructure, Academics).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#141414] space-y-1.5">
              <div className="flex items-center gap-2 text-white font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400" />
                <span>Step B: Budget Feasibility Scoring (0 to 100)</span>
              </div>
              <p className="text-neutral-400 text-xs">
                The auditor cross-references proposed expenditures against institutional balance sheets (student levy collections, SACCO liquidity reserves, or DAO treasury capacity). It flags fiscal deficit risks, unfunded liabilities, and administrative dependencies.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#141414] space-y-1.5">
              <div className="flex items-center gap-2 text-white font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400" />
                <span>Step C: Natural-Language Voter Q&A Console</span>
              </div>
              <p className="text-neutral-400 text-xs">
                Voters can ask conversational questions in the auditor console (e.g., "Does Amina have funding for campus Wi-Fi?" or "What are Kiprono's biggest risks?"). The AI responds with objective, cited breakdowns comparing candidates side by side.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#141414] space-y-1.5">
              <div className="flex items-center gap-2 text-white font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400" />
                <span>Step D: Zero-Authority Security Boundary</span>
              </div>
              <p className="text-neutral-400 text-xs">
                Per Kura's strict threat model in SECURITY.md, the AI Auditor is strictly read-only. It has zero signing keys, cannot submit or modify votes, and cannot access private voter credentials.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Celina MCP API */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Terminal className="w-4 h-4 text-neutral-400" />
            <h2 className="text-lg font-medium">3. Intelligence & Tool Gateway (Celina API)</h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Celina (developed by CNV Labs, <a href="https://usecelina.xyz" target="_blank" rel="noreferrer" className="text-white underline">usecelina.xyz</a>) is the Model Context Protocol (MCP) server and REST gateway that gives Kura AI agents and voters structured access to Celo:
          </p>
          <div className="space-y-3 text-xs font-mono">
            <div className="p-3.5 rounded-xl bg-[#141414] space-y-1">
              <span className="text-white font-medium">POST /v1/verify_gooddollar_identity</span>
              <p className="text-neutral-400 font-sans text-xs">
                Queries GoodDollar's biometric identity registry on Celo. Verifies whether an address has active FaceAuth status and UBI entitlement to enforce 1 human = 1 vote.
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
                Validates voter stake or community token holdings (CELO, cUSD, cKES) for cooperative governance qualification.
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

        {/* Section 4: Celo Blockchain Settlement */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Cpu className="w-4 h-4 text-neutral-400" />
            <h2 className="text-lg font-medium">4. Blockchain Settlement Layer (Celo)</h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Kura settles all certified ballots on Celo. Celo is chosen for its sub-cent gas fees (~$0.001 per vote), carbon-negative footprint, 1-block finality (~5 seconds), and native support for local stablecoins (cUSD, cKES, cEUR).
          </p>
          <div className="p-4 rounded-xl bg-[#141414] text-xs font-mono text-neutral-300 space-y-1.5">
            <div className="text-neutral-500 text-[11px] uppercase tracking-wider">Parameters:</div>
            <div>* Consensus: Proof of Stake (BFT with 110 validators)</div>
            <div>* Chain ID: 42220 (Celo Mainnet) / 44787 (Alfajores Testnet)</div>
            <div>* Average Transaction Cost: &lt; $0.001 USD</div>
            <div>* Cryptographic Receipt: keccak256(ballotId + electionSalt)</div>
          </div>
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
