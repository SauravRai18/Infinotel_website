import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, RefreshCw, Zap, ArrowRight, Layers, Database, Split } from 'lucide-react';

export const TheProblemSection: React.FC<{ onJumpPos: () => void }> = ({ onJumpPos }) => {
  const [activeMode, setActiveMode] = useState<'fragmented' | 'unified'>('unified');

  return (
    <section className="py-24 bg-[#0A0D15] relative overflow-hidden border-t border-b border-white/[0.06]">
      {/* Background ambient gradient */}
      <div 
        className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
          activeMode === 'unified' 
            ? 'opacity-100 bg-[radial-gradient(ellipse_at_top,_rgba(6,182,212,0.1)_0%,_transparent_70%)]' 
            : 'opacity-100 bg-[radial-gradient(ellipse_at_top,_rgba(239,68,68,0.08)_0%,_transparent_70%)]'
        }`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300 mb-4">
            <Split className="w-3.5 h-3.5 text-cyan-400" />
            <span>01. The Architecture of Operation</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {activeMode === 'fragmented' ? (
              <span>The cost of disconnected software.</span>
            ) : (
              <span>One business. One ecosystem.</span>
            )}
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            {activeMode === 'fragmented' 
              ? 'When POS, inventory, voice calls, and accounts operate as isolated silos, data decays at the seams. Reconciliation takes days, orders fall through, and stockouts are discovered too late.'
              : 'Infinotel eliminates manual imports, CSV reconciliation, and disconnected third-party widgets. Every table transaction instantly informs the inventory ledger, payroll, and demand forecast.'
            }
          </p>

          {/* Interactive State Toggle */}
          <div className="mt-8 inline-flex flex-wrap justify-center gap-1 p-1.5 rounded-xl bg-slate-900/90 border border-white/10 shadow-xl max-w-full">
            <button
              onClick={() => setActiveMode('fragmented')}
              className={`px-3.5 sm:px-5 py-2 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                activeMode === 'fragmented'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
              <span>Legacy Silos (Disconnected)</span>
            </button>

            <button
              onClick={() => setActiveMode('unified')}
              className={`px-3.5 sm:px-5 py-2 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                activeMode === 'unified'
                  ? 'bg-cyan-500 text-[#07080D] font-bold shadow-lg shadow-cyan-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Infinotel Unified Mesh</span>
            </button>
          </div>
        </div>

        {/* Visual Architecture Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {/* Node 1: Front of House POS */}
          <div className={`p-6 rounded-2xl border transition-all duration-500 ${
            activeMode === 'unified' 
              ? 'bg-slate-900/70 border-cyan-500/30 shadow-lg shadow-cyan-950/20' 
              : 'bg-slate-900/40 border-rose-900/40 opacity-75'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase text-slate-400">Layer 01</span>
              {activeMode === 'unified' ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  REAL-TIME BUS
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  ISOLATED
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-white mb-1">Restaurant POS</h3>
            <p className="text-xs text-slate-400 mb-4">Orders taken at table, counter, or QR terminal.</p>
            
            <div className="text-xs font-mono p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <div className="text-slate-400">Order: 2x Truffle Momo</div>
              <div className="text-slate-400">Ticket: ₹840 · Settle: UPI</div>
              {activeMode === 'unified' ? (
                <div className="text-cyan-400 font-semibold flex items-center gap-1.5 mt-2 pt-2 border-t border-white/5">
                  <Zap className="w-3 h-3 text-cyan-400" />
                  <span>Emits event: order.settled</span>
                </div>
              ) : (
                <div className="text-rose-400 flex items-center gap-1.5 mt-2 pt-2 border-t border-white/5">
                  <AlertTriangle className="w-3 h-3 text-rose-400" />
                  <span>No link to stock ledger</span>
                </div>
              )}
            </div>
          </div>

          {/* Node 2: Stock & Inventory */}
          <div className={`p-6 rounded-2xl border transition-all duration-500 ${
            activeMode === 'unified' 
              ? 'bg-slate-900/70 border-cyan-500/30 shadow-lg shadow-cyan-950/20' 
              : 'bg-slate-900/40 border-rose-900/40 opacity-75'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase text-slate-400">Layer 02</span>
              {activeMode === 'unified' ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  AUTO-DEPLETED
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  MANUAL EXCEL
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-white mb-1">Inventory Intelligence</h3>
            <p className="text-xs text-slate-400 mb-4">Central storeroom, prep kitchen, and vendor orders.</p>
            
            <div className="text-xs font-mono p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <div className="text-slate-400">Momo Wrappers: 142 pcs</div>
              <div className="text-slate-400">Truffle Sauce: 920g</div>
              {activeMode === 'unified' ? (
                <div className="text-emerald-400 font-semibold flex items-center gap-1.5 mt-2 pt-2 border-t border-white/5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>Sub-second recipe reduction</span>
                </div>
              ) : (
                <div className="text-rose-400 flex items-center gap-1.5 mt-2 pt-2 border-t border-white/5">
                  <RefreshCw className="w-3 h-3 text-rose-400" />
                  <span>Manual count at 2:00 AM</span>
                </div>
              )}
            </div>
          </div>

          {/* Node 3: Voice Inbound Bot */}
          <div className={`p-6 rounded-2xl border transition-all duration-500 ${
            activeMode === 'unified' 
              ? 'bg-slate-900/70 border-cyan-500/30 shadow-lg shadow-cyan-950/20' 
              : 'bg-slate-900/40 border-rose-900/40 opacity-75'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase text-slate-400">Layer 03</span>
              {activeMode === 'unified' ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  CONNECTED
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  OFFLINE NOTEBOOK
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-white mb-1">Voice AI Reception</h3>
            <p className="text-xs text-slate-400 mb-4">Inbound phone calls for table booking & status.</p>
            
            <div className="text-xs font-mono p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <div className="text-slate-400">Call: Table for 4 at 7:30 PM</div>
              <div className="text-slate-400">Dialect: English / Nepali</div>
              {activeMode === 'unified' ? (
                <div className="text-cyan-400 font-semibold flex items-center gap-1.5 mt-2 pt-2 border-t border-white/5">
                  <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                  <span>Direct floor plan lock</span>
                </div>
              ) : (
                <div className="text-rose-400 flex items-center gap-1.5 mt-2 pt-2 border-t border-white/5">
                  <AlertTriangle className="w-3 h-3 text-rose-400" />
                  <span>Overbooked tables & busy tones</span>
                </div>
              )}
            </div>
          </div>

          {/* Node 4: General Ledger & ERP */}
          <div className={`p-6 rounded-2xl border transition-all duration-500 ${
            activeMode === 'unified' 
              ? 'bg-slate-900/70 border-cyan-500/30 shadow-lg shadow-cyan-950/20' 
              : 'bg-slate-900/40 border-rose-900/40 opacity-75'
          }`}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase text-slate-400">Layer 04</span>
              {activeMode === 'unified' ? (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  AUTOMATED GL
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  MONTHLY AUDIT
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-white mb-1">Enterprise Ledger</h3>
            <p className="text-xs text-slate-400 mb-4">GST/VAT compliance, payroll & multi-currency.</p>
            
            <div className="text-xs font-mono p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
              <div className="text-slate-400">INR / NPR Tax Splitting</div>
              <div className="text-slate-400">Bank Reconcile: Razorpay / Khalti</div>
              {activeMode === 'unified' ? (
                <div className="text-emerald-400 font-semibold flex items-center gap-1.5 mt-2 pt-2 border-t border-white/5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                  <span>Instant balance sheet posting</span>
                </div>
              ) : (
                <div className="text-rose-400 flex items-center gap-1.5 mt-2 pt-2 border-t border-white/5">
                  <AlertTriangle className="w-3 h-3 text-rose-400" />
                  <span>3-week delay for monthly P&L</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Dynamic Transition Banner */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-white/10 backdrop-blur-md max-w-full">
            <div className="text-center sm:text-left">
              <p className="text-xs text-slate-400 font-mono">EXPERIENCE IT IN ACTION</p>
              <p className="text-sm font-semibold text-white">
                See how a single table billing in our live POS deducts raw inventory in real time.
              </p>
            </div>
            <button
              onClick={onJumpPos}
              className="w-full sm:w-auto justify-center px-4 py-2.5 text-xs font-semibold text-white bg-cyan-500 hover:bg-cyan-400 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer active:scale-95 flex-shrink-0"
            >
              <span>Test Live POS Demo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
