import React from 'react';
import { Election } from '../types';
import { Users, Building, GraduationCap, Coins } from 'lucide-react';

interface ElectionTabsProps {
  elections: Election[];
  selectedElectionId: string;
  onSelectElection: (id: string) => void;
}

export const ElectionTabs: React.FC<ElectionTabsProps> = ({
  elections,
  selectedElectionId,
  onSelectElection,
}) => {
  const getCategoryIcon = (category: Election['category']) => {
    switch (category) {
      case 'university':
        return <GraduationCap className="w-3.5 h-3.5 text-neutral-400" />;
      case 'cooperative':
        return <Building className="w-3.5 h-3.5 text-neutral-400" />;
      case 'dao':
        return <Coins className="w-3.5 h-3.5 text-neutral-400" />;
      default:
        return <Users className="w-3.5 h-3.5 text-neutral-400" />;
    }
  };

  return (
    <div className="border-b border-neutral-800 bg-[#0e0f11]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="text-xs font-mono text-neutral-500 uppercase tracking-wider mb-2">
          Active Elections & Referendums
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {elections.map((election) => {
            const isSelected = election.id === selectedElectionId;
            const quorumPercent = Math.min(
              100,
              Math.round((election.totalVotes / election.quorum) * 100)
            );

            return (
              <button
                key={election.id}
                onClick={() => onSelectElection(election.id)}
                className={`text-left p-3.5 rounded border transition-all ${
                  isSelected
                    ? 'border-neutral-400 bg-neutral-900/80 shadow-sm'
                    : 'border-neutral-850 bg-neutral-950/60 hover:border-neutral-700 text-neutral-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-mono">
                    {getCategoryIcon(election.category)}
                    <span className="capitalize">{election.category}</span>
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-emerald-900/60 bg-emerald-950/40 text-emerald-400">
                    Live
                  </span>
                </div>

                <div className="font-semibold text-neutral-100 text-sm mb-1 line-clamp-1">
                  {election.title}
                </div>

                <div className="text-xs text-neutral-400 font-mono mb-3 line-clamp-1">
                  {election.entity}
                </div>

                {/* Quorum Progress Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono text-neutral-400">
                    <span>{election.totalVotes.toLocaleString()} votes</span>
                    <span>Quorum {quorumPercent}%</span>
                  </div>
                  <div className="w-full h-1 rounded-full bg-neutral-800 overflow-hidden">
                    <div
                      className="h-full bg-neutral-300 rounded-full transition-all duration-500"
                      style={{ width: `${quorumPercent}%` }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
