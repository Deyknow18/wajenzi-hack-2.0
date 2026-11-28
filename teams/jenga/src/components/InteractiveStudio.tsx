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
    <section id="studio" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-8">
      {/* Studio Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-neutral-850">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-800 bg-neutral-900/60 font-mono text-[11px] text-neutral-400 mb-2">
            <span>The Bench</span>
            <span className="text-neutral-600">/</span>
            <span>Live Interactive Voting Suite</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-100">
            Interactive Voting Studio
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 font-mono mt-1">
            Audit manifestos, verify human identity via Celina, and cast verifiable ballots on Celo.
          </p>
        </div>

        {/* Election Selector Pills */}
        <div className="flex flex-wrap gap-2 font-mono text-xs">
          {elections.map((el) => {
            const isSelected = el.id === selectedElectionId;
            return (
              <button
                key={el.id}
                onClick={() => onSelectElection(el.id)}
                className={`px-3 py-1.5 rounded-full border transition-all ${
                  isSelected
                    ? 'border-neutral-400 bg-neutral-100 text-neutral-950 font-semibold'
                    : 'border-neutral-800 bg-neutral-900/80 text-neutral-400 hover:border-neutral-700 hover:text-neutral-200'
                }`}
              >
                <span>{el.title.split(' ')[0]} {el.category}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Tabs */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-3 font-mono text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setActiveTab('auditor')}
            className={`px-3.5 py-1.5 rounded-full transition-colors flex items-center gap-1.5 ${
              activeTab === 'auditor'
                ? 'bg-neutral-800 text-neutral-100 font-semibold border border-neutral-700'
                : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Auditor</span>
          </button>

          <button
            onClick={() => setActiveTab('vote')}
            className={`px-3.5 py-1.5 rounded-full transition-colors flex items-center gap-1.5 ${
              activeTab === 'vote'
                ? 'bg-neutral-800 text-neutral-100 font-semibold border border-neutral-700'
                : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900'
            }`}
          >
            <Vote className="w-3.5 h-3.5" />
            <span>Voting Booth</span>
          </button>

          <button
            onClick={() => setActiveTab('ledger')}
            className={`px-3.5 py-1.5 rounded-full transition-colors flex items-center gap-1.5 ${
              activeTab === 'ledger'
                ? 'bg-neutral-800 text-neutral-100 font-semibold border border-neutral-700'
                : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Public Ledger</span>
          </button>

          <button
            onClick={() => setActiveTab('inspector')}
            className={`px-3.5 py-1.5 rounded-full transition-colors flex items-center gap-1.5 ${
              activeTab === 'inspector'
                ? 'bg-neutral-800 text-neutral-100 font-semibold border border-neutral-700'
                : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Celina API Telemetry ({celinaLogs.length})</span>
          </button>
        </div>

        <button
          onClick={onResetData}
          className="text-neutral-500 hover:text-neutral-300 transition-colors flex items-center gap-1 text-[11px] px-2 py-1 rounded border border-transparent hover:border-neutral-800"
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
