import React, { useState, useEffect } from 'react';
import { DATA_BUS_PACKETS } from '../../data/mockData';
import { Activity, ArrowRight, Radio, RefreshCw, Send, Terminal, Zap } from 'lucide-react';

export const EverythingTalksSection: React.FC = () => {
  const [activePacketIndex, setActivePacketIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [eventLog, setEventLog] = useState<Array<{ id: string; time: string; text: string; latency: string }>>([
    { id: '1', time: '14:20:04.120', text: 'POS.TICKET_SETTLED -> Stock recipe depleted (12 momo wrappers)', latency: '4ms' },
    { id: '2', time: '14:20:06.840', text: 'VOICE_BOT.INTENT_PARSED -> Table 04 reservation committed', latency: '12ms' },
    { id: '3', time: '14:20:08.310', text: 'INVENTORY.THRESHOLD_CHECK -> Basmati Rice nominal (34.5kg)', latency: '3ms' },
    { id: '4', time: '14:20:09.900', text: 'ERP.CROSS_BORDER_LEDGER -> INR/NPR reconciliation posted', latency: '8ms' },
  ]);

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setActivePacketIndex((prev) => (prev + 1) % DATA_BUS_PACKETS.length);
    }, 3800);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const activePacket = DATA_BUS_PACKETS[activePacketIndex];

  // User simulated event trigger
  const handleTriggerSimulatedEvent = (type: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + '.' + Math.floor(Math.random() * 900 + 100);
    let logText = '';
    let latency = `${Math.floor(Math.random() * 8 + 3)}ms`;

    if (type === 'pos') {
      logText = 'POS.VIP_RUSH -> Table 02 added 4x Himalayan Truffle Momo. Auto-dispatched KDS.';
      setActivePacketIndex(0);
    } else if (type === 'voice') {
      logText = 'VOICE_AI.INBOUND_CALL -> Kathmandu guest requested late seating. Table 01 locked.';
      setActivePacketIndex(2);
    } else {
      logText = 'ERP.LEDGER_SYNC -> Consolidated 8 Delhi and 4 Kathmandu branches. 0 variance.';
      setActivePacketIndex(1);
    }

    setEventLog(prev => [
      { id: Date.now().toString(), time: timestamp, text: logText, latency },
      ...prev.slice(0, 5)
    ]);
  };

  return (
    <section id="everything-talks" className="py-24 bg-[#0A0D16] relative overflow-hidden border-t border-b border-white/[0.06]">
      {/* Background data grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300 mb-4">
            <Radio className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>03. The Neural Bus</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Everything talks.
          </h2>

          <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
            In Infinotel, no system is an island. A customer booking on Voice AI reserves a table in Restaurant OS, 
            which triggers kitchen pacing, deducts raw stock in Inventory, and posts tax ledger entries in ERP.
          </p>
        </div>

        {/* Live Network Bus Visualizer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Bus Visualization Canvas / Container (7 cols) */}
          <div className="lg:col-span-7 min-w-0 bg-slate-900/80 border border-white/10 rounded-2xl p-4 sm:p-6 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10 mb-6">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping flex-shrink-0" />
                <h3 className="text-xs sm:text-sm font-bold text-white font-mono uppercase truncate">
                  Sub-Millisecond Message Highway
                </h3>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => setIsAutoPlay(!isAutoPlay)}
                  className="px-2.5 py-1 rounded text-xs font-mono bg-slate-800 text-slate-300 hover:text-white border border-white/10 flex items-center gap-1 cursor-pointer"
                >
                  <RefreshCw className={`w-3 h-3 ${isAutoPlay ? 'animate-spin' : ''}`} />
                  <span>{isAutoPlay ? 'Pause Bus' : 'Resume'}</span>
                </button>
              </div>
            </div>

            {/* Visual Highway Animation Frame */}
            <div className="relative p-4 sm:p-6 rounded-xl bg-black/60 border border-white/5 overflow-hidden min-h-[260px] flex flex-col justify-between">
              {/* Origin & Destination Nodes */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-2 relative z-10">
                <div className="w-full sm:w-auto p-3 rounded-xl bg-slate-800 border border-cyan-500/40 text-center sm:text-left shadow-lg shadow-cyan-950/40">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">EMITTER</span>
                  <span className="text-sm font-bold text-white">{activePacket.from}</span>
                </div>

                <div className="flex flex-col items-center px-2 sm:px-4 w-full sm:w-auto">
                  <span className="text-[11px] font-mono text-slate-400 mb-1 truncate max-w-full">{activePacket.channel}</span>
                  <div className="w-full max-w-[10rem] sm:w-44 h-[2px] bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 relative">
                    <span className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white shadow-[0_0_12px_#22D3EE] animate-pulse" />
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 mt-1 tabular-nums">P99: {activePacket.latency}</span>
                </div>

                <div className="w-full sm:w-auto p-3 rounded-xl bg-slate-800 border border-violet-500/40 text-center sm:text-right shadow-lg shadow-violet-950/40">
                  <span className="text-[10px] font-mono text-violet-400 uppercase tracking-widest block">CONSUMER</span>
                  <span className="text-sm font-bold text-white">{activePacket.to}</span>
                </div>
              </div>

              {/* Live Payload Inspector */}
              <div className="mt-6 p-4 rounded-lg bg-[#07080D] border border-white/10 font-mono text-xs text-slate-300 min-w-0">
                <div className="text-slate-400 text-[10px] uppercase mb-1">Raw Payload Stream</div>
                <div className="text-cyan-300 font-semibold truncate mb-1">{activePacket.payload}</div>
                <div className="text-slate-400 text-[11px] flex items-center gap-1.5">
                  <span className="text-emerald-400 font-bold flex-shrink-0">✓ Executed:</span>
                  <span className="truncate">{activePacket.action}</span>
                </div>
              </div>

              {/* Packet selector tabs */}
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 mt-4 pt-3 border-t border-white/5">
                {DATA_BUS_PACKETS.map((pkt, idx) => (
                  <button
                    key={pkt.id}
                    onClick={() => {
                      setActivePacketIndex(idx);
                      setIsAutoPlay(false);
                    }}
                    className={`sm:flex-1 py-1.5 px-2 rounded text-[11px] font-mono truncate transition-all cursor-pointer ${
                      activePacketIndex === idx 
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-semibold' 
                        : 'bg-slate-800/40 text-slate-400 hover:text-white border border-transparent'
                    }`}
                  >
                    {pkt.from} → {pkt.to}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Simulation Injections */}
            <div className="mt-6">
              <span className="text-xs font-mono text-slate-400 uppercase block mb-3">
                Simulate Ground Event Bursts
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => handleTriggerSimulatedEvent('pos')}
                  className="p-3 text-left rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-white/5 hover:border-cyan-500/30 transition-all text-xs cursor-pointer group active:scale-95"
                >
                  <div className="font-semibold text-white group-hover:text-cyan-300 flex items-center gap-1.5">
                    <Send className="w-3.5 h-3.5 text-cyan-400" />
                    <span>POS Rush Order</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Dispatches KDS + inventory drop</p>
                </button>

                <button
                  onClick={() => handleTriggerSimulatedEvent('voice')}
                  className="p-3 text-left rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-white/5 hover:border-purple-500/30 transition-all text-xs cursor-pointer group active:scale-95"
                >
                  <div className="font-semibold text-white group-hover:text-purple-300 flex items-center gap-1.5">
                    <Radio className="w-3.5 h-3.5 text-purple-400" />
                    <span>Inbound Voice Call</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">Kathmandu phone reservation</p>
                </button>

                <button
                  onClick={() => handleTriggerSimulatedEvent('erp')}
                  className="p-3 text-left rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-white/5 hover:border-blue-500/30 transition-all text-xs cursor-pointer group active:scale-95"
                >
                  <div className="font-semibold text-white group-hover:text-blue-300 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-blue-400" />
                    <span>Cross-Border Audit</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">INR/NPR dual-tax balancer</p>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT: Live Audit Telemetry Log (5 cols) */}
          <div className="lg:col-span-5 bg-slate-900/80 border border-white/10 rounded-2xl p-6 backdrop-blur-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <h3 className="text-sm font-bold text-white font-mono uppercase">
                    Audit Stream (Zero-Lag)
                  </h3>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  REAL-TIME
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {eventLog.map(item => (
                  <div key={item.id} className="p-3 rounded-lg bg-black/50 border border-white/5 text-slate-300">
                    <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                      <span>{item.time}</span>
                      <span className="text-cyan-400 tabular-nums">{item.latency}</span>
                    </div>
                    <div className="text-slate-200 leading-snug">{item.text}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-400">
              <div className="flex items-center justify-between mb-2">
                <span>Ecosystem Latency:</span>
                <span className="font-mono text-cyan-400 font-semibold tabular-nums">&lt;14ms End-to-End</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Packet Loss Rate:</span>
                <span className="font-mono text-emerald-400 font-semibold tabular-nums">0.000%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
