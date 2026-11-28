import React, { useState } from 'react';
import { Election, VoterVerification, BallotReceipt, CelinaNetworkStatus } from '../types';
import { celina } from '../services/celina';
import { votingEngine } from '../services/votingEngine';
import { ShieldCheck, ShieldAlert, Check, Copy, ArrowRight, RefreshCw } from 'lucide-react';

interface VotingBoothProps {
  election: Election;
  voterAddress: string;
  onAddressChange: (addr: string) => void;
  preselectedCandidateId?: string;
  networkStatus: CelinaNetworkStatus | null;
  onVoteCastSuccess: (receipt: BallotReceipt) => void;
}

export const VotingBooth: React.FC<VotingBoothProps> = ({
  election,
  voterAddress,
  onAddressChange,
  preselectedCandidateId,
  networkStatus,
  onVoteCastSuccess,
}) => {
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>(
    preselectedCandidateId || election.candidates[0]?.id || ''
  );
  const [verification, setVerification] = useState<VoterVerification | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isCasting, setIsCasting] = useState(false);
  const [recentReceipt, setRecentReceipt] = useState<BallotReceipt | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedHash, setCopiedHash] = useState(false);

  const sampleVoterProfiles = [
    {
      label: 'Verified Human Student (0x71C...492)',
      address: '0x71C5682F2665c1A45da5bB56E5a2eC6615b3e492',
      type: 'verified',
    },
    {
      label: 'Verified SACCO Member (0x390...18B)',
      address: '0x390188d51a3F5630ec8b7463f82E8752c08Ce18B',
      type: 'verified',
    },
    {
      label: 'Automated Bot / Sybil Farm (0x000...Bad)',
      address: '0x0000000000000000000000000000000000000bad',
      type: 'bot',
    },
  ];

  const handleVerifyIdentity = async (addrToVerify?: string) => {
    const targetAddr = addrToVerify || voterAddress;
    if (!targetAddr) {
      setErrorMessage('Please provide a valid Celo address to verify.');
      return;
    }

    setIsVerifying(true);
    setErrorMessage(null);

    try {
      const result = await celina.verifyGoodDollarIdentity(targetAddr);
      setVerification(result);
      if (!result.isVerifiedHuman) {
        setErrorMessage(
          'Sybil check failed. This address has not completed GoodDollar biometric proof-of-humanity or is flagged for automated cluster activity.'
        );
      }
    } catch {
      setErrorMessage('Verification request failed. Check Celina API endpoint connection.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleCastBallot = () => {
    if (!verification?.isVerifiedHuman) {
      setErrorMessage('Verification required. Only verified unique humans may cast a ballot.');
      return;
    }

    if (!selectedCandidateId) {
      setErrorMessage('Please select a candidate or referendum option.');
      return;
    }

    setIsCasting(true);
    setErrorMessage(null);

    const blockHeight = networkStatus?.blockHeight || 31849204;

    setTimeout(() => {
      const result = votingEngine.castVote(
        election.id,
        selectedCandidateId,
        voterAddress,
        blockHeight
      );

      if (result.success && result.receipt) {
        setRecentReceipt(result.receipt);
        onVoteCastSuccess(result.receipt);
      } else {
        setErrorMessage(result.error || 'Failed to submit ballot transaction.');
      }
      setIsCasting(false);
    }, 600);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Title */}
      <div>
        <h3 className="text-base font-semibold text-neutral-100">Voting Booth & Humanity Gate</h3>
        <p className="text-xs text-neutral-400 font-mono mt-0.5">
          Step 1: Authenticate GoodDollar human identity via Celina. Step 2: Cast tamper-proof ballot on Celo.
        </p>
      </div>

      {/* Step 1: GoodDollar Humanity Gate */}
      <div className="p-5 rounded border border-neutral-850 bg-neutral-950">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full border border-neutral-700 bg-neutral-900 flex items-center justify-center text-[10px] font-mono text-neutral-300">
              1
            </span>
            <span className="text-xs font-mono font-medium text-neutral-200 uppercase tracking-wider">
              Sybil Resistance (GoodDollar via Celina)
            </span>
          </div>

          <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-neutral-800 bg-neutral-900 text-neutral-400">
            POST /v1/verify_gooddollar_identity
          </span>
        </div>

        {/* Sample profiles */}
        <div className="mb-3">
          <div className="text-[11px] font-mono text-neutral-400 mb-1.5">
            Test Profiles (Click to load):
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {sampleVoterProfiles.map((p, idx) => (
              <button
                key={idx}
                onClick={() => {
                  onAddressChange(p.address);
                  handleVerifyIdentity(p.address);
                }}
                className={`text-left p-2 rounded border text-[11px] font-mono transition-colors ${
                  voterAddress === p.address
                    ? 'border-neutral-500 bg-neutral-900 text-neutral-200'
                    : 'border-neutral-850 bg-neutral-900/40 text-neutral-400 hover:border-neutral-700 hover:text-neutral-300'
                }`}
              >
                <div className="truncate font-semibold">{p.label}</div>
                <div className="text-[10px] text-neutral-500 truncate">{p.address}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Custom Address Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={voterAddress}
            onChange={(e) => {
              onAddressChange(e.target.value);
              setVerification(null);
            }}
            placeholder="0x... Enter Celo wallet address"
            className="flex-1 px-3 py-2 text-xs font-mono rounded border border-neutral-800 bg-neutral-900 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-neutral-600"
          />
          <button
            onClick={() => handleVerifyIdentity()}
            disabled={isVerifying || !voterAddress.trim()}
            className="px-4 py-2 text-xs font-mono font-medium rounded border border-neutral-700 bg-neutral-800 text-neutral-100 hover:bg-neutral-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1.5"
          >
            {isVerifying ? (
              <>
                <RefreshCw className="w-3 h-3 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <span>Verify Human</span>
            )}
          </button>
        </div>

        {/* Verification Status Banner */}
        {verification && (
          <div
            className={`mt-3 p-3 rounded border text-xs font-mono ${
              verification.isVerifiedHuman
                ? 'border-emerald-900/60 bg-emerald-950/20 text-emerald-300'
                : 'border-rose-900/60 bg-rose-950/20 text-rose-300'
            }`}
          >
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                {verification.isVerifiedHuman ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                ) : (
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                )}
                <span className="font-semibold uppercase tracking-wider">
                  {verification.isVerifiedHuman
                    ? 'Verified Living Human (GoodDollar)'
                    : 'Access Denied: Unverified or Sybil Cluster'}
                </span>
              </div>
              <span className="text-[10px] px-1.5 py-0.5 rounded border border-neutral-800 bg-neutral-900 text-neutral-400">
                Score: {verification.humanityScore}/100
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] text-neutral-400 pt-1 border-t border-neutral-800/60">
              <div>
                Face Auth: {verification.details.faceAuthCompleted ? 'Confirmed' : 'Unconfirmed'}
              </div>
              <div>
                Sybil Risk Score: {verification.details.sybilRiskScore} / 10
              </div>
              <div>
                UBI Registry: {verification.details.ubiEntitled ? 'Active' : 'Inactive'}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Step 2: Ballot Selection */}
      <div className="p-5 rounded border border-neutral-850 bg-neutral-950">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-5 h-5 rounded-full border border-neutral-700 bg-neutral-900 flex items-center justify-center text-[10px] font-mono text-neutral-300">
            2
          </span>
          <span className="text-xs font-mono font-medium text-neutral-200 uppercase tracking-wider">
            Select Ballot Option ({election.candidates.length})
          </span>
        </div>

        <div className="space-y-2 mb-4">
          {election.candidates.map((cand) => {
            const isSelected = cand.id === selectedCandidateId;
            return (
              <label
                key={cand.id}
                className={`flex items-start justify-between p-3 rounded border cursor-pointer transition-colors ${
                  isSelected
                    ? 'border-neutral-400 bg-neutral-900'
                    : 'border-neutral-850 bg-neutral-900/30 hover:border-neutral-700'
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="candidate"
                    value={cand.id}
                    checked={isSelected}
                    onChange={() => setSelectedCandidateId(cand.id)}
                    className="mt-1 text-neutral-100 focus:ring-0 bg-neutral-900 border-neutral-700"
                  />
                  <div>
                    <div className="font-semibold text-neutral-100 text-xs">{cand.name}</div>
                    <div className="text-[11px] text-neutral-400 font-mono">{cand.role}</div>
                  </div>
                </div>

                <div className="text-right text-[11px] font-mono">
                  <span className="text-neutral-400">
                    Feasibility: {cand.budgetFeasibilityScore}/100
                  </span>
                </div>
              </label>
            );
          })}
        </div>

        {/* Error notice */}
        {errorMessage && (
          <div className="mb-4 p-3 rounded border border-rose-900/50 bg-rose-950/20 text-xs font-mono text-rose-300">
            {errorMessage}
          </div>
        )}

        {/* Cast Ballot Button */}
        <button
          onClick={handleCastBallot}
          disabled={isCasting || !verification?.isVerifiedHuman}
          className="w-full py-3 px-4 rounded border border-neutral-700 bg-neutral-100 text-neutral-950 hover:bg-neutral-200 font-mono text-xs font-semibold uppercase tracking-wider disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
        >
          {isCasting ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Broadcasting Cryptographic Ballot to Celo...</span>
            </>
          ) : (
            <>
              <span>Sign & Cast Ballot on Celo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>

      {/* Cryptographic Receipt Modal/Card */}
      {recentReceipt && (
        <div className="p-5 rounded border border-emerald-900/60 bg-emerald-950/10 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-semibold uppercase tracking-wider">
              <Check className="w-4 h-4" />
              <span>Ballot Confirmed On-Chain</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-emerald-900 bg-emerald-950 text-emerald-300">
              Block #{recentReceipt.blockNumber}
            </span>
          </div>

          <div className="p-3 rounded border border-neutral-850 bg-neutral-900/80 font-mono text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-neutral-500">Ballot ID:</span>
              <span className="text-neutral-200">{recentReceipt.ballotId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Choice:</span>
              <span className="text-neutral-200">{recentReceipt.candidateName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Voter Hash:</span>
              <span className="text-neutral-200">{recentReceipt.voterHash}</span>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <span className="text-neutral-500">Tx Hash:</span>
              <div className="flex items-center gap-1.5">
                <span className="text-neutral-300 break-all text-[11px]">
                  {recentReceipt.txHash}
                </span>
                <button
                  onClick={() => copyToClipboard(recentReceipt.txHash)}
                  className="p-1 text-neutral-400 hover:text-neutral-200"
                  title="Copy transaction hash"
                >
                  {copiedHash ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </div>
          </div>

          <p className="text-[11px] font-mono text-neutral-400 leading-relaxed">
            Your choice has been cryptographically recorded into the election state on Celo. The voter hash guarantees secret-ballot privacy while allowing you to verify inclusion in the public ledger.
          </p>
        </div>
      )}
    </div>
  );
};
