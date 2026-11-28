import React, { useState, useEffect } from 'react';
import { Search, X, Bot, ShieldCheck, Vote, FileSpreadsheet, ArrowRight, CornerDownLeft } from 'lucide-react';
import { Election } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  elections: Election[];
  onSelectElection: (id: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  elections,
  onSelectElection,
  onNavigateSection,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const quickActions = [
    {
      id: 'action-audit',
      title: 'AI Manifesto Auditor',
      subtitle: 'Audit candidate pledges and budget feasibility',
      icon: <Bot className="w-4 h-4 text-neutral-400" />,
      action: () => {
        onNavigateSection('studio');
        onClose();
      },
    },
    {
      id: 'action-vote',
      title: 'Voting Booth & Humanity Gate',
      subtitle: 'Authenticate GoodDollar identity and cast ballot',
      icon: <Vote className="w-4 h-4 text-neutral-400" />,
      action: () => {
        onNavigateSection('studio');
        onClose();
      },
    },
    {
      id: 'action-ledger',
      title: 'Live Public Ledger',
      subtitle: 'Inspect real-time on-chain tally and receipts',
      icon: <FileSpreadsheet className="w-4 h-4 text-neutral-400" />,
      action: () => {
        onNavigateSection('ledger');
        onClose();
      },
    },
    {
      id: 'action-how',
      title: 'How It Works (Protocol Steps)',
      subtitle: 'Step-by-step walkthrough of Kura architecture',
      icon: <ShieldCheck className="w-4 h-4 text-neutral-400" />,
      action: () => {
        onNavigateSection('how-it-works');
        onClose();
      },
    },
  ];

  // Search candidate pledges
  const matchedCandidates: {
    electionId: string;
    candidateName: string;
    role: string;
    matchedPledge?: string;
  }[] = [];

  if (query.trim()) {
    const q = query.toLowerCase();
    elections.forEach((el) => {
      el.candidates.forEach((cand) => {
        const nameMatch = cand.name.toLowerCase().includes(q);
        const roleMatch = cand.role.toLowerCase().includes(q);
        const pledge = cand.pledges.find((p) => p.pledge.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));

        if (nameMatch || roleMatch || pledge) {
          matchedCandidates.push({
            electionId: el.id,
            candidateName: cand.name,
            role: cand.role,
            matchedPledge: pledge?.pledge,
          });
        }
      });
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div
        className="w-full max-w-xl rounded-xl border border-neutral-800 bg-[#121316] shadow-2xl overflow-hidden font-mono text-xs"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 border-b border-neutral-800 bg-neutral-900/50">
          <Search className="w-4 h-4 text-neutral-500 mr-2.5" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search elections, candidate policies, or navigate..."
            className="w-full py-3.5 bg-transparent text-neutral-100 placeholder-neutral-500 text-xs focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded text-neutral-500 hover:text-neutral-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-3">
          {/* Matched Policies / Candidates if searching */}
          {query.trim() && matchedCandidates.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] text-neutral-500 uppercase tracking-wider">
                Candidate Pledges & Policies
              </div>
              <div className="space-y-1">
                {matchedCandidates.map((c, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onSelectElection(c.electionId);
                      onNavigateSection('studio');
                      onClose();
                    }}
                    className="w-full text-left p-2 rounded-lg hover:bg-neutral-800/60 transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <div className="text-neutral-200 font-semibold">{c.candidateName}</div>
                      <div className="text-[11px] text-neutral-400">{c.role}</div>
                      {c.matchedPledge && (
                        <div className="text-[10px] text-neutral-500 mt-0.5 line-clamp-1">
                          Pledge: {c.matchedPledge}
                        </div>
                      )}
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-300" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div>
            <div className="px-2 py-1 text-[10px] text-neutral-500 uppercase tracking-wider">
              Navigation & Workspaces
            </div>
            <div className="space-y-1">
              {quickActions.map((qa) => (
                <button
                  key={qa.id}
                  onClick={qa.action}
                  className="w-full text-left p-2 rounded-lg hover:bg-neutral-800/60 transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded border border-neutral-800 bg-neutral-900">
                      {qa.icon}
                    </div>
                    <div>
                      <div className="text-neutral-200 font-semibold">{qa.title}</div>
                      <div className="text-[11px] text-neutral-400">{qa.subtitle}</div>
                    </div>
                  </div>
                  <CornerDownLeft className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-300" />
                </button>
              ))}
            </div>
          </div>

          {/* Elections List */}
          <div>
            <div className="px-2 py-1 text-[10px] text-neutral-500 uppercase tracking-wider">
              Active Elections
            </div>
            <div className="space-y-1">
              {elections.map((el) => (
                <button
                  key={el.id}
                  onClick={() => {
                    onSelectElection(el.id);
                    onNavigateSection('studio');
                    onClose();
                  }}
                  className="w-full text-left p-2 rounded-lg hover:bg-neutral-800/60 transition-colors flex items-center justify-between group"
                >
                  <div>
                    <div className="text-neutral-200 font-semibold">{el.title}</div>
                    <div className="text-[11px] text-neutral-500">{el.entity}</div>
                  </div>
                  <span className="text-[10px] px-1.5 py-0.5 rounded border border-neutral-800 text-neutral-400">
                    {el.totalVotes} votes
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 border-t border-neutral-800 bg-neutral-950 flex items-center justify-between text-[11px] text-neutral-500">
          <span>Search or navigate effortlessly</span>
          <div className="flex items-center gap-2">
            <span>ESC to close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
