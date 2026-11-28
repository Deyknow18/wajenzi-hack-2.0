import React, { useState } from 'react';
import { ArrowRight, Bot, Check } from 'lucide-react';
import { Election } from '../types';

interface HeroProps {
  onExploreClick: () => void;
  onHowItWorksClick: () => void;
  election: Election;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onHowItWorksClick,
  election,
}) => {
  const [activePreviewCandidateIdx, setActivePreviewCandidateIdx] = useState(0);
  const [slideProgress, setSlideProgress] = useState(0);
  const [demoVoted, setDemoVoted] = useState(false);

  const previewCandidate = election.candidates[activePreviewCandidateIdx] || election.candidates[0];

  const handleSlideChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setSlideProgress(val);
    if (val >= 95) {
      setDemoVoted(true);
    }
  };

  const handleResetSlide = () => {
    setSlideProgress(0);
    setDemoVoted(false);
  };

  return (
    <section className="pt-28 pb-16 px-4 sm:px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Headline & Narrative */}
        <div className="lg:col-span-7 space-y-6">
          {/* Track Tag Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900/60 font-mono text-[11px] text-neutral-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Wajenzi Hack 2.0</span>
            <span className="text-neutral-600">/</span>
            <span className="text-neutral-300">AI & Web3 Track</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-5xl font-bold tracking-tight text-neutral-100 leading-[1.15]">
            AI-Audited, Sybil-Proof On-Chain Voting.
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-neutral-400 font-mono leading-relaxed max-w-xl">
            No ghost voters. No deceptive 40-page manifestos. Kura combines an impartial AI election auditor with GoodDollar proof-of-humanity on Celo to make democratic decisions accessible, transparent, and unriggable.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
            <button
              onClick={onExploreClick}
              className="px-5 py-3 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-950 font-semibold transition-colors flex items-center gap-2 shadow-sm"
            >
              <span>Explore Interactive Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onHowItWorksClick}
              className="px-5 py-3 rounded-full border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-800 text-neutral-300 hover:text-neutral-100 transition-colors"
            >
              How Kura Works
            </button>
          </div>

          {/* Micro-Features Row */}
          <div className="grid grid-cols-3 gap-3 pt-6 border-t border-neutral-850 font-mono text-xs">
            <div>
              <div className="text-neutral-100 font-semibold text-sm">1 Human = 1 Vote</div>
              <div className="text-neutral-500 text-[11px] mt-0.5">GoodDollar Sybil gating</div>
            </div>
            <div>
              <div className="text-neutral-100 font-semibold text-sm">&lt; $0.001 Fee</div>
              <div className="text-neutral-500 text-[11px] mt-0.5">Near-zero gas on Celo</div>
            </div>
            <div>
              <div className="text-neutral-100 font-semibold text-sm">Autonomous AI</div>
              <div className="text-neutral-500 text-[11px] mt-0.5">Objective policy audit</div>
            </div>
          </div>
        </div>

        {/* Right: Bencho-Style Live Micro-Interaction Block */}
        <div className="lg:col-span-5">
          <div className="p-5 rounded-2xl border border-neutral-800 bg-[#121316] shadow-xl space-y-4 font-mono text-xs relative overflow-hidden">
            {/* Widget Header */}
            <div className="flex items-center justify-between pb-3 border-b border-neutral-850">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="font-semibold text-neutral-200">Interactive Preview Block</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded border border-neutral-800 text-neutral-400">
                Live Simulator
              </span>
            </div>

            {/* Candidate Selector Switcher */}
            <div>
              <div className="text-[11px] text-neutral-500 uppercase tracking-wider mb-2">
                Select Candidate
              </div>
              <div className="grid grid-cols-2 gap-2">
                {election.candidates.slice(0, 2).map((cand, idx) => {
                  const isSelected = activePreviewCandidateIdx === idx;
                  return (
                    <button
                      key={cand.id}
                      onClick={() => {
                        setActivePreviewCandidateIdx(idx);
                        handleResetSlide();
                      }}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        isSelected
                          ? 'border-neutral-500 bg-neutral-900 text-neutral-100'
                          : 'border-neutral-850 bg-neutral-950/60 text-neutral-400 hover:border-neutral-750'
                      }`}
                    >
                      <div className="font-semibold text-xs truncate">{cand.name}</div>
                      <div className="text-[10px] text-neutral-500 truncate">{cand.organization}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* AI Feasibility Radar Gauge */}
            <div className="p-3.5 rounded-xl border border-neutral-850 bg-neutral-950 space-y-2">
              <div className="flex justify-between items-center text-[11px]">
                <span className="text-neutral-400 flex items-center gap-1.5">
                  <Bot className="w-3.5 h-3.5 text-neutral-400" />
                  <span>AI Budget Feasibility</span>
                </span>
                <span
                  className={
                    previewCandidate.budgetFeasibilityScore > 75
                      ? 'text-emerald-400 font-semibold'
                      : 'text-amber-400 font-semibold'
                  }
                >
                  {previewCandidate.budgetFeasibilityScore} / 100
                </span>
              </div>
              <div className="w-full h-1.5 bg-neutral-900 rounded-full overflow-hidden border border-neutral-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    previewCandidate.budgetFeasibilityScore > 75 ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${previewCandidate.budgetFeasibilityScore}%` }}
                />
              </div>
              <div className="text-[10px] text-neutral-500 line-clamp-1 pt-1">
                Top pledge: {previewCandidate.pledges[0]?.pledge || 'Platform details verified.'}
              </div>
            </div>

            {/* Slide to Confirm Interactive Micro-Interaction */}
            <div className="pt-2">
              {!demoVoted ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-[11px] text-neutral-400">
                    <span>Slide to Cast Mock Ballot</span>
                    <span>{slideProgress}%</span>
                  </div>
                  <div className="relative">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={slideProgress}
                      onChange={handleSlideChange}
                      className="w-full h-9 bg-neutral-900 rounded-full appearance-none cursor-pointer border border-neutral-800 accent-neutral-200"
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-[11px] text-neutral-400 font-mono">
                      {slideProgress < 30 ? 'Drag slider right to sign' : 'Release at 100%'}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-3 rounded-xl border border-emerald-900/60 bg-emerald-950/20 text-emerald-300 space-y-1.5 animate-in zoom-in-95 duration-200">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold flex items-center gap-1.5">
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Ballot Signed on Celo</span>
                    </span>
                    <button
                      onClick={handleResetSlide}
                      className="text-[10px] text-neutral-400 hover:text-neutral-200 underline"
                    >
                      Reset
                    </button>
                  </div>
                  <div className="text-[10px] font-mono text-neutral-400 truncate">
                    Tx: 0x4f92a1... recorded for {previewCandidate.name}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
