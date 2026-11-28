import React, { useState } from 'react';
import { Key, RefreshCw, UserCheck } from 'lucide-react';
import { CelinaNetworkStatus } from '../types';

interface HeaderProps {
  networkStatus: CelinaNetworkStatus | null;
  voterAddress: string;
  onAddressChange: (address: string) => void;
  apiKey: string;
  onApiKeyChange: (key: string) => void;
  onRefreshNetwork: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  networkStatus,
  voterAddress,
  apiKey,
  onApiKeyChange,
  onRefreshNetwork,
}) => {
  const [showConfig, setShowConfig] = useState(false);

  return (
    <header className="border-b border-neutral-800 bg-[#0e0f11]/90 backdrop-blur sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded border border-neutral-700 bg-neutral-900 flex items-center justify-center font-mono font-bold text-sm tracking-wider text-neutral-100">
            KU
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-semibold tracking-tight text-neutral-100 text-base">
                KURA
              </span>
              <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border border-neutral-700 bg-neutral-900 text-neutral-400">
                v0.1.0
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-mono">
              AI-Audited Sybil-Proof Voting on Celo
            </p>
          </div>
        </div>

        {/* Network & Live Status */}
        <div className="flex items-center gap-3 text-xs font-mono">
          {/* Active Voter Address Badge */}
          {voterAddress && (
            <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded border border-neutral-800 bg-neutral-900/40 text-neutral-400">
              <UserCheck className="w-3 h-3 text-neutral-500" />
              <span>{voterAddress.slice(0, 6)}...{voterAddress.slice(-4)}</span>
            </div>
          )}

          {networkStatus && (
            <div className="hidden sm:flex items-center gap-3 px-2.5 py-1 rounded border border-neutral-800 bg-neutral-900/60 text-neutral-300">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {networkStatus.chain}
              </span>
              <span className="text-neutral-600">/</span>
              <span className="text-neutral-400">
                Block #{networkStatus.blockHeight.toLocaleString()}
              </span>
              <span className="text-neutral-600">/</span>
              <span className="text-neutral-400">{networkStatus.latencyMs}ms</span>
              <button
                onClick={onRefreshNetwork}
                className="text-neutral-500 hover:text-neutral-300 transition-colors ml-1"
                title="Refresh network telemetry"
              >
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Celina API Key trigger */}
          <button
            onClick={() => setShowConfig(!showConfig)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded border transition-colors ${
              apiKey
                ? 'border-emerald-800 bg-emerald-950/40 text-emerald-300'
                : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-neutral-200'
            }`}
          >
            <Key className="w-3 h-3" />
            <span>{apiKey ? 'Celina: Live Key' : 'Celina: Simulated'}</span>
          </button>
        </div>
      </div>

      {/* Slide-out API Config Drawer */}
      {showConfig && (
        <div className="border-t border-neutral-800 bg-neutral-950 px-4 sm:px-6 py-3 text-xs font-mono">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex-1 w-full max-w-xl">
              <label className="block text-neutral-400 mb-1">
                Celina API Key (Bearer Token from console.usecelina.xyz)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="password"
                  placeholder="celina_live_..."
                  value={apiKey}
                  onChange={(e) => onApiKeyChange(e.target.value)}
                  className="w-full px-3 py-1.5 rounded border border-neutral-800 bg-neutral-900 text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-neutral-600"
                />
                {apiKey && (
                  <button
                    onClick={() => onApiKeyChange('')}
                    className="px-2 py-1.5 rounded border border-neutral-800 text-neutral-400 hover:text-neutral-200"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
            <div className="text-neutral-500 text-[11px] leading-relaxed">
              When empty, Kura uses deterministic mainnet telemetry for offline testing.
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
