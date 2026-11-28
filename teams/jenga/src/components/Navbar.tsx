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
  apiKey,
  onOpenConfig,
}) => {
  return (
    <header className="fixed top-5 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-4xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Floating Pill Nav */}
        <div className="flex items-center gap-1 p-1.5 rounded-full border border-white/[0.08] bg-[#121212]/80 backdrop-blur-xl shadow-2xl">
          {/* Logo */}
          <button
            onClick={() => onNavigateSection('hero')}
            className="flex items-center gap-2 pl-3 pr-3.5 py-1.5 rounded-full hover:bg-white/[0.06] transition-colors"
          >
            <div className="w-5 h-5 rounded-full bg-white text-black flex items-center justify-center font-mono font-bold text-[10px]">
              K
            </div>
            <span className="font-semibold text-xs tracking-tight text-neutral-100">
              kura
            </span>
          </button>

          {/* Navigation Links */}
          <nav className="flex items-center gap-0.5 text-xs text-neutral-400">
            <button
              onClick={() => onNavigateSection('how-it-works')}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeSection === 'how-it-works'
                  ? 'bg-white/[0.1] text-white font-medium'
                  : 'hover:text-neutral-200 hover:bg-white/[0.04]'
              }`}
            >
              How It Works
            </button>
            <button
              onClick={() => onNavigateSection('auditor')}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeSection === 'auditor'
                  ? 'bg-white/[0.1] text-white font-medium'
                  : 'hover:text-neutral-200 hover:bg-white/[0.04]'
              }`}
            >
              Auditor
            </button>
            <button
              onClick={() => onNavigateSection('booth')}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeSection === 'booth'
                  ? 'bg-white/[0.1] text-white font-medium'
                  : 'hover:text-neutral-200 hover:bg-white/[0.04]'
              }`}
            >
              Booth
            </button>
            <button
              onClick={() => onNavigateSection('ledger')}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeSection === 'ledger'
                  ? 'bg-white/[0.1] text-white font-medium'
                  : 'hover:text-neutral-200 hover:bg-white/[0.04]'
              }`}
            >
              Ledger
            </button>
          </nav>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 p-1.5 rounded-full border border-white/[0.08] bg-[#121212]/80 backdrop-blur-xl shadow-2xl text-xs">
          {/* Seek / Search */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-neutral-400 hover:text-neutral-200 transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-neutral-400" />
            <span className="hidden sm:inline text-[11px]">Seek</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded border border-white/[0.1] bg-black/40 text-[9px] text-neutral-400 font-mono">
              Cmd K
            </kbd>
          </button>

          {/* Celina API Key trigger */}
          <button
            onClick={onOpenConfig}
            className={`p-1.5 rounded-full transition-colors ${
              apiKey
                ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/50'
                : 'hover:bg-white/[0.06] text-neutral-400 hover:text-neutral-200'
            }`}
            title="Configure Celina API Key"
          >
            <Key className="w-3.5 h-3.5" />
          </button>

          {/* CTA */}
          <button
            onClick={() => onNavigateSection('booth')}
            className="px-3.5 py-1.5 rounded-full bg-white hover:bg-neutral-200 text-black font-medium text-xs transition-colors flex items-center gap-1"
          >
            <span>Vote</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </header>
  );
};
