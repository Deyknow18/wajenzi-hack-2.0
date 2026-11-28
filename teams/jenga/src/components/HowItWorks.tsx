import React from 'react';
import { Bot, ShieldCheck, Cpu, FileCheck2 } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'AI insights & breakdown',
      desc: 'Candidate manifestos audited for budget feasibility and risk flags. Ask plain questions in Explore AI Insights to see what candidates can actually deliver.',
      icon: <Bot className="w-4 h-4 text-neutral-300" />,
    },
    {
      num: '02',
      title: 'Zero-crypto human check',
      desc: 'Authenticate via a 1-tap selfie face scan or everyday mobile phone number. Powered by GoodDollar and Celo SocialConnect with zero wallets or seed phrases.',
      icon: <ShieldCheck className="w-4 h-4 text-neutral-300" />,
    },
    {
      num: '03',
      title: 'Instant ballot',
      desc: 'Cast your ballot in seconds on Celo. Gas is sponsored under the hood with sub-cent settlement and tamper-proof voter hashing.',
      icon: <Cpu className="w-4 h-4 text-neutral-300" />,
    },
    {
      num: '04',
      title: 'Open results',
      desc: 'Live counts updating in real time. Transparent, permanent, and mathematically auditable on an open ledger without compromising ballot secrecy.',
      icon: <FileCheck2 className="w-4 h-4 text-neutral-300" />,
    },
  ];

  return (
    <section id="how" className="py-20 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* Title */}
      <div className="mb-10 text-center">
        <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-2">
          How it works
        </h2>
        <p className="text-xs sm:text-sm text-neutral-400 font-normal">
          Four steps to trustworthy community decisions.
        </p>
      </div>

      {/* 4 Open Flow Blocks - No cards and borders! */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {steps.map((s, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-neutral-500 font-medium">
                {s.num}
              </span>
              <div className="p-1 rounded-full bg-white/[0.06]">
                {s.icon}
              </div>
              <h3 className="text-sm font-medium text-white">{s.title}</h3>
            </div>
            <p className="text-xs text-neutral-400 font-normal leading-relaxed pl-6">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
