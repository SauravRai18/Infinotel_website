import React from 'react';
import { X, Terminal, Cpu, Radio, Shield, Zap } from 'lucide-react';
import { SYSTEM_NODES } from '../../data/mockData';

interface EcosystemDiagnosticModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReplayStartup?: () => void;
}

export const EcosystemDiagnosticModal: React.FC<EcosystemDiagnosticModalProps> = ({
  isOpen,
  onClose,
  onReplayStartup
}) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl bg-[#07090E] border border-cyan-500/40 rounded-2xl shadow-2xl p-6 font-mono text-xs text-slate-300">
        <div className="flex items-center justify-between pb-4 border-b border-cyan-500/20 mb-4">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
            <Terminal className="w-4 h-4" />
            <span>INFINOTEL // KERNEL DIAGNOSTIC HUD</span>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-slate-400 mb-4">
          Easter Egg Unlocked. Welcome to Infinotel’s internal distributed telemetry inspector.
        </p>

        {/* Node Matrix Table */}
        <div className="space-y-2 mb-6">
          <div className="grid grid-cols-4 text-[10px] text-cyan-400 uppercase pb-1 border-b border-white/5">
            <span>Node Subsystem</span>
            <span>Mesh Status</span>
            <span>Connections</span>
            <span className="text-right">Clock Drift</span>
          </div>

          {SYSTEM_NODES.map(node => (
            <div key={node.id} className="grid grid-cols-4 py-1.5 border-b border-white/5 items-center">
              <span className="text-white font-medium truncate">{node.name}</span>
              <span className="text-emerald-400 text-[10px] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>NOMINAL</span>
              </span>
              <span className="text-slate-400 text-[10px]">{node.connectedTo.length} peers</span>
              <span className="text-right text-cyan-300 tabular-nums">&lt;0.04ms</span>
            </div>
          ))}
        </div>

        <div className="p-3 rounded-lg bg-black/60 border border-cyan-500/20 text-[11px] text-slate-400 space-y-1">
          <div>TOPOLOGY: Dual Regional Gateway (New Delhi · Kathmandu)</div>
          <div>PROTOCOL: gRPC bidirectional streaming over QUIC / HTTP3</div>
          <div>STATUS: Ready for deployment across hospitality, logistics, and retail chains.</div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          {onReplayStartup ? (
            <button
              onClick={() => {
                onClose();
                onReplayStartup();
              }}
              className="px-3 py-1.5 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-xs flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>Replay Startup Sequence</span>
            </button>
          ) : <div />}

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-cyan-500 text-[#07080D] font-bold text-xs hover:bg-cyan-400 transition-colors"
          >
            Close Diagnostics
          </button>
        </div>
      </div>
    </div>
  );
};
