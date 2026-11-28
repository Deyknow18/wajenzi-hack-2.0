import React from 'react';
import { Search, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenSearch: () => void;
  activeHash: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch, activeHash }) => {
  return (
    <header className="fixed top-5 left-0 right-0 z-40 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-3xl mx-auto flex items-center justify-between pointer-events-auto">
        {/* Floating Pill Nav */}
        <div className="flex items-center gap-1 p-1 rounded-full bg-[#141414]/90 backdrop-blur-xl shadow-2xl">
          {/* Logo */}
          <a
            href="#overview"
            className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full hover:bg-white/[0.06] transition-colors"
          >
            <img
              src="/logo.png"
              alt="Kura"
              className="w-5 h-5 rounded-full object-cover"
            />
            <span className="font-semibold text-xs tracking-tight text-white">
              kura
            </span>
          </a>

          {/* Navigation Links */}
          <nav className="flex items-center gap-0.5 text-xs text-neutral-400">
            <a
              href="#how"
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeHash === '#how'
                  ? 'bg-white/[0.12] text-white font-medium'
                  : 'hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              How it works
            </a>
            <a
              href="#auditor"
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeHash === '#auditor'
                  ? 'bg-white/[0.12] text-white font-medium'
                  : 'hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              Auditor
            </a>
            <a
              href="#vote"
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeHash === '#vote'
                  ? 'bg-white/[0.12] text-white font-medium'
                  : 'hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              Vote
            </a>
            <a
              href="#ledger"
              className={`px-3 py-1.5 rounded-full transition-colors ${
                activeHash === '#ledger'
                  ? 'bg-white/[0.12] text-white font-medium'
                  : 'hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              Results
            </a>
            <a
              href="/pitch"
              className="px-3 py-1.5 rounded-full hover:text-white hover:bg-white/[0.04] transition-colors"
            >
              Pitch
            </a>
          </nav>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 p-1 rounded-full bg-[#141414]/90 backdrop-blur-xl shadow-2xl text-xs">
          {/* Seek / Search */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-neutral-400 hover:text-white transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-neutral-400" />
            <span className="hidden sm:inline text-[11px]">Seek</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-black/40 text-[9px] text-neutral-400 font-mono">
              Cmd K
            </kbd>
          </button>

          {/* CTA */}
          <a
            href="#vote"
            className="px-3.5 py-1.5 rounded-full bg-white hover:bg-neutral-200 text-black font-medium text-xs transition-colors flex items-center gap-1"
          >
            <span>Vote</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>
    </header>
  );
};
