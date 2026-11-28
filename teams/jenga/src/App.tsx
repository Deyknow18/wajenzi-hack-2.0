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

  const currentElection = elections.find((e) => e.id === selectedElectionId) || elections[0];

  return (
    <div className="min-h-screen bg-[#0e0f11] text-neutral-100 flex flex-col font-sans selection:bg-neutral-800">
      {/* Floating Modern Navbar (Bencho-style) */}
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
        <div className="fixed top-20 left-4 right-4 z-40 max-w-2xl mx-auto p-4 rounded-2xl border border-neutral-800 bg-[#121316]/95 backdrop-blur-md shadow-2xl font-mono text-xs animate-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-800 mb-3">
            <div className="flex items-center gap-2">
              <Key className="w-3.5 h-3.5 text-neutral-400" />
              <span className="font-semibold text-neutral-200">Celina MCP API Configuration</span>
            </div>
            <button
              onClick={() => setShowConfigDrawer(false)}
              className="text-neutral-500 hover:text-neutral-300"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-neutral-400 text-[11px] mb-2 leading-relaxed">
            Enter your Bearer token from <span className="text-neutral-200">console.usecelina.xyz</span> to make live requests to <span className="text-neutral-200">https://api.usecelina.xyz</span>. When left blank, Kura runs deterministic mainnet telemetry for offline testing.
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
              className="flex-1 px-3 py-2 rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-neutral-600"
            />
            {apiKey && (
              <button
                onClick={() => {
                  setApiKey('');
                  celina.setApiKey('');
                }}
                className="px-3 py-2 rounded-lg border border-neutral-800 text-neutral-400 hover:text-neutral-200"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}

      {/* Hero Section */}
      {currentElection && (
        <Hero
          election={currentElection}
          onExploreClick={() => handleNavigateSection('studio')}
          onHowItWorksClick={() => handleNavigateSection('how-it-works')}
        />
      )}

      {/* Step-by-Step Architecture Section */}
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

      {/* Minimalist Bencho-style Footer */}
      <footer className="border-t border-neutral-850 py-12 text-xs font-mono text-neutral-500 bg-[#0c0d0f] mt-auto">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <div className="text-neutral-200 font-semibold">
              Kura / Team Jenga
            </div>
            <p className="text-neutral-500 text-[11px]">
              Built for Wajenzi Hack 2.0 (Salamander Tech Hub). Open-source under MIT License.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-neutral-400 text-xs">
            <a
              href="https://usecelina.xyz"
              target="_blank"
              rel="noreferrer"
              className="hover:text-neutral-200 transition-colors"
            >
              Celina API (CNV Labs)
            </a>
            <span>/</span>
            <a
              href="https://primecloud.cloud"
              target="_blank"
              rel="noreferrer"
              className="hover:text-neutral-200 transition-colors"
            >
              PrimeCloud Hosting
            </a>
            <span>/</span>
            <a
              href="https://celo.org"
              target="_blank"
              rel="noreferrer"
              className="hover:text-neutral-200 transition-colors"
            >
              Celo Network
            </a>
            <span>/</span>
            <a
              href="https://github.com/bethwel3001/wajenzi-hack-2.0"
              target="_blank"
              rel="noreferrer"
              className="hover:text-neutral-200 transition-colors"
            >
              GitHub Source
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default App;
