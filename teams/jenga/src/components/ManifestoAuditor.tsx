import React, { useState } from 'react';
import { Election } from '../types';
import { aiAuditor } from '../services/aiAuditor';
import { Bot, ChevronRight } from 'lucide-react';

interface ManifestoAuditorProps {
  election: Election;
  onProceedToVote: (candidateId: string) => void;
}

export const ManifestoAuditor: React.FC<ManifestoAuditorProps> = ({
  election,
  onProceedToVote,
}) => {
  const [selectedCandidateId, setSelectedCandidateId] = useState(
    election.candidates[0]?.id || ''
  );
  const [query, setQuery] = useState('');
  const [aiAnswer, setAiAnswer] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const activeCandidate =
    election.candidates.find((c) => c.id === selectedCandidateId) ||
    election.candidates[0];

  const handleAsk = (text?: string) => {
    const q = text || query;
    if (!q.trim()) return;
    setLoading(true);
    setAiAnswer(null);

    setTimeout(() => {
      const res = aiAuditor.answerVoterQuery(election, q);
      setAiAnswer(res);
      setLoading(false);
    }, 300);
  };

  const quickPrompts = [
    'Who has the lowest financial risk?',
    'Compare top promises',
    'Which plan is most realistic?',
  ];

  return (
    <section id="auditor" className="py-20 px-4 sm:px-6 max-w-4xl mx-auto space-y-12">
      {/* Title */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-2">
          Explore AI Insights
        </h2>
        <p className="text-xs sm:text-sm text-neutral-400 font-normal">
          Objective scrutiny of campaign promises and budget reality for {election.title}.
        </p>
      </div>

      {/* Candidate Pills */}
      <div className="flex flex-wrap gap-2 text-xs">
        {election.candidates.map((c) => {
          const isSelected = c.id === activeCandidate.id;
          return (
            <button
              key={c.id}
              onClick={() => setSelectedCandidateId(c.id)}
              className={`px-4 py-2 rounded-full transition-all text-xs ${
                isSelected
                  ? 'bg-white text-black font-medium'
                  : 'bg-[#141414] text-neutral-400 hover:text-white'
              }`}
            >
              <span>{c.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Candidate Insights (No boxy cards & borders!) */}
      <div className="space-y-6">
        <div>
          <div className="flex items-baseline justify-between mb-1">
            <h3 className="text-xl font-medium text-white">{activeCandidate.name}</h3>
            <span
              className={`text-xs font-mono font-medium ${
                activeCandidate.budgetFeasibilityScore > 75
                  ? 'text-emerald-400'
                  : 'text-amber-400'
              }`}
            >
              {activeCandidate.budgetFeasibilityScore}% Feasible
            </span>
          </div>
          <p className="text-xs text-neutral-400 font-mono">{activeCandidate.role} — {activeCandidate.organization}</p>
        </div>

        <p className="text-sm text-neutral-300 leading-relaxed max-w-2xl">
          {activeCandidate.summary}
        </p>

        {/* Core Promises List */}
        <div className="space-y-2 pt-2">
          <div className="text-xs text-neutral-500 uppercase tracking-wider font-mono">
            Key Pledges
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {activeCandidate.pledges.map((p, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#141414]">
                <div className="text-neutral-500 text-[10px] font-mono uppercase mb-0.5">
                  {p.category}
                </div>
                <div className="text-neutral-200">{p.pledge}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Risk alert */}
        {activeCandidate.riskFlags.length > 0 && (
          <div className="p-3 rounded-xl bg-amber-950/20 text-amber-300 text-xs font-mono space-y-1">
            <span className="font-semibold uppercase tracking-wider text-[10px]">
              AI Watch-Out
            </span>
            <p className="text-neutral-300 font-sans text-xs">
              {activeCandidate.riskFlags[0]}
            </p>
          </div>
        )}

        {/* Select to vote action */}
        <div>
          <a
            href="#vote"
            onClick={() => onProceedToVote(activeCandidate.id)}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-black hover:bg-neutral-200 text-xs font-medium transition-colors"
          >
            <span>Vote for {activeCandidate.name.split(' ')[0]}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Instant Ask AI Bar */}
      <div className="pt-6 space-y-3">
        <div className="flex items-center gap-2 text-xs text-neutral-400">
          <Bot className="w-3.5 h-3.5 text-neutral-300" />
          <span>Ask anything about these candidates:</span>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          {quickPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuery(p);
                handleAsk(p);
              }}
              className="text-[11px] px-3 py-1 rounded-full bg-[#141414] text-neutral-400 hover:text-white transition-colors"
            >
              {p}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
            placeholder="e.g., Compare cafeteria subsidies vs Wi-Fi upgrades..."
            className="flex-1 px-4 py-2.5 text-xs rounded-full bg-[#141414] text-white placeholder-neutral-500 focus:outline-none"
          />
          <button
            onClick={() => handleAsk()}
            disabled={loading || !query.trim()}
            className="px-5 py-2.5 text-xs font-medium rounded-full bg-white text-black hover:bg-neutral-200 disabled:opacity-40 transition-colors"
          >
            {loading ? 'Analyzing...' : 'Ask'}
          </button>
        </div>

        {aiAnswer && (
          <div className="p-4 rounded-xl bg-[#141414] text-xs text-neutral-300 leading-relaxed whitespace-pre-line">
            {aiAnswer}
          </div>
        )}
      </div>
    </section>
  );
};
