import React from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import { Election } from '../types';

interface HeroProps {
  onExploreClick: () => void;
  onHowItWorksClick: () => void;
  onOpenSearch: () => void;
  elections: Election[];
  selectedElectionId: string;
  onSelectElection: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onHowItWorksClick,
  onOpenSearch,
  elections,
  selectedElectionId,
  onSelectElection,
}) => {
  return (
    <section id="hero" className="pt-36 pb-20 px-4 sm:px-6 max-w-4xl mx-auto text-center">
      {/* Main Title */}
      <h1 className="text-4xl sm:text-6xl font-medium tracking-tight text-white leading-[1.1] mb-5">
        AI-audited, sybil-proof on-chain voting.
      </h1>

      {/* Subtitle */}
      <p className="text-base sm:text-lg text-neutral-400 font-normal leading-relaxed max-w-2xl mx-auto mb-10">
        Impartial candidate manifesto fact-checking and GoodDollar proof-of-humanity on Celo. Simple, verifiable democracy for universities, cooperatives, and communities.
      </p>

      {/* Bencho-style Central Seek / Search Bar */}
      <div className="max-w-xl mx-auto mb-8">
        <button
          onClick={onOpenSearch}
          className="w-full flex items-center justify-between px-4 py-3.5 rounded-full border border-white/[0.08] bg-[#141414] hover:bg-[#1a1a1a] hover:border-white/[0.14] text-neutral-400 transition-all shadow-xl group"
        >
          <div className="flex items-center gap-3">
            <Search className="w-4 h-4 text-neutral-500 group-hover:text-neutral-300 transition-colors" />
            <span className="text-xs sm:text-sm text-neutral-400 group-hover:text-neutral-200">
              Search candidate pledges, verify a wallet, or ask AI...
            </span>
          </div>
          <kbd className="px-2 py-0.5 rounded-md border border-white/[0.1] bg-black/40 text-[10px] text-neutral-400 font-mono">
            Cmd K
          </kbd>
        </button>
      </div>

      {/* Election Switcher Chips */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10 text-xs">
        {elections.map((el) => {
          const isSelected = el.id === selectedElectionId;
          return (
            <button
              key={el.id}
              onClick={() => onSelectElection(el.id)}
              className={`px-3 py-1.5 rounded-full border transition-all ${
                isSelected
                  ? 'border-white/[0.2] bg-white text-black font-medium'
                  : 'border-white/[0.06] bg-[#141414] text-neutral-400 hover:text-white hover:border-white/[0.12]'
              }`}
            >
              <span>{el.title}</span>
            </button>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-center gap-3 text-xs">
        <button
          onClick={onExploreClick}
          className="px-5 py-2.5 rounded-full bg-white hover:bg-neutral-200 text-black font-medium transition-colors flex items-center gap-1.5"
        >
          <span>Launch Studio</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
        <button
          onClick={onHowItWorksClick}
          className="px-5 py-2.5 rounded-full border border-white/[0.08] bg-[#141414] hover:bg-[#1a1a1a] text-neutral-300 hover:text-white transition-colors"
        >
          How It Works
        </button>
      </div>
    </section>
  );
};
