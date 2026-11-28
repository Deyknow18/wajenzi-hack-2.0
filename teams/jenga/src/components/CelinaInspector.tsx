import React, { useState } from 'react';
import { CelinaApiLog } from '../types';
import { celina } from '../services/celina';
import { Play, Trash2 } from 'lucide-react';

interface CelinaInspectorProps {
  logs: CelinaApiLog[];
  onRefreshLogs: () => void;
}

export const CelinaInspector: React.FC<CelinaInspectorProps> = ({
  logs,
  onRefreshLogs,
}) => {
  const [selectedLog, setSelectedLog] = useState<CelinaApiLog | null>(logs[0] || null);
  const [isExecuting, setIsExecuting] = useState(false);

  const handleTestTool = async (toolName: string) => {
    setIsExecuting(true);
    try {
      if (toolName === 'verify_identity') {
        await celina.verifyGoodDollarIdentity('0x71C5682F2665c1A45da5bB56E5a2eC6615b3e492');
      } else if (toolName === 'network_status') {
        await celina.getNetworkStatus();
      } else if (toolName === 'token_balances') {
        await celina.getTokenBalances('0x71C5682F2665c1A45da5bB56E5a2eC6615b3e492');
      }
      onRefreshLogs();
    } finally {
      setIsExecuting(false);
    }
  };

  const handleClear = () => {
    celina.clearLogs();
    setSelectedLog(null);
    onRefreshLogs();
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h3 className="text-lg font-medium text-white">Celina MCP & Tool Inspector</h3>
        <p className="text-xs text-neutral-400 font-mono mt-0.5">
          Live tool execution logs and telemetry for https://api.usecelina.xyz.
        </p>
      </div>

      {/* Tool Runner Toolbar */}
      <div className="p-4 rounded-2xl border border-white/[0.06] bg-[#121212] flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-neutral-500 uppercase tracking-wider text-[11px]">
            Test Tool:
          </span>
          <button
            onClick={() => handleTestTool('verify_identity')}
            disabled={isExecuting}
            className="px-3 py-1.5 rounded-full border border-white/[0.08] bg-[#1a1a1a] text-neutral-200 hover:text-white hover:border-white/[0.14] transition-colors flex items-center gap-1.5"
          >
            <Play className="w-3 h-3 text-neutral-400" />
            <span>POST /verify_gooddollar_identity</span>
          </button>
          <button
            onClick={() => handleTestTool('network_status')}
            disabled={isExecuting}
            className="px-3 py-1.5 rounded-full border border-white/[0.08] bg-[#1a1a1a] text-neutral-200 hover:text-white hover:border-white/[0.14] transition-colors flex items-center gap-1.5"
          >
            <Play className="w-3 h-3 text-neutral-400" />
            <span>POST /get_network_status</span>
          </button>
          <button
            onClick={() => handleTestTool('token_balances')}
            disabled={isExecuting}
            className="px-3 py-1.5 rounded-full border border-white/[0.08] bg-[#1a1a1a] text-neutral-200 hover:text-white hover:border-white/[0.14] transition-colors flex items-center gap-1.5"
          >
            <Play className="w-3 h-3 text-neutral-400" />
            <span>POST /get_token_balances</span>
          </button>
        </div>

        <button
          onClick={handleClear}
          className="text-neutral-500 hover:text-neutral-300 transition-colors flex items-center gap-1 text-[11px] px-3 py-1 rounded-full border border-white/[0.06]"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Logs</span>
        </button>
      </div>

      {/* Split Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 font-mono text-xs">
        {/* Left: Log list */}
        <div className="lg:col-span-5 rounded-2xl border border-white/[0.06] bg-[#121212] p-4 max-h-[500px] overflow-y-auto space-y-2">
          <div className="text-[11px] text-neutral-500 uppercase tracking-wider mb-2">
            Tool Invocations ({logs.length})
          </div>

          {logs.length === 0 ? (
            <div className="text-neutral-600 text-center py-10">
              No recorded API calls yet. Click a test tool above or interact with the voting booth.
            </div>
          ) : (
            logs.map((log) => {
              const isSelected = selectedLog?.id === log.id;
              return (
                <button
                  key={log.id}
                  onClick={() => setSelectedLog(log)}
                  className={`w-full text-left p-3 rounded-xl border transition-colors ${
                    isSelected
                      ? 'border-white/[0.2] bg-[#1c1c1c] text-white'
                      : 'border-white/[0.04] bg-[#0c0c0c] text-neutral-400 hover:border-white/[0.08] hover:text-neutral-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="font-semibold text-[11px] text-white">
                      {log.endpoint}
                    </span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        log.status === 200
                          ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-900/60'
                          : 'bg-rose-950/80 text-rose-400 border border-rose-900/60'
                      }`}
                    >
                      {log.status} OK
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-neutral-500">
                    <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                    <span>{log.latencyMs}ms</span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right: Request & Response JSON Inspector */}
        <div className="lg:col-span-7 rounded-2xl border border-white/[0.06] bg-[#121212] p-5 space-y-4">
          {selectedLog ? (
            <>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white">
                      {selectedLog.method} {selectedLog.endpoint}
                    </span>
                  </div>
                  <span className="text-[10px] text-neutral-500 font-mono">
                    Latency: {selectedLog.latencyMs}ms
                  </span>
                </div>
              </div>

              {/* Request Payload */}
              <div>
                <div className="text-[11px] text-neutral-500 uppercase tracking-wider mb-1 font-mono">
                  Request Payload
                </div>
                <pre className="p-3.5 rounded-xl border border-white/[0.04] bg-[#0c0c0c] text-neutral-300 overflow-x-auto text-[11px] leading-relaxed font-mono">
                  {JSON.stringify(selectedLog.requestPayload, null, 2)}
                </pre>
              </div>

              {/* Response Payload */}
              <div>
                <div className="text-[11px] text-neutral-500 uppercase tracking-wider mb-1 font-mono">
                  Response Payload
                </div>
                <pre className="p-3.5 rounded-xl border border-white/[0.04] bg-[#0c0c0c] text-emerald-300 overflow-x-auto text-[11px] leading-relaxed font-mono">
                  {JSON.stringify(selectedLog.responsePayload, null, 2)}
                </pre>
              </div>
            </>
          ) : (
            <div className="text-neutral-600 text-center py-20 font-mono">
              Select an API log entry on the left to inspect request and response telemetry.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
