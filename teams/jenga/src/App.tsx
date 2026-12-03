import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { ManifestoAuditor } from './components/ManifestoAuditor';
import { VotingBooth } from './components/VotingBooth';
import { AuditLedger } from './components/AuditLedger';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { PitchDeckPage } from './pages/PitchDeckPage';
import { celina } from './services/celina';
import { votingEngine } from './services/votingEngine';
import { Election, BallotReceipt } from './types';

export const App: React.FC = () => {
  const [elections, setElections] = useState<Election[]>([]);
  const [selectedElectionId, setSelectedElectionId] = useState<string>('chuka-guild-2026');
  const [activeHash, setActiveHash] = useState<string>('#overview');
  const [pathname, setPathname] = useState<string>(window.location.pathname);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [voterAddress, setVoterAddress] = useState<string>('0x71C5682F2665c1A45da5bB56E5a2eC6615b3e492');
  const [receipts, setReceipts] = useState<BallotReceipt[]>([]);
  const [preselectedCandidateId, setPreselectedCandidateId] = useState<string | undefined>(undefined);

  useEffect(() => {
    refreshAllData();

    const onLocationChange = () => {
      setPathname(window.location.pathname);
      const hash = window.location.hash || '#overview';
      setActiveHash(hash);
      if (window.location.pathname === '/' || window.location.pathname === '') {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);

    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  const refreshAllData = async () => {
    setElections(votingEngine.getElections());
    setReceipts(votingEngine.getReceipts());
    try {
      await celina.getNetworkStatus();
    } catch {
      // Telemetry sync
    }
  };

  const handleVoteCastSuccess = (_receipt: BallotReceipt) => {
    setElections(votingEngine.getElections());
    setReceipts(votingEngine.getReceipts());
  };

  const handleProceedToVote = (candidateId: string) => {
    setPreselectedCandidateId(candidateId);
    window.location.hash = '#vote';
  };

  // Dedicated Route: /how-it-works or #how-it-works
  if (pathname === '/how-it-works' || activeHash === '#how-it-works') {
    return <HowItWorksPage />;
  }

  // Dedicated Route: /pitch or #pitch
  if (pathname === '/pitch' || activeHash === '#pitch') {
    return <PitchDeckPage />;
  }

  const currentElection =
    elections.find((e) => e.id === selectedElectionId) || elections[0];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-neutral-100 flex flex-col font-sans selection:bg-neutral-800">
      {/* Floating Navbar */}
      <Navbar
        onOpenSearch={() => setIsSearchOpen(true)}
        activeHash={activeHash}
      />

      {/* Global Command Palette (Cmd + K) */}
      <CommandPalette
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        elections={elections}
        onSelectElection={(id) => {
          setSelectedElectionId(id);
          window.location.hash = '#auditor';
        }}
        onNavigateSection={(sec) => {
          window.location.hash = `#${sec}`;
        }}
      />

      {/* Main Stream (Borderless, fluid, zero cards and borders!) */}
      <main className="flex-1 space-y-16">
        {/* #overview */}
        <Hero
          elections={elections}
          selectedElectionId={selectedElectionId}
          onSelectElection={setSelectedElectionId}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        {/* #how */}
        <HowItWorks />

        {/* #auditor */}
        {currentElection && (
          <ManifestoAuditor
            election={currentElection}
            onProceedToVote={handleProceedToVote}
          />
        )}

        {/* #vote */}
        {currentElection && (
          <VotingBooth
            election={currentElection}
            voterAddress={voterAddress}
            onAddressChange={setVoterAddress}
            preselectedCandidateId={preselectedCandidateId}
            onVoteCastSuccess={handleVoteCastSuccess}
          />
        )}

        {/* #ledger */}
        {currentElection && (
          <AuditLedger
            election={currentElection}
            receipts={receipts}
          />
        )}
      </main>

      {/* Minimalist Bencho-Style Footer */}
      <footer className="py-24 text-xs text-neutral-500 bg-[#0a0a0a] mt-auto">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-neutral-400 text-xs">
            <a href="#overview" className="hover:text-white transition-colors">
              Overview
            </a>
            <a href="/how-it-works" className="hover:text-white transition-colors">
              Tech architecture
            </a>
            <a href="/pitch" className="hover:text-white transition-colors">
              Pitch deck
            </a>
            <a href="#auditor" className="hover:text-white transition-colors">
              Auditor
            </a>
            <a href="#vote" className="hover:text-white transition-colors">
              Vote
            </a>
            <a href="#ledger" className="hover:text-white transition-colors">
              Results
            </a>
          </div>

          <div className="text-[11px] text-neutral-600 font-mono">
            (c) 2026 Kura. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};
export default App;
