import React from 'react';
import { X, CheckCircle2, ArrowRight, Activity, Zap, Layers } from 'lucide-react';
import { SystemNode } from '../../types';

interface NodeDetailModalProps {
  node: SystemNode | null;
  onClose: () => void;
  onOpenPosDemo?: () => void;
}

export const NodeDetailModal: React.FC<NodeDetailModalProps> = ({
  node,
  onClose,
  onOpenPosDemo
}) => {
  if (!node) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="node-title"
    >
      <div className="relative w-full max-w-2xl bg-[#090C15] border border-white/10 rounded-2xl shadow-2xl p-6 sm:p-8">
        <div className="flex items-start justify-between pb-4 border-b border-white/10 mb-6">
          <div className="flex items-center gap-3">
            <div 
              className="w-4 h-4 rounded-full shadow-lg"
              style={{ backgroundColor: node.color, boxShadow: `0 0 16px ${node.color}` }}
            />
            <div>
              <span className="text-[10px] font-mono uppercase text-slate-400 block">{node.category}</span>
              <h2 id="node-title" className="text-xl font-bold text-white">{node.name}</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-cyan-300 font-medium mb-3">{node.tagline}</p>
        <p className="text-sm text-slate-300 leading-relaxed mb-6">{node.description}</p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-black/40 border border-white/5 mb-6">
          {node.metrics.map(m => (
            <div key={m.label}>
              <span className="text-[10px] font-mono uppercase text-slate-400 block">{m.label}</span>
              <span className="text-base font-bold text-white font-mono mt-0.5 block tabular-nums">{m.value}</span>
            </div>
          ))}
        </div>

        {/* Capabilities List */}
        <div className="mb-6 space-y-2">
          <span className="text-xs font-mono uppercase text-slate-400 block">
            Engineered Capabilities:
          </span>
          <div className="space-y-1.5">
            {node.capabilities.map(cap => (
              <div key={cap} className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <span className="text-[11px] font-mono text-slate-400">
            CONNECTED PEERS: {node.connectedTo.join(', ')}
          </span>

          {node.id === 'restaurant-os' && onOpenPosDemo ? (
            <button
              onClick={() => {
                onClose();
                onOpenPosDemo();
              }}
              className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-cyan-500 hover:bg-cyan-400 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>Launch Live POS Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 transition-colors cursor-pointer"
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
