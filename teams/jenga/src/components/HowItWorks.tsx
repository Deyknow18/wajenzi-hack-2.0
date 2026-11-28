import React, { useState } from 'react';
import { Bot, ShieldCheck, Cpu, FileCheck2, ArrowRight, Check, X } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  const steps = [
    {
      number: '01',
      title: 'Autonomous AI Manifesto Audit',
      badge: 'Unbiased Scrutiny',
      icon: <Bot className="w-5 h-5 text-neutral-300" />,
      description:
        'Instead of voters having to read dense 40-page PDFs, Kura AI indexes submitted pledges, cross-references municipal/cooperative budgets, and computes an objective feasibility rating and risk profile.',
      interactiveTitle: 'Live Policy Audit Simulation',
      interactiveContent: (
        <div className="space-y-3 font-mono text-xs">
          <div className="p-3 rounded-xl border border-neutral-800 bg-neutral-900/60 text-neutral-300">
            <span className="text-neutral-500 font-semibold text-[10px] uppercase block mb-1">
              Sample Campaign Pledge
            </span>
            "Subsidize commercial food vendor meals by 50% campus-wide."
          </div>
          <div className="p-3 rounded-xl border border-amber-900/50 bg-amber-950/20 text-amber-300 text-[11px] space-y-1">
            <span className="font-semibold block uppercase tracking-wider text-[10px]">
              AI Risk Evaluation: Feasibility 35/100
            </span>
            <p className="text-neutral-400">
              Student union fee revenues cannot support 50% dining subsidies without a 300% auxiliary fee hike on tuition.
            </p>
          </div>
        </div>
      ),
    },
    {
      number: '02',
      title: 'GoodDollar Sybil Resistance via Celina',
      badge: '1 Human = 1 Vote',
      icon: <ShieldCheck className="w-5 h-5 text-neutral-300" />,
      description:
        'Before a ballot is granted, Celina executes `POST /v1/verify_gooddollar_identity`. If an automated bot farm attempts to vote with 500 fake wallets, they are blocked at the identity gate.',
      interactiveTitle: 'Proof-of-Humanity Gate',
      interactiveContent: (
        <div className="space-y-2 font-mono text-xs">
          <div className="p-2.5 rounded-xl border border-emerald-900/60 bg-emerald-950/20 text-emerald-300 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>0x71C5...492 (Verified Human)</span>
            </div>
            <span className="text-[10px] bg-emerald-900/40 px-1.5 py-0.5 rounded border border-emerald-800">
              Allowed
            </span>
          </div>
          <div className="p-2.5 rounded-xl border border-rose-900/60 bg-rose-950/20 text-rose-300 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <X className="w-4 h-4 text-rose-400" />
              <span>0x0000...bad (Sybil Bot)</span>
            </div>
            <span className="text-[10px] bg-rose-900/40 px-1.5 py-0.5 rounded border border-rose-800">
              Rejected
            </span>
          </div>
        </div>
      ),
    },
    {
      number: '03',
      title: 'Sub-Cent On-Chain Ballot on Celo',
      badge: '< $0.001 Fee',
      icon: <Cpu className="w-5 h-5 text-neutral-300" />,
      description:
        'Ballots are broadcast to the Celo blockchain with ultra-low latency and near-zero transaction fees. Each voter receives an anonymized cryptographic receipt confirming their ballot is stored forever.',
      interactiveTitle: 'Verifiable Ballot Receipt',
      interactiveContent: (
        <div className="p-3.5 rounded-xl border border-neutral-800 bg-neutral-900/70 font-mono text-xs space-y-2 text-neutral-300">
          <div className="flex justify-between text-[11px]">
            <span className="text-neutral-500">Block:</span>
            <span>#31,849,204</span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-neutral-500">Voter Hash:</span>
            <span>0x3fa8...e109</span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-neutral-500">Tx Hash:</span>
            <span className="text-neutral-400 truncate max-w-[180px]">0x78ab12cf88e4091a...</span>
          </div>
          <div className="text-[10px] text-emerald-400 pt-1 border-t border-neutral-800">
            Confirmed: Secret-choice preserved, mathematical proof recorded.
          </div>
        </div>
      ),
    },
    {
      number: '04',
      title: 'Real-Time Public Ledger & Zero Trust',
      badge: 'Transparent',
      icon: <FileCheck2 className="w-5 h-5 text-neutral-300" />,
      description:
        'No centralized election servers, no midnight spreadsheet edits. Any student, cooperative member, or journalist can independently tally votes directly from the Celo ledger in real time.',
      interactiveTitle: 'Auditor Verification',
      interactiveContent: (
        <div className="space-y-2 font-mono text-xs">
          <div className="flex justify-between text-[11px] text-neutral-400">
            <span>Quorum Status</span>
            <span>88% Certified</span>
          </div>
          <div className="w-full h-2 rounded-full bg-neutral-900 border border-neutral-800 overflow-hidden">
            <div className="h-full bg-neutral-200 rounded-full w-[88%]" />
          </div>
          <p className="text-[10px] text-neutral-500 pt-1">
            Anyone can download raw blocks or query the Celo RPC directly to confirm election outcome.
          </p>
        </div>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-neutral-850">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
        <div className="inline-block px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900/60 font-mono text-[11px] text-neutral-400 uppercase tracking-wider">
          Architecture & Flow
        </div>
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-neutral-100">
          How Kura Works in 4 Steps
        </h2>
        <p className="text-xs sm:text-sm text-neutral-400 font-mono">
          From manifesto submission to cryptographic tally certification: a clean, user-friendly protocol designed for transparency.
        </p>
      </div>

      {/* Interactive Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8 font-mono text-xs">
        {steps.map((s, idx) => (
          <button
            key={idx}
            onClick={() => setActiveTab(idx)}
            className={`p-3 rounded-xl border text-left transition-all ${
              activeTab === idx
                ? 'border-neutral-500 bg-neutral-900 text-neutral-100 shadow-md'
                : 'border-neutral-850 bg-neutral-950/60 text-neutral-400 hover:border-neutral-750'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] text-neutral-500 font-bold">{s.number}</span>
              <span className="text-[9px] px-1 rounded border border-neutral-800 text-neutral-400">
                {s.badge}
              </span>
            </div>
            <div className="font-semibold truncate text-xs">{s.title.split(' ')[1] || s.title}</div>
          </button>
        ))}
      </div>

      {/* Active Step Showcase Card */}
      <div className="p-6 sm:p-8 rounded-2xl border border-neutral-800 bg-[#121316] grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-xl">
        {/* Left: Step Description */}
        <div className="md:col-span-7 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl border border-neutral-800 bg-neutral-900">
              {steps[activeTab].icon}
            </div>
            <div>
              <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
                Step {steps[activeTab].number}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-neutral-100">
                {steps[activeTab].title}
              </h3>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-neutral-300 font-mono leading-relaxed">
            {steps[activeTab].description}
          </p>

          <div className="pt-2 flex items-center gap-2 text-xs font-mono text-neutral-400">
            <span>Click any step above to explore other protocol layers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Right: Tactile Interactive Simulator Box */}
        <div className="md:col-span-5 p-5 rounded-xl border border-neutral-800 bg-neutral-950 shadow-inner space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-850 font-mono text-xs text-neutral-400">
            <span>{steps[activeTab].interactiveTitle}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          </div>
          {steps[activeTab].interactiveContent}
        </div>
      </div>
    </section>
  );
};
