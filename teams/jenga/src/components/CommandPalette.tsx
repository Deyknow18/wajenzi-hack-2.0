import React, { useState, useEffect } from 'react';
import { Search, X, Bot, ShieldCheck, Vote, FileSpreadsheet, ArrowRight, CornerDownLeft, Sparkles, Cpu } from 'lucide-react';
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
      id: 'action-pitch',
      title: 'Pitch deck',
      subtitle: '10-slide presentation',
      hash: '#pitch',
      icon: <Sparkles className="w-4 h-4 text-neutral-400" />,
      action: () => {
        window.location.pathname = '/pitch';
        onClose();
      },
    },
    {
      id: 'action-tech',
      title: 'Tech architecture',
      subtitle: 'Celo & Celina under the hood',
      hash: '#how-it-works',
      icon: <Cpu className="w-4 h-4 text-neutral-400" />,
      action: () => {
        window.location.pathname = '/how-it-works';
        onClose();
      },
    },
    {
      id: 'action-how',
      title: 'How it works',
      subtitle: 'Protocol walkthrough',
      hash: '#how',
      icon: <ShieldCheck className="w-4 h-4 text-neutral-400" />,
      action: () => {
        window.location.hash = '#how';
        onNavigateSection('how');
        onClose();
      },
    },
    {
      id: 'action-audit',
      title: 'Auditor',
      subtitle: 'AI candidate analysis',
      hash: '#auditor',
      icon: <Bot className="w-4 h-4 text-neutral-400" />,
      action: () => {
        window.location.hash = '#auditor';
        onNavigateSection('auditor');
        onClose();
      },
    },
    {
      id: 'action-vote',
      title: 'Vote',
      subtitle: 'Cast your ballot',
      hash: '#vote',
      icon: <Vote className="w-4 h-4 text-neutral-400" />,
      action: () => {
        window.location.hash = '#vote';
        onNavigateSection('vote');
        onClose();
      },
    },
    {
      id: 'action-ledger',
      title: 'Results',
      subtitle: 'Real-time tally',
      hash: '#ledger',
      icon: <FileSpreadsheet className="w-4 h-4 text-neutral-400" />,
      action: () => {
        window.location.hash = '#ledger';
        onNavigateSection('ledger');
        onClose();
      },
    },
  ];

  // Matched Candidate Pledges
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
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-md animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-[#141414] shadow-2xl overflow-hidden font-sans border border-white/[0.08]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar (matching bencho.dev typography) */}
        <div className="flex items-center px-4 py-3.5 border-b border-white/[0.06] bg-[#161616]">
          <Search className="w-4 h-4 text-neutral-400 mr-3" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search candidates, pledges, or navigate..."
            className="w-full bg-transparent text-white placeholder-neutral-500 text-sm font-sans focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-full text-neutral-400 hover:text-white hover:bg-white/[0.06] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-80 overflow-y-auto p-3 space-y-4">
          {/* Matched Policies / Candidates */}
          {query.trim() && matchedCandidates.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
                Candidate Pledges
              </div>
              <div className="space-y-1">
                {matchedCandidates.map((c, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onSelectElection(c.electionId);
                      window.location.hash = '#auditor';
                      onNavigateSection('auditor');
                      onClose();
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-white/[0.06] transition-colors flex items-center justify-between group"
                  >
                    <div>
                      <div className="text-sm font-medium text-white">{c.candidateName}</div>
                      <div className="text-xs text-neutral-400">{c.role}</div>
                      {c.matchedPledge && (
                        <div className="text-xs text-neutral-400 mt-0.5 line-clamp-1">
                          {c.matchedPledge}
                        </div>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4 text-neutral-500 group-hover:text-white transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Actions (Navigate) */}
          <div>
            <div className="px-2 py-1 text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
              Navigate
            </div>
            <div className="space-y-1">
              {quickActions.map((qa) => (
                <button
                  key={qa.id}
                  onClick={qa.action}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/[0.06] transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 rounded-lg bg-white/[0.06] text-neutral-300">
                      {qa.icon}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{qa.title}</div>
                      <div className="text-xs text-neutral-400">{qa.subtitle}</div>
                    </div>
                  </div>
                  <CornerDownLeft className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white transition-colors" />
                </button>
              ))}
            </div>
          </div>

          {/* Trending Polls */}
          <div>
            <div className="px-2 py-1 text-[11px] font-medium text-neutral-500 uppercase tracking-wider">
              Trending Polls
            </div>
            <div className="space-y-1">
              {elections.map((el) => (
                <button
                  key={el.id}
                  onClick={() => {
                    onSelectElection(el.id);
                    window.location.hash = '#auditor';
                    onNavigateSection('auditor');
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/[0.06] transition-colors flex items-center justify-between group"
                >
                  <div>
                    <div className="text-sm font-medium text-white">{el.title}</div>
                    <div className="text-xs text-neutral-500">{el.entity}</div>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-white/[0.06] text-neutral-300 font-mono">
                    {el.totalVotes.toLocaleString()}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2.5 border-t border-white/[0.06] bg-[#121212] flex items-center justify-between text-xs text-neutral-500">
          <span>Jump to page with #</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
