import React, { useState } from 'react';
import { Election, VoterVerification, BallotReceipt, CelinaNetworkStatus } from '../types';
import { celina } from '../services/celina';
import { votingEngine } from '../services/votingEngine';
import { Check, ArrowRight, RefreshCw, ShieldCheck } from 'lucide-react';

interface VotingBoothProps {
  election: Election;
  voterAddress: string;
  onAddressChange: (addr: string) => void;
  preselectedCandidateId?: string;
  networkStatus?: CelinaNetworkStatus | null;
  onVoteCastSuccess: (receipt: BallotReceipt) => void;
}

export const VotingBooth: React.FC<VotingBoothProps> = ({
  election,
  voterAddress,
  onAddressChange,
  preselectedCandidateId,
  onVoteCastSuccess,
}) => {
  const [selectedCandidateId, setSelectedCandidateId] = useState(
    preselectedCandidateId || election.candidates[0]?.id || ''
  );
  const [verification, setVerification] = useState<VoterVerification | null>({
    address: voterAddress,
    isVerifiedHuman: true,
    humanityScore: 96,
    provider: 'gooddollar',
    details: {
      faceAuthCompleted: true,
      ubiEntitled: true,
      sybilRiskScore: 0.2,
    },
  });
  const [isVerifying, setIsVerifying] = useState(false);
  const [isCasting, setIsCasting] = useState(false);
  const [receipt, setReceipt] = useState<BallotReceipt | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleVerify = async (addr?: string) => {
    const target = addr || voterAddress;
    setIsVerifying(true);
    setError(null);
    try {
      const res = await celina.verifyGoodDollarIdentity(target);
      setVerification(res);
      if (!res.isVerifiedHuman) {
        setError('Verification failed. Only verified living humans can cast a ballot.');
      }
    } catch {
      setError('Verification could not complete. Please retry.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleVote = () => {
    if (!verification?.isVerifiedHuman) {
      setError('Please verify your human status first.');
      return;
    }
    setIsCasting(true);
    setError(null);

    setTimeout(() => {
      const res = votingEngine.castVote(
        election.id,
        selectedCandidateId,
        voterAddress,
        31849204
      );
      if (res.success && res.receipt) {
        setReceipt(res.receipt);
        onVoteCastSuccess(res.receipt);
      } else {
        setError(res.error || 'Failed to submit ballot.');
      }
      setIsCasting(false);
    }, 400);
  };

  return (
    <section id="vote" className="py-20 px-4 sm:px-6 max-w-2xl mx-auto space-y-10">
      {/* Title */}
      <div>
        <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-2">
          Cast your vote
        </h2>
        <p className="text-xs sm:text-sm text-neutral-400 font-normal">
          {election.title} — 1 verified human, 1 vote.
        </p>
      </div>

      {/* Human Verification Step (Clean, zero tech jargon) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-neutral-400 font-medium">1. Voter verification</span>
          {verification?.isVerifiedHuman ? (
            <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Human</span>
            </span>
          ) : (
            <button
              onClick={() => handleVerify()}
              disabled={isVerifying}
              className="text-xs text-neutral-300 hover:text-white underline"
            >
              {isVerifying ? 'Verifying...' : 'Verify now'}
            </button>
          )}
        </div>

        {/* Quick Profile Switcher for Testing */}
        <div className="flex flex-wrap gap-2 text-xs">
          <button
            onClick={() => {
              onAddressChange('0x71C5682F2665c1A45da5bB56E5a2eC6615b3e492');
              handleVerify('0x71C5682F2665c1A45da5bB56E5a2eC6615b3e492');
            }}
            className={`px-3 py-1.5 rounded-full transition-colors ${
              voterAddress.startsWith('0x71C')
                ? 'bg-white text-black font-medium'
                : 'bg-[#141414] text-neutral-400 hover:text-white'
            }`}
          >
            Human voter
          </button>
          <button
            onClick={() => {
              onAddressChange('0x0000000000000000000000000000000000000bad');
              handleVerify('0x0000000000000000000000000000000000000bad');
            }}
            className={`px-3 py-1.5 rounded-full transition-colors ${
              voterAddress.includes('bad')
                ? 'bg-rose-950 text-rose-300 font-medium'
                : 'bg-[#141414] text-neutral-400 hover:text-white'
            }`}
          >
            Test bot rejection
          </button>
        </div>
      </div>

      {/* Choice Selection (Fluid list, no heavy borders!) */}
      <div className="space-y-3">
        <span className="text-xs text-neutral-400 font-medium">2. Choose candidate</span>
        <div className="space-y-2">
          {election.candidates.map((cand) => {
            const isSelected = cand.id === selectedCandidateId;
            return (
              <div
                key={cand.id}
                onClick={() => setSelectedCandidateId(cand.id)}
                className={`p-4 rounded-xl cursor-pointer transition-colors flex items-center justify-between ${
                  isSelected
                    ? 'bg-[#1a1a1a] text-white'
                    : 'bg-[#121212] text-neutral-400 hover:text-white hover:bg-[#161616]'
                }`}
              >
                <div>
                  <div className="text-sm font-medium text-white">{cand.name}</div>
                  <div className="text-xs text-neutral-500">{cand.organization}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-neutral-500 font-mono">
                    {cand.budgetFeasibilityScore}% Feasible
                  </span>
                  <div
                    className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      isSelected ? 'bg-white text-black' : 'border border-neutral-700'
                    }`}
                  >
                    {isSelected && <Check className="w-2.5 h-2.5" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-rose-950/20 text-rose-400 text-xs">
          {error}
        </div>
      )}

      {/* Submit Button */}
      <div>
        <button
          onClick={handleVote}
          disabled={isCasting || !verification?.isVerifiedHuman}
          className="w-full py-3.5 px-6 rounded-full bg-white text-black hover:bg-neutral-200 text-xs font-semibold uppercase tracking-wider disabled:opacity-30 transition-colors flex items-center justify-center gap-2"
        >
          {isCasting ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Recording vote...</span>
            </>
          ) : (
            <>
              <span>Confirm Vote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>

      {/* Confirmation Receipt */}
      {receipt && (
        <div className="p-5 rounded-xl bg-[#141414] text-xs space-y-2 animate-in fade-in">
          <div className="flex items-center gap-2 text-emerald-400 font-medium">
            <Check className="w-4 h-4" />
            <span>Vote successfully recorded</span>
          </div>
          <div className="text-neutral-400 text-[11px] leading-relaxed">
            Ballot registered for <span className="text-white font-medium">{receipt.candidateName}</span>. Your choice is permanently stored and verified on the open ledger.
          </div>
          <div className="pt-2">
            <a href="#ledger" className="text-neutral-300 hover:text-white underline text-[11px]">
              View live ledger results
            </a>
          </div>
        </div>
      )}
    </section>
  );
};
