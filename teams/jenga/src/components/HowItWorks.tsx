import React, { useState } from 'react';
import { Bot, ShieldCheck, Cpu, FileCheck2 } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      num: '01',
      tag: 'AI Scrutiny',
      title: 'Autonomous Manifesto Audit',
      summary:
        'Instead of voters having to read dense 40-page PDFs, Kura AI indexes submitted pledges, audits budget feasibility, and flags hidden structural risks.',
      detail:
        'Candidates submit manifestos. The AI cross-references historical municipal or union budgets to calculate realistic feasibility ratings (0–100) and identify unfunded campaign promises.',
      icon: <Bot className="w-4 h-4 text-neutral-300" />,
    },
    {
      num: '02',
      tag: 'Sybil Resistance',
      title: 'GoodDollar Humanity Gate',
      summary:
        'Celina connects to GoodDollar on Celo to verify that every wallet belongs to an authentic, unique living person. Bot farms and duplicate voters are barred.',
      detail:
        'When a voter connects their wallet, Celina calls `POST /v1/verify_gooddollar_identity`. Biometric liveness status ensures 1 verified human = 1 ballot.',
      icon: <ShieldCheck className="w-4 h-4 text-neutral-300" />,
    },
    {
      num: '03',
      tag: '< $0.001 Fee',
      title: 'Sub-Cent Ballot on Celo',
      summary:
        'Ballots are broadcast to the Celo blockchain with sub-second finality. Each voter receives an anonymized cryptographic receipt proving ballot storage.',
      detail:
        'Votes are cryptographically recorded into the state without exposing individual choices. The voter hash guarantees mathematical proof of inclusion.',
      icon: <Cpu className="w-4 h-4 text-neutral-300" />,
    },
    {
      num: '04',
      tag: 'Transparent',
      title: 'Real-Time Public Ledger',
      summary:
        'No centralized election servers, no midnight spreadsheet edits. Any student, member, or observer can independently verify tallies on-chain.',
      detail:
        'Anyone can query the public Celo ledger in real time to audit certified election figures, block heights, and quorum progression without intermediaries.',
      icon: <FileCheck2 className="w-4 h-4 text-neutral-300" />,
    },
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-14">
        <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-3">
          How Kura Works
        </h2>
        <p className="text-xs sm:text-sm text-neutral-400 font-normal leading-relaxed">
          Four simple steps from candidate manifesto submission to certified on-chain tally.
        </p>
      </div>

      {/* Grid of 4 Bencho-style Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {steps.map((s, idx) => {
          const isSelected = activeStep === idx;
          return (
            <div
              key={idx}
              onClick={() => setActiveStep(idx)}
              className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                isSelected
                  ? 'border-white/[0.16] bg-[#161616] shadow-xl'
                  : 'border-white/[0.06] bg-[#121212] hover:bg-[#151515] hover:border-white/[0.1]'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-white/[0.06] border border-white/[0.06]">
                    {s.icon}
                  </div>
                  <span className="text-xs font-mono text-neutral-500 font-medium">
                    {s.num}
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-white/[0.08] text-neutral-400">
                  {s.tag}
                </span>
              </div>

              <h3 className="text-base font-medium text-white mb-2">{s.title}</h3>
              <p className="text-xs sm:text-sm text-neutral-400 font-normal leading-relaxed mb-4">
                {s.summary}
              </p>

              <div className="pt-3 border-t border-white/[0.04] text-[11px] text-neutral-500 font-mono leading-relaxed">
                {s.detail}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
