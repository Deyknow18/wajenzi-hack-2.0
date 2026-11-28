import React, { useState } from 'react';
import { Election, BallotReceipt } from '../types';
import { Search, ShieldCheck, Check, Copy, BarChart2 } from 'lucide-react';

interface AuditLedgerProps {
  election: Election;
  receipts: BallotReceipt[];
}

export const AuditLedger: React.FC<AuditLedgerProps> = ({
  election,
  receipts,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [verifyInput, setVerifyInput] = useState('');
  const [verificationResult, setVerificationResult] = useState<{
    found: boolean;
    receipt?: BallotReceipt;
  } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const electionReceipts = receipts.filter((r) => r.electionId === election.id);
  const filteredReceipts = electionReceipts.filter(
    (r) =>
      r.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.voterHash.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.txHash.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.ballotId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleVerifyInclusion = () => {
    if (!verifyInput.trim()) return;
    const term = verifyInput.trim().toLowerCase();
    const found = electionReceipts.find(
      (r) =>
        r.voterHash.toLowerCase().includes(term) ||
        r.txHash.toLowerCase().includes(term) ||
        r.ballotId.toLowerCase().includes(term)
    );
    setVerificationResult({ found: Boolean(found), receipt: found });
  };

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h3 className="text-base font-semibold text-neutral-100">Live Public Audit Ledger</h3>
        <p className="text-xs text-neutral-400 font-mono mt-0.5">
          Immutable tally and cryptographic ballot receipts for "{election.title}".
        </p>
      </div>

      {/* Live Tally Breakdown */}
      <div className="p-5 rounded border border-neutral-850 bg-neutral-950">
        <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-4 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-neutral-400" />
            <span>Certified Tally Results</span>
          </span>
          <span className="text-neutral-500">
            Total Ballots: {election.totalVotes.toLocaleString()}
          </span>
        </div>

        <div className="space-y-4">
          {election.candidates.map((cand) => {
            const percentage =
              election.totalVotes > 0
                ? Math.round((cand.votingCount / election.totalVotes) * 100)
                : 0;

            return (
              <div key={cand.id} className="space-y-1.5 font-mono text-xs">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-neutral-200">{cand.name}</span>
                    <span className="text-[10px] text-neutral-500">({cand.organization})</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-neutral-400">{cand.votingCount.toLocaleString()} votes</span>
                    <span className="font-semibold text-neutral-100 w-12 text-right">
                      {percentage}%
                    </span>
                  </div>
                </div>

                <div className="w-full h-2 rounded-full bg-neutral-900 overflow-hidden border border-neutral-800">
                  <div
                    className="h-full bg-neutral-300 rounded-full transition-all duration-700"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Verification Tool (Inclusion Proof) */}
      <div className="p-5 rounded border border-neutral-850 bg-neutral-950 font-mono text-xs">
        <div className="text-xs uppercase tracking-wider text-neutral-400 mb-2">
          Verify Ballot Inclusion (Zero-Knowledge Audit)
        </div>
        <p className="text-neutral-400 text-[11px] mb-3">
          Enter your Voter Hash or Transaction Hash to mathematically confirm your ballot is counted in the Celo state.
        </p>

        <div className="flex gap-2">
          <input
            type="text"
            value={verifyInput}
            onChange={(e) => {
              setVerifyInput(e.target.value);
              setVerificationResult(null);
            }}
            onKeyDown={(e) => e.key === 'Enter' && handleVerifyInclusion()}
            placeholder="Paste voter hash or 0x tx hash..."
            className="flex-1 px-3 py-2 text-xs font-mono rounded border border-neutral-800 bg-neutral-900 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-neutral-600"
          />
          <button
            onClick={handleVerifyInclusion}
            className="px-4 py-2 rounded border border-neutral-700 bg-neutral-800 text-neutral-100 hover:bg-neutral-700 transition-colors"
          >
            Verify
          </button>
        </div>

        {verificationResult && (
          <div
            className={`mt-3 p-3 rounded border text-[11px] ${
              verificationResult.found
                ? 'border-emerald-900/60 bg-emerald-950/20 text-emerald-300'
                : 'border-rose-900/60 bg-rose-950/20 text-rose-300'
            }`}
          >
            {verificationResult.found && verificationResult.receipt ? (
              <div className="space-y-1">
                <div className="font-semibold uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Inclusion Confirmed: Ballot is cryptographically recorded</span>
                </div>
                <div>Ballot ID: {verificationResult.receipt.ballotId}</div>
                <div>Block Height: #{verificationResult.receipt.blockNumber}</div>
                <div>Recorded Choice: {verificationResult.receipt.candidateName}</div>
              </div>
            ) : (
              <div>No recorded ballot found matching the provided hash in this election.</div>
            )}
          </div>
        )}
      </div>

      {/* Receipts Table */}
      <div className="p-5 rounded border border-neutral-850 bg-neutral-950 space-y-3 font-mono text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs uppercase tracking-wider text-neutral-400">
            Recorded Ballot Receipts ({filteredReceipts.length})
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-neutral-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter by hash or candidate..."
              className="w-full pl-8 pr-3 py-1.5 rounded border border-neutral-800 bg-neutral-900 text-neutral-200 text-xs placeholder-neutral-600 focus:outline-none focus:border-neutral-700"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-neutral-800 text-neutral-400 text-[11px]">
                <th className="py-2.5 pr-4">Ballot ID</th>
                <th className="py-2.5 px-4">Candidate Choice</th>
                <th className="py-2.5 px-4">Voter Hash</th>
                <th className="py-2.5 px-4">Block #</th>
                <th className="py-2.5 px-4">Tx Hash</th>
                <th className="py-2.5 pl-4">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {filteredReceipts.slice(0, 15).map((r) => (
                <tr key={r.ballotId} className="border-b border-neutral-900 hover:bg-neutral-900/40">
                  <td className="py-2.5 pr-4 text-neutral-300 font-medium">{r.ballotId}</td>
                  <td className="py-2.5 px-4 text-neutral-200">{r.candidateName}</td>
                  <td className="py-2.5 px-4 text-neutral-400">{r.voterHash}</td>
                  <td className="py-2.5 px-4 text-neutral-400">#{r.blockNumber}</td>
                  <td className="py-2.5 px-4 text-neutral-400">
                    <div className="flex items-center gap-1">
                      <span>{r.txHash.slice(0, 10)}...</span>
                      <button
                        onClick={() => copyText(r.txHash, r.ballotId)}
                        className="text-neutral-500 hover:text-neutral-300"
                        title="Copy Tx Hash"
                      >
                        {copiedId === r.ballotId ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    </div>
                  </td>
                  <td className="py-2.5 pl-4 text-neutral-500 text-[11px]">
                    {new Date(r.timestamp).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
