import React, { useState } from 'react';
import { Eye, Lock, Sparkles, Compass, ShieldCheck, Zap, ArrowRight } from 'lucide-react';

export const PhilosophyAndFutureSection: React.FC<{ onContactClick: () => void }> = ({ onContactClick }) => {
  const [unlockedModule, setUnlockedModule] = useState<string | null>(null);

  const futureModules = [
    {
      id: 'agentic-kitchen',
      code: 'MODULE // 09',
      title: 'Autonomous Replenishment Agents',
      teaser: 'Self-negotiating purchase bots that place orders directly with wholesale grain and dairy vendors based on live consumption rates.',
      status: 'INTERNAL PILOT',
      preview: 'Negotiates wholesale pricing on commodity swaps in Delhi NCR.'
    },
    {
      id: 'vision-auditor',
      code: 'MODULE // 10',
      title: 'Computer Vision Table Turn Auditor',
      teaser: 'Edge camera sensor models detecting cleared tables and unserved courses with zero facial surveillance or privacy infringement.',
      status: 'BENCHMARKING',
      preview: 'Reduces table turnover dead-time from 7 minutes to 90 seconds.'
    },
    {
      id: 'cross-border-mesh',
      code: 'MODULE // 11',
      title: 'Sub-Zero Ledger Consensus',
      teaser: 'Decentralized local mesh sync enabling full restaurant franchise operation during fiber cutoffs and regional outages.',
      status: 'CORE R&D',
      preview: 'Stores and verifies cryptographic transaction logs locally.'
    }
  ];

  return (
    <section className="py-24 bg-[#090B10] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* PHILOSOPHY SECTION */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300 mb-6">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            <span>08. The Infinotel Thesis</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.15] text-balance">
            We don’t build software to fill screens. <br />
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
              We build systems that make businesses move.
            </span>
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10">
              <span className="text-xs font-mono text-cyan-400 block mb-2">PRINCIPLE 01</span>
              <h3 className="text-base font-bold text-white mb-2">Ground-Truth First</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Software fails when it is built by people who have never stood behind a steaming commercial kitchen or managed cash drawers in South Asia. We build for the floor.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10">
              <span className="text-xs font-mono text-blue-400 block mb-2">PRINCIPLE 02</span>
              <h3 className="text-base font-bold text-white mb-2">One Unified Spine</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Stop subscribing to seven fragile SaaS apps that do not communicate. Infinotel unifies POS, stock, voice, and accounts into a single continuous data highway.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10">
              <span className="text-xs font-mono text-purple-400 block mb-2">PRINCIPLE 03</span>
              <h3 className="text-base font-bold text-white mb-2">Sub-Second Execution</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Latency is the enemy of hospitality and logistics. When an order is rung up, every ledger update, kitchen ticket, and inventory deduction settles in under 20 milliseconds.
              </p>
            </div>
          </div>
        </div>

        {/* FUTURE PRODUCTS: "And we're not done." */}
        <div className="pt-16 border-t border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>09. R&D Pipeline</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                And we’re not done.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-xl">
                A glimpse into the experimental modules currently running in private pilot tests.
              </p>
            </div>

            <button
              onClick={onContactClick}
              className="mt-4 md:mt-0 text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 cursor-pointer"
            >
              <span>Request Early R&D Partner Access</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {futureModules.map(mod => {
              const isRevealed = unlockedModule === mod.id;
              return (
                <div
                  key={mod.id}
                  onClick={() => setUnlockedModule(isRevealed ? null : mod.id)}
                  className="group relative p-6 rounded-2xl bg-slate-900/40 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 cursor-pointer overflow-hidden backdrop-blur-sm"
                >
                  {/* Subtle top indicator */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono text-slate-400">{mod.code}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950/40 border border-purple-500/20 text-purple-300">
                      {mod.status}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {mod.title}
                  </h3>

                  <p className={`text-xs leading-relaxed transition-all duration-300 ${
                    isRevealed ? 'text-slate-200' : 'text-slate-400 blur-[1.5px] group-hover:blur-none select-none'
                  }`}>
                    {mod.teaser}
                  </p>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-mono text-[11px]">
                      {isRevealed ? 'Revealed' : 'Click to inspect preview'}
                    </span>
                    <span className="text-cyan-400 flex items-center gap-1 font-mono text-[11px]">
                      {isRevealed ? <Eye className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                    </span>
                  </div>

                  {isRevealed && (
                    <div className="mt-3 p-3 rounded-lg bg-black/60 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 animate-in fade-in">
                      {mod.preview}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
