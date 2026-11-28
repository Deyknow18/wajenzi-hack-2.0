import React from 'react';
import { Search, Key, ArrowUpRight } from 'lucide-react';
import { CelinaNetworkStatus } from '../types';

interface NavbarProps {
  onOpenSearch: () => void;
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  networkStatus: CelinaNetworkStatus | null;
  apiKey: string;
  onOpenConfig: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenSearch,
  activeSection,
  onNavigateSection,
  networkStatus,
  apiKey,
  onOpenConfig,
}) => {
  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Floating Brand & Nav Pill */}
        <div className="flex items-center gap-1.5 p-1.5 rounded-full border border-neutral-800 bg-[#121316]/90 backdrop-blur-md shadow-lg shadow-black/40">
          {/* Logo */}
          <button
            onClick={() => onNavigateSection('hero')}
            className="flex items-center gap-2 pl-3 pr-3.5 py-1.5 rounded-full hover:bg-neutral-800/60 transition-colors"
          >
            <div className="w-5 h-5 rounded border border-neutral-700 bg-neutral-900 flex items-center justify-center font-mono font-bold text-[10px] text-neutral-100">
              KU
            </div>
            <span className="font-mono font-bold text-xs tracking-tight text-neutral-100">
              kura
            </span>
          </button>

          {/* Nav links */}
          <nav className="hidden md:flex items-center gap-1 font-mono text-xs">
            <button
              onClick={() => onNavigateSection('how-it-works')}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeSection === 'how-it-works'
                  ? 'bg-neutral-800 text-neutral-100 font-medium'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              How It Works
            </button>
            <button
              onClick={() => onNavigateSection('auditor')}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeSection === 'auditor'
                  ? 'bg-neutral-800 text-neutral-100 font-medium'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              AI Auditor
            </button>
            <button
              onClick={() => onNavigateSection('booth')}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeSection === 'booth'
                  ? 'bg-neutral-800 text-neutral-100 font-medium'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              Voting Booth
            </button>
            <button
              onClick={() => onNavigateSection('ledger')}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeSection === 'ledger'
                  ? 'bg-neutral-800 text-neutral-100 font-medium'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              Ledger
            </button>
          </nav>
        </div>

        {/* Right Controls: Search & Telemetry */}
        <div className="flex items-center gap-2 p-1.5 rounded-full border border-neutral-800 bg-[#121316]/90 backdrop-blur-md shadow-lg shadow-black/40 font-mono text-xs">
          {/* Quick Search Button */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800 transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-neutral-400" />
            <span className="hidden sm:inline text-[11px]">Seek...</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded border border-neutral-700 bg-neutral-950 text-[10px] text-neutral-400">
              Cmd K
            </kbd>
          </button>

          {/* Network Telemetry Dot */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neutral-900/60 border border-neutral-850 text-neutral-400 text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Celo</span>
            {networkStatus && (
              <span className="text-neutral-600">#{networkStatus.blockHeight.toString().slice(-4)}</span>
            )}
          </div>

          {/* Celina API Drawer toggle */}
          <button
            onClick={onOpenConfig}
            className={`p-1.5 rounded-full border transition-colors ${
              apiKey
                ? 'border-emerald-850 bg-emerald-950/40 text-emerald-400'
                : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-neutral-200'
            }`}
            title="Configure Celina API Bearer Key"
          >
            <Key className="w-3.5 h-3.5" />
          </button>

          {/* Primary Action Button */}
          <button
            onClick={() => onNavigateSection('booth')}
            className="px-3.5 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-950 font-medium text-xs transition-colors flex items-center gap-1"
          >
            <span>Vote Now</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </header>
  );
};
