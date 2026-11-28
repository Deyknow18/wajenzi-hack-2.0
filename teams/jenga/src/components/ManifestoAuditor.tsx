import React, { useState } from 'react';
import { Election, VoterPersona } from '../types';
import { VOTER_PERSONAS } from '../services/mockElections';
import { aiAuditor, AuditResult } from '../services/aiAuditor';
import { Bot, AlertTriangle, ChevronRight, Table } from 'lucide-react';

interface ManifestoAuditorProps {
  election: Election;
  onProceedToVote: (candidateId: string) => void;
}

export const ManifestoAuditor: React.FC<ManifestoAuditorProps> = ({
  election,
  onProceedToVote,
}) => {
  const [selectedPersona, setSelectedPersona] = useState<VoterPersona>(VOTER_PERSONAS[0]);
  const [activeQuery, setActiveQuery] = useState('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isQuerying, setIsQuerying] = useState(false);
  const [showMatrix, setShowMatrix] = useState(false);

  const auditResults: Record<string, AuditResult> = {};
  election.candidates.forEach((cand) => {
    auditResults[cand.id] = aiAuditor.auditCandidate(cand, selectedPersona);
  });

  const comparisonMatrix = aiAuditor.getComparisonMatrix(election);

  const handleAskAI = (promptText?: string) => {
    const q = promptText || activeQuery;
    if (!q) return;
    setIsQuerying(true);
    setAiResponse(null);

    setTimeout(() => {
      const response = aiAuditor.answerVoterQuery(election, q);
      setAiResponse(response);
      setIsQuerying(false);
    }, 400);
  };

  const samplePrompts = [
    'Compare budget feasibility across candidates',
    'Which candidate provides the most realistic infrastructure plan?',
    'What are the identified financial risk flags?',
  ];

  return (
    <div className="space-y-8">
      {/* Voter Persona Filter Bar */}
      <div className="p-5 rounded-2xl border border-white/[0.06] bg-[#121212]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
              Voter Ethos Calibration
            </span>
            <p className="text-xs text-neutral-500 font-mono mt-0.5">
              Select an audit persona to score candidate platform alignment against your priorities.
            </p>
          </div>
          <button
            onClick={() => setShowMatrix(!showMatrix)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded-full border border-white/[0.08] bg-[#161616] text-neutral-300 hover:text-white hover:border-white/[0.14] transition-colors w-fit"
          >
            <Table className="w-3.5 h-3.5 text-neutral-400" />
            <span>{showMatrix ? 'Close Policy Matrix' : 'Side-by-Side Matrix'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {VOTER_PERSONAS.map((persona) => {
            const isSelected = persona.id === selectedPersona.id;
            return (
              <button
                key={persona.id}
                onClick={() => setSelectedPersona(persona)}
                className={`text-left p-3.5 rounded-xl border transition-all text-xs font-mono ${
                  isSelected
                    ? 'border-white/[0.2] bg-[#1a1a1a] text-white shadow-sm'
                    : 'border-white/[0.06] bg-[#0e0e0e] text-neutral-400 hover:border-white/[0.1] hover:text-neutral-300'
                }`}
              >
                <div className="font-semibold text-neutral-200 mb-1">{persona.label}</div>
                <div className="text-[11px] text-neutral-500 leading-relaxed">
                  {persona.description}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Side-by-Side Comparison Matrix */}
      {showMatrix && (
        <div className="p-5 rounded-2xl border border-white/[0.06] bg-[#121212] overflow-x-auto">
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-3">
            Policy Comparison Matrix
          </div>
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-white/[0.06] text-neutral-400">
                <th className="py-2.5 pr-4">Category</th>
                {election.candidates.map((cand) => (
                  <th key={cand.id} className="py-2.5 px-4">
                    {cand.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonMatrix.map((item, idx) => (
                <tr key={idx} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                  <td className="py-3 pr-4 font-semibold text-neutral-300">{item.category}</td>
                  {item.candidateNotes.map((note) => (
                    <td key={note.candidateId} className="py-3 px-4 text-neutral-400 align-top">
                      <p className="text-neutral-300 mb-1">{note.stance}</p>
                      <div className="flex items-center gap-2 text-[10px]">
                        <span className="text-neutral-500">Feasibility: {note.feasibility}/100</span>
                        <span className="text-neutral-600">/</span>
                        <span className="text-neutral-500 capitalize">Risk: {note.risk}</span>
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Candidate Manifesto Audit Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-neutral-500 uppercase tracking-wider">
          <span>Candidate Platforms ({election.candidates.length})</span>
          <span>Filtered by: {selectedPersona.label}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {election.candidates.map((candidate) => {
            const audit = auditResults[candidate.id];

            return (
              <div
                key={candidate.id}
                className="p-6 rounded-2xl border border-white/[0.06] bg-[#121212] flex flex-col justify-between space-y-4 hover:border-white/[0.12] transition-all"
              >
                <div>
                  {/* Candidate Header */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-medium text-white text-base">{candidate.name}</h4>
                      <p className="text-xs text-neutral-400 font-mono mt-0.5">{candidate.role}</p>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-white/[0.08] text-neutral-400">
                      {candidate.organization}
                    </span>
                  </div>

                  <p className="text-xs text-neutral-400 leading-relaxed mb-4">{candidate.summary}</p>

                  {/* Audit Metrics */}
                  <div className="space-y-2.5 p-3 rounded-xl border border-white/[0.04] bg-[#0c0c0c] text-xs font-mono mb-4">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-neutral-500">Budget Feasibility</span>
                        <span
                          className={
                            candidate.budgetFeasibilityScore > 75
                              ? 'text-emerald-400'
                              : candidate.budgetFeasibilityScore > 50
                              ? 'text-amber-400'
                              : 'text-rose-400'
                          }
                        >
                          {candidate.budgetFeasibilityScore}/100
                        </span>
                      </div>
                      <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            candidate.budgetFeasibilityScore > 75
                              ? 'bg-emerald-500'
                              : candidate.budgetFeasibilityScore > 50
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                          }`}
                          style={{ width: `${candidate.budgetFeasibilityScore}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-neutral-500">Ethos Match ({selectedPersona.label})</span>
                        <span className="text-neutral-300">{audit.personaAlignment}%</span>
                      </div>
                      <div className="w-full h-1 bg-neutral-900 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-neutral-300 rounded-full"
                          style={{ width: `${audit.personaAlignment}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Identified Risk Factors */}
                  {candidate.riskFlags.length > 0 && (
                    <div className="mb-4">
                      <div className="text-[11px] font-mono text-amber-500/90 uppercase tracking-wider flex items-center gap-1.5 mb-1.5">
                        <AlertTriangle className="w-3 h-3 text-amber-400" />
                        <span>Identified Risk Factors</span>
                      </div>
                      <ul className="space-y-1">
                        {candidate.riskFlags.map((risk, idx) => (
                          <li
                            key={idx}
                            className="text-[11px] font-mono text-neutral-400 leading-relaxed pl-2 border-l border-amber-900/50"
                          >
                            {risk}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Core Campaign Pledges */}
                  <div>
                    <div className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider mb-1.5">
                      Audited Pledges ({candidate.pledges.length})
                    </div>
                    <ul className="space-y-2">
                      {candidate.pledges.map((p, idx) => (
                        <li key={idx} className="text-xs text-neutral-300 font-mono">
                          <span className="text-neutral-500">[{p.category}]</span> {p.pledge}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Vote CTA */}
                <button
                  onClick={() => onProceedToVote(candidate.id)}
                  className="w-full py-2.5 px-3 rounded-full border border-white/[0.08] bg-[#161616] text-white hover:bg-[#202020] text-xs font-mono font-medium flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Select for Ballot</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Interactive AI Election Auditor Q&A Console */}
      <div className="p-6 rounded-2xl border border-white/[0.06] bg-[#121212]">
        <div className="flex items-center gap-2 mb-2">
          <Bot className="w-4 h-4 text-neutral-300" />
          <h4 className="text-sm font-medium text-white">AI Policy Fact-Check Console</h4>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border border-white/[0.08] text-neutral-400 ml-auto">
            Autonomous
          </span>
        </div>
        <p className="text-xs text-neutral-500 font-mono mb-4">
          Ask specific questions to cross-examine candidate pledges, capital expenditures, or feasibility claims.
        </p>

        {/* Suggested Prompts */}
        <div className="flex flex-wrap gap-2 mb-3">
          {samplePrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => {
                setActiveQuery(prompt);
                handleAskAI(prompt);
              }}
              className="text-[11px] font-mono px-3 py-1 rounded-full border border-white/[0.06] bg-[#161616] text-neutral-400 hover:text-white hover:border-white/[0.12] transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input box */}
        <div className="flex gap-2">
          <input
            type="text"
            value={activeQuery}
            onChange={(e) => setActiveQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
            placeholder="e.g., Which candidate has the lowest financial risk?"
            className="flex-1 px-4 py-2.5 text-xs font-mono rounded-full border border-white/[0.08] bg-[#0c0c0c] text-white placeholder-neutral-600 focus:outline-none focus:border-white/[0.2]"
          />
          <button
            onClick={() => handleAskAI()}
            disabled={isQuerying || !activeQuery.trim()}
            className="px-5 py-2.5 text-xs font-mono font-medium rounded-full bg-white text-black hover:bg-neutral-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {isQuerying ? 'Auditing...' : 'Audit'}
          </button>
        </div>

        {/* AI Output Window */}
        {aiResponse && (
          <div className="mt-4 p-4 rounded-xl border border-white/[0.06] bg-[#0e0e0e] text-xs font-mono text-neutral-300 leading-relaxed whitespace-pre-line">
            {aiResponse}
          </div>
        )}
      </div>
    </div>
  );
};
