import React, { useState } from 'react';
import { Election, CelinaNetworkStatus, CelinaApiLog, BallotReceipt } from '../types';
import { ManifestoAuditor } from './ManifestoAuditor';
import { VotingBooth } from './VotingBooth';
import { AuditLedger } from './AuditLedger';
import { CelinaInspector } from './CelinaInspector';
import { Bot, Vote, FileSpreadsheet, Terminal, RotateCcw } from 'lucide-react';

interface InteractiveStudioProps {
  elections: Election[];
  selectedElectionId: string;
  onSelectElection: (id: string) => void;
  networkStatus: CelinaNetworkStatus | null;
  voterAddress: string;
  onAddressChange: (addr: string) => void;
  celinaLogs: CelinaApiLog[];
  receipts: BallotReceipt[];
  onVoteCastSuccess: (receipt: BallotReceipt) => void;
  onRefreshLogs: () => void;
  onResetData: () => void;
}

export const InteractiveStudio: React.FC<InteractiveStudioProps> = ({
  elections,
  selectedElectionId,
  onSelectElection,
  networkStatus,
  voterAddress,
  onAddressChange,
  celinaLogs,
  receipts,
  onVoteCastSuccess,
  onRefreshLogs,
  onResetData,
}) => {
  const [activeTab, setActiveTab] = useState<'auditor' | 'vote' | 'ledger' | 'inspector'>('auditor');
  const [preselectedCandidateId, setPreselectedCandidateId] = useState<string | undefined>(undefined);

  const currentElection = elections.find((e) => e.id === selectedElectionId) || elections[0];

  const handleProceedToVote = (candidateId: string) => {
    setPreselectedCandidateId(candidateId);
    setActiveTab('vote');
  };

  return (
    <section id="studio" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto space-y-10">
      {/* Studio Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-2">
            Voting Studio
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 font-normal">
            Interact with live candidate platforms, verify identity, and cast ballots.
          </p>
        </div>

        {/* Election Selector Pills */}
        <div className="flex flex-wrap gap-1.5 text-xs">
          {elections.map((el) => {
            const isSelected = el.id === selectedElectionId;
            return (
              <button
                key={el.id}
                onClick={() => onSelectElection(el.id)}
                className={`px-3 py-1.5 rounded-full border transition-all ${
                  isSelected
                    ? 'border-white/[0.2] bg-white text-black font-medium'
                    : 'border-white/[0.06] bg-[#141414] text-neutral-400 hover:text-white hover:border-white/[0.12]'
                }`}
              >
                <span>{el.title.split(' ')[0]} {el.category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Floating Studio Nav Bar (Zero harsh divider lines!) */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1 p-1 rounded-full border border-white/[0.06] bg-[#121212] text-xs">
          <button
            onClick={() => setActiveTab('auditor')}
            className={`px-3.5 py-1.5 rounded-full transition-colors flex items-center gap-1.5 ${
              activeTab === 'auditor'
                ? 'bg-white text-black font-medium shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Auditor</span>
          </button>

          <button
            onClick={() => setActiveTab('vote')}
            className={`px-3.5 py-1.5 rounded-full transition-colors flex items-center gap-1.5 ${
              activeTab === 'vote'
                ? 'bg-white text-black font-medium shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Vote className="w-3.5 h-3.5" />
            <span>Voting Booth</span>
          </button>

          <button
            onClick={() => setActiveTab('ledger')}
            className={`px-3.5 py-1.5 rounded-full transition-colors flex items-center gap-1.5 ${
              activeTab === 'ledger'
                ? 'bg-white text-black font-medium shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Public Ledger</span>
          </button>

          <button
            onClick={() => setActiveTab('inspector')}
            className={`px-3.5 py-1.5 rounded-full transition-colors flex items-center gap-1.5 ${
              activeTab === 'inspector'
                ? 'bg-white text-black font-medium shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Celina Telemetry ({celinaLogs.length})</span>
          </button>
        </div>

        <button
          onClick={onResetData}
          className="text-neutral-500 hover:text-neutral-300 transition-colors flex items-center gap-1 text-[11px] px-3 py-1.5 rounded-full border border-white/[0.06] hover:bg-white/[0.04]"
          title="Reset election counts to initial figures"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </div>

      {/* Tab Viewport */}
      <div>
        {activeTab === 'auditor' && (
          <ManifestoAuditor
            election={currentElection}
            onProceedToVote={handleProceedToVote}
          />
        )}

        {activeTab === 'vote' && (
          <div id="booth">
            <VotingBooth
              election={currentElection}
              voterAddress={voterAddress}
              onAddressChange={onAddressChange}
              preselectedCandidateId={preselectedCandidateId}
              networkStatus={networkStatus}
              onVoteCastSuccess={onVoteCastSuccess}
            />
          </div>
        )}

        {activeTab === 'ledger' && (
          <div id="ledger">
            <AuditLedger
              election={currentElection}
              receipts={receipts}
            />
          </div>
        )}

        {activeTab === 'inspector' && (
          <div id="inspector">
            <CelinaInspector
              logs={celinaLogs}
              onRefreshLogs={onRefreshLogs}
            />
          </div>
        )}
      </div>
    </section>
  );
};
