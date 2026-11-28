import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { InteractiveStudio } from './components/InteractiveStudio';
import { celina } from './services/celina';
import { votingEngine } from './services/votingEngine';
import { Election, CelinaNetworkStatus, CelinaApiLog, BallotReceipt } from './types';
import { X, Key } from 'lucide-react';

export const App: React.FC = () => {
  const [elections, setElections] = useState<Election[]>([]);
  const [selectedElectionId, setSelectedElectionId] = useState<string>('uon-guild-2026');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showConfigDrawer, setShowConfigDrawer] = useState(false);
  const [apiKey, setApiKey] = useState<string>('');
  const [voterAddress, setVoterAddress] = useState<string>('0x71C5682F2665c1A45da5bB56E5a2eC6615b3e492');
  const [networkStatus, setNetworkStatus] = useState<CelinaNetworkStatus | null>(null);
  const [celinaLogs, setCelinaLogs] = useState<CelinaApiLog[]>([]);
  const [receipts, setReceipts] = useState<BallotReceipt[]>([]);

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
      console.warn('Network telemetry notice:', err);
    }
  };

  const handleNavigateSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleVoteCastSuccess = (_receipt: BallotReceipt) => {
    setElections(votingEngine.getElections());
    setReceipts(votingEngine.getReceipts());
    setCelinaLogs(celina.getLogs());
  };

  const handleResetData = () => {
    if (confirm('Reset demo state to initial election figures?')) {
      votingEngine.resetDemoData();
      celina.clearLogs();
      refreshAllData();
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-100 flex flex-col font-sans selection:bg-neutral-800">
      {/* Floating Modern Pill Navbar */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
        networkStatus={networkStatus}
        apiKey={apiKey}
        onOpenConfig={() => setShowConfigDrawer(!showConfigDrawer)}
      />

      {/* Global Command Palette (Cmd + K) */}
      <CommandPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        elections={elections}
        onSelectElection={(id) => {
          setSelectedElectionId(id);
          handleNavigateSection('studio');
        }}
        onNavigateSection={handleNavigateSection}
      />

      {/* Celina API Key Config Banner / Slide-down Drawer */}
      {showConfigDrawer && (
        <div className="fixed top-24 left-4 right-4 z-40 max-w-xl mx-auto p-5 rounded-2xl border border-white/[0.08] bg-[#141414]/95 backdrop-blur-xl shadow-2xl font-mono text-xs animate-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-white/[0.06] mb-3">
            <div className="flex items-center gap-2">
              <Key className="w-3.5 h-3.5 text-neutral-400" />
              <span className="font-semibold text-white">Celina MCP API Configuration</span>
            </div>
            <button
              onClick={() => setShowConfigDrawer(false)}
              className="text-neutral-500 hover:text-neutral-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-neutral-400 text-[11px] mb-3 leading-relaxed">
            Enter your Bearer token from <span className="text-white">console.usecelina.xyz</span> to make live requests to <span className="text-white">https://api.usecelina.xyz</span>. When left blank, Kura runs deterministic mainnet telemetry for offline testing.
          </p>
          <div className="flex gap-2">
            <input
              type="password"
              value={apiKey}
              onChange={(e) => {
                setApiKey(e.target.value);
                celina.setApiKey(e.target.value);
              }}
              placeholder="celina_live_..."
              className="flex-1 px-3 py-2 rounded-xl border border-white/[0.08] bg-black/60 text-white placeholder-neutral-600 focus:outline-none focus:border-white/[0.2]"
            />
            {apiKey && (
              <button
                onClick={() => {
                  setApiKey('');
                  celina.setApiKey('');
                }}
                className="px-3 py-2 rounded-xl border border-white/[0.08] text-neutral-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}

      {/* Hero Section */}
      <Hero
        elections={elections}
        selectedElectionId={selectedElectionId}
        onSelectElection={(id) => {
          setSelectedElectionId(id);
          handleNavigateSection('studio');
        }}
        onExploreClick={() => handleNavigateSection('studio')}
        onHowItWorksClick={() => handleNavigateSection('how-it-works')}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Step-by-Step Architecture Section (Zero harsh dividing lines!) */}
      <HowItWorks />

      {/* The Bench / Interactive Studio */}
      {elections.length > 0 && (
        <InteractiveStudio
          elections={elections}
          selectedElectionId={selectedElectionId}
          onSelectElection={setSelectedElectionId}
          networkStatus={networkStatus}
          voterAddress={voterAddress}
          onAddressChange={setVoterAddress}
          celinaLogs={celinaLogs}
          receipts={receipts}
          onVoteCastSuccess={handleVoteCastSuccess}
          onRefreshLogs={() => setCelinaLogs(celina.getLogs())}
          onResetData={handleResetData}
        />
      )}

      {/* Minimalist Bencho-style Footer (Zero border-t dividing line!) */}
      <footer className="py-20 text-xs text-neutral-500 bg-[#0a0a0a] mt-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-6 text-neutral-400 text-xs font-normal">
            <button
              onClick={() => handleNavigateSection('how-it-works')}
              className="hover:text-white transition-colors"
            >
              How It Works
            </button>
            <button
              onClick={() => handleNavigateSection('auditor')}
              className="hover:text-white transition-colors"
            >
              AI Auditor
            </button>
            <button
              onClick={() => handleNavigateSection('booth')}
              className="hover:text-white transition-colors"
            >
              Voting Booth
            </button>
            <button
              onClick={() => handleNavigateSection('ledger')}
              className="hover:text-white transition-colors"
            >
              Public Ledger
            </button>
            <a
              href="https://usecelina.xyz"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Celina API
            </a>
            <a
              href="https://primecloud.cloud"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              PrimeCloud
            </a>
            <a
              href="https://github.com/bethwel3001/wajenzi-hack-2.0"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              GitHub
            </a>
          </div>

          <div className="text-[11px] text-neutral-600 font-mono text-center">
            kura / team jenga / wajenzi hack 2.0 / salamander tech hub / mit license
          </div>
        </div>
      </footer>
    </div>
  );
};
export default App;
