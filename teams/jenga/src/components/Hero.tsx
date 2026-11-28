import React from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import { Election } from '../types';

interface HeroProps {
  onOpenSearch: () => void;
  elections: Election[];
  selectedElectionId: string;
  onSelectElection: (id: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenSearch,
  elections,
  selectedElectionId,
  onSelectElection,
}) => {
  return (
    <section id="overview" className="pt-36 pb-16 px-4 sm:px-6 max-w-3xl mx-auto text-center">
      {/* Title */}
      <h1 className="text-4xl sm:text-6xl font-medium tracking-tight text-white leading-[1.1] mb-4">
        Voting made clear.
      </h1>

      {/* Concise Subtitle */}
      <p className="text-base sm:text-lg text-neutral-400 font-normal leading-relaxed max-w-lg mx-auto mb-8">
        AI cuts through the noise. One verified human, one vote. Simple and tamper-proof.
      </p>

      {/* Central Seek Bar */}
      <div className="max-w-md mx-auto mb-6">
        <button
          onClick={onOpenSearch}
          className="w-full flex items-center justify-between px-4 py-3 rounded-full bg-[#141414] hover:bg-[#1a1a1a] text-neutral-400 transition-all shadow-xl group"
        >
          <div className="flex items-center gap-3">
            <Search className="w-4 h-4 text-neutral-500 group-hover:text-neutral-300 transition-colors" />
            <span className="text-xs text-neutral-400 group-hover:text-neutral-200">
              Seek candidates, policies, or questions...
            </span>
          </div>
          <kbd className="px-2 py-0.5 rounded bg-black/40 text-[9px] text-neutral-400 font-mono">
            Cmd K
          </kbd>
        </button>
      </div>

      {/* Trending Polls Switcher */}
      <div className="flex flex-col items-center justify-center gap-2.5 mb-8 text-xs">
        <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider block">
          Trending Polls:
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {elections.map((el) => {
            const isSelected = el.id === selectedElectionId;
            const shortName = el.id.includes('chuka')
              ? 'Chuka University'
              : el.id.includes('sacco')
              ? 'Wajenzi Cooperative'
              : 'Pan-African DAO';
            return (
              <button
                key={el.id}
                onClick={() => onSelectElection(el.id)}
                className={`px-3.5 py-1.5 rounded-full transition-all ${
                  isSelected
                    ? 'bg-white text-black font-medium shadow-md'
                    : 'bg-[#141414] text-neutral-400 hover:text-white hover:bg-[#1c1c1c]'
                }`}
              >
                <span>{shortName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fast Action Links */}
      <div className="flex items-center justify-center gap-3 text-xs">
        <a
          href="#vote"
          className="px-5 py-2.5 rounded-full bg-white hover:bg-neutral-200 text-black font-medium transition-colors flex items-center gap-1.5"
        >
          <span>Go to Vote</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
        <a
          href="#auditor"
          className="px-5 py-2.5 rounded-full bg-[#141414] hover:bg-[#1a1a1a] text-neutral-300 hover:text-white transition-colors"
        >
          Explore AI Insights
        </a>
      </div>
    </section>
  );
};
