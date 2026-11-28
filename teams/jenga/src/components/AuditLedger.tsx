import React, { useState } from 'react';
import { Election, BallotReceipt } from '../types';
import { Search } from 'lucide-react';

interface AuditLedgerProps {
  election: Election;
  receipts: BallotReceipt[];
}

export const AuditLedger: React.FC<AuditLedgerProps> = ({
  election,
  receipts,
}) => {
  const [filter, setFilter] = useState('');

  const electionReceipts = receipts.filter((r) => r.electionId === election.id);
  const filtered = electionReceipts.filter(
    (r) =>
      r.candidateName.toLowerCase().includes(filter.toLowerCase()) ||
      r.ballotId.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <section id="ledger" className="py-20 px-4 sm:px-6 max-w-3xl mx-auto space-y-12">
      {/* Title */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-2">
          Live Results
        </h2>
        <p className="text-xs sm:text-sm text-neutral-400 font-normal">
          {election.title} — Real-time public tally ({election.totalVotes.toLocaleString()} votes).
        </p>
      </div>

      {/* Tally Bars (Clean, borderless, fluid) */}
      <div className="space-y-4">
        {election.candidates.map((cand) => {
          const pct =
            election.totalVotes > 0
              ? Math.round((cand.votingCount / election.totalVotes) * 100)
              : 0;

          return (
            <div key={cand.id} className="space-y-1.5 text-xs">
              <div className="flex justify-between items-baseline">
                <span className="font-medium text-white">{cand.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-neutral-500">{cand.votingCount.toLocaleString()} votes</span>
                  <span className="font-semibold text-white w-10 text-right">{pct}%</span>
                </div>
              </div>
              <div className="w-full h-1.5 rounded-full bg-[#161616] overflow-hidden">
                <div
                  className="h-full bg-white rounded-full transition-all duration-700"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Ballots List */}
      <div className="space-y-4 pt-6">
        <div className="flex items-center justify-between">
          <span className="text-xs text-neutral-400 font-medium">Recent ballots</span>
          <div className="relative">
            <Search className="w-3 h-3 absolute left-3 top-2.5 text-neutral-500" />
            <input
              type="text"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter..."
              className="pl-8 pr-3 py-1 text-xs rounded-full bg-[#141414] text-white placeholder-neutral-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="space-y-1 text-xs">
          {filtered.slice(0, 10).map((r) => (
            <div
              key={r.ballotId}
              className="py-2.5 px-3 rounded-lg flex items-center justify-between hover:bg-[#141414] transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-white font-medium">{r.candidateName}</span>
                <span className="text-[11px] text-neutral-500 font-mono">#{r.ballotId}</span>
              </div>
              <span className="text-[11px] text-neutral-500 font-mono">
                {new Date(r.timestamp).toLocaleTimeString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
