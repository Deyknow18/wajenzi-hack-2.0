import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ElectionTabs } from './components/ElectionTabs';
import { ManifestoAuditor } from './components/ManifestoAuditor';
import { VotingBooth } from './components/VotingBooth';
import { AuditLedger } from './components/AuditLedger';
import { CelinaInspector } from './components/CelinaInspector';
import { celina } from './services/celina';
import { votingEngine } from './services/votingEngine';
import { Election, CelinaNetworkStatus, CelinaApiLog, BallotReceipt } from './types';
import { Bot, Vote, FileSpreadsheet, Terminal, RotateCcw } from 'lucide-react';

export const App: React.FC = () => {
  const [elections, setElections] = useState<Election[]>([]);
  const [selectedElectionId, setSelectedElectionId] = useState<string>('uon-guild-2026');
  const [activeTab, setActiveTab] = useState<'auditor' | 'vote' | 'ledger' | 'inspector'>('auditor');
  const [voterAddress, setVoterAddress] = useState<string>('0x71C5682F2665c1A45da5bB56E5a2eC6615b3e492');
  const [selectedCandidateForVote, setSelectedCandidateForVote] = useState<string | undefined>(undefined);
  const [networkStatus, setNetworkStatus] = useState<CelinaNetworkStatus | null>(null);
  const [apiKey, setApiKey] = useState<string>('');
  const [celinaLogs, setCelinaLogs] = useState<CelinaApiLog[]>([]);
  const [receipts, setReceipts] = useState<BallotReceipt[]>([]);

  // Initialize
  useEffect(() => {
    refreshAllData();
  }, []);

  const refreshAllData = async () => {
    setElections(votingEngine.getElections());
    setReceipts(votingEngine.getReceipts());
    setCelinaLogs(celina.getLogs());

    try {
      const net = await celina.getNetworkStatus();
      setNetworkStatus(net);
      setCelinaLogs(celina.getLogs());
    } catch (err) {
      console.warn('Network status initialization note:', err);
    }
  };

  const currentElection = elections.find((e) => e.id === selectedElectionId) || elections[0];

  const handleProceedToVote = (candidateId: string) => {
    setSelectedCandidateForVote(candidateId);
    setActiveTab('vote');
  };

  const handleVoteCastSuccess = (_receipt: BallotReceipt) => {
    setElections(votingEngine.getElections());
    setReceipts(votingEngine.getReceipts());
    setCelinaLogs(celina.getLogs());
  };

  const handleResetData = () => {
    if (confirm('Reset demo state to default election figures?')) {
      votingEngine.resetDemoData();
      celina.clearLogs();
      refreshAllData();
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0f11] text-neutral-100 flex flex-col font-sans selection:bg-neutral-800">
      {/* Minimal Header */}
      <Header
        networkStatus={networkStatus}
        voterAddress={voterAddress}
        onAddressChange={setVoterAddress}
        apiKey={apiKey}
        onApiKeyChange={(k) => {
          setApiKey(k);
          celina.setApiKey(k);
        }}
        onRefreshNetwork={refreshAllData}
      />

      {/* Election Selector Strip */}
      {elections.length > 0 && (
        <ElectionTabs
          elections={elections}
          selectedElectionId={selectedElectionId}
          onSelectElection={setSelectedElectionId}
        />
      )}

      {/* Main Workspace Navigation (Bencho-inspired tabs) */}
      <div className="border-b border-neutral-800 bg-[#0e0f11] sticky top-[61px] z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <nav className="flex space-x-1 py-2 font-mono text-xs">
            <button
              onClick={() => setActiveTab('auditor')}
              className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
                activeTab === 'auditor'
                  ? 'bg-neutral-800 text-neutral-100 font-medium'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900'
              }`}
            >
              <Bot className="w-3.5 h-3.5 text-neutral-400" />
              <span>AI Manifesto Auditor</span>
            </button>

            <button
              onClick={() => setActiveTab('vote')}
              className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
                activeTab === 'vote'
                  ? 'bg-neutral-800 text-neutral-100 font-medium'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900'
              }`}
            >
              <Vote className="w-3.5 h-3.5 text-neutral-400" />
              <span>Voting Booth & Humanity Gate</span>
            </button>

            <button
              onClick={() => setActiveTab('ledger')}
              className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
                activeTab === 'ledger'
                  ? 'bg-neutral-800 text-neutral-100 font-medium'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-neutral-400" />
              <span>Live Audit Ledger</span>
            </button>

            <button
              onClick={() => setActiveTab('inspector')}
              className={`px-3 py-1.5 rounded transition-colors flex items-center gap-1.5 ${
                activeTab === 'inspector'
                  ? 'bg-neutral-800 text-neutral-100 font-medium'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900'
              }`}
            >
              <Terminal className="w-3.5 h-3.5 text-neutral-400" />
              <span>Celina Tool Inspector ({celinaLogs.length})</span>
            </button>
          </nav>

          <button
            onClick={handleResetData}
            className="text-[11px] font-mono text-neutral-500 hover:text-neutral-300 transition-colors flex items-center gap-1 py-1 px-2 rounded border border-transparent hover:border-neutral-800"
            title="Reset election ballot counts and mock logs"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">Reset Demo</span>
          </button>
        </div>
      </div>

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {currentElection && (
          <>
            {activeTab === 'auditor' && (
              <ManifestoAuditor
                election={currentElection}
                onProceedToVote={handleProceedToVote}
              />
            )}

            {activeTab === 'vote' && (
              <VotingBooth
                election={currentElection}
                voterAddress={voterAddress}
                onAddressChange={setVoterAddress}
                preselectedCandidateId={selectedCandidateForVote}
                networkStatus={networkStatus}
                onVoteCastSuccess={handleVoteCastSuccess}
              />
            )}

            {activeTab === 'ledger' && (
              <AuditLedger
                election={currentElection}
                receipts={receipts}
              />
            )}

            {activeTab === 'inspector' && (
              <CelinaInspector
                logs={celinaLogs}
                onRefreshLogs={() => setCelinaLogs(celina.getLogs())}
              />
            )}
          </>
        )}
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-neutral-800 py-6 text-xs font-mono text-neutral-500 bg-[#0e0f11]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            Kura / Team Jenga / Wajenzi Hack 2.0 / Salamander Tech Hub
          </div>
          <div className="flex items-center gap-4 text-neutral-400">
            <a
              href="https://usecelina.xyz"
              target="_blank"
              rel="noreferrer"
              className="hover:text-neutral-200 transition-colors"
            >
              Celina API
            </a>
            <span>/</span>
            <a
              href="https://primecloud.cloud"
              target="_blank"
              rel="noreferrer"
              className="hover:text-neutral-200 transition-colors"
            >
              PrimeCloud
            </a>
            <span>/</span>
            <a
              href="https://celo.org"
              target="_blank"
              rel="noreferrer"
              className="hover:text-neutral-200 transition-colors"
            >
              Celo Mainnet
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default App;
