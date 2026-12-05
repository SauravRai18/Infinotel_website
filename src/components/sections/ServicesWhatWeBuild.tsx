import React from 'react';
import { 
  UtensilsCrossed, 
  Boxes, 
  FileSpreadsheet, 
  PhoneCall, 
  Cpu, 
  Smartphone, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { DEMOS_CONFIG } from '../../data/demosConfig';

interface ServicesWhatWeBuildProps {
  onSelectDemo: (demoId: string) => void;
}

export const ServicesWhatWeBuild: React.FC<ServicesWhatWeBuildProps> = ({ onSelectDemo }) => {
  const iconMap: Record<string, React.ReactNode> = {
    'restaurant-pos': <UtensilsCrossed className="w-6 h-6 text-[#0AA8F0]" />,
    'inventory-intel': <Boxes className="w-6 h-6 text-[#1A73F5]" />,
    'enterprise-erp': <FileSpreadsheet className="w-6 h-6 text-[#8B5CF6]" />,
    'voice-ai': <PhoneCall className="w-6 h-6 text-[#EC4899]" />,
    'omni-automation': <Cpu className="w-6 h-6 text-[#0AA8F0]" />,
    'web-mobile-apps': <Smartphone className="w-6 h-6 text-[#6366F1]" />,
  };

  return (
    <section id="services" className="py-24 bg-[#070C1E] border-t border-white/[0.06] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[500px] bg-gradient-to-r from-blue-900/10 via-cyan-900/10 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/25 text-xs text-cyan-300 font-semibold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            WHAT WE BUILD
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-5">
            Six pillars. One connected ecosystem.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Stop stitching together five different software vendors that blame each other when things break. 
            We build modular solutions that speak to one another seamlessly out of the box.
          </p>
        </div>

        {/* 6 Tiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {DEMOS_CONFIG.map((demo) => {
            return (
              <div
                key={demo.id}
                className="group relative bg-[#0D1533]/80 hover:bg-[#111C44]/90 border border-white/[0.08] hover:border-cyan-500/40 rounded-2xl p-7 transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:shadow-cyan-950/30"
              >
                <div>
                  {/* Top Bar: Icon + Status Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10 group-hover:border-cyan-500/30 transition-colors">
                      {iconMap[demo.id] || <Cpu className="w-6 h-6 text-cyan-400" />}
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${demo.statusColor}`}>
                      {demo.status}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {demo.title}
                  </h3>
                  <p className="text-xs font-semibold text-cyan-400/90 uppercase tracking-wider mb-3">
                    {demo.category}
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {demo.problemSolved}
                  </p>

                  {/* Key Capabilities */}
                  <div className="space-y-2 mb-6">
                    {demo.featuresHighlight.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom link to demo */}
                <button
                  onClick={() => onSelectDemo(demo.id)}
                  className="w-full mt-4 py-2.5 px-4 rounded-xl bg-slate-900/80 hover:bg-gradient-to-r hover:from-[#1A73F5] hover:to-[#0AA8F0] text-slate-300 hover:text-white font-semibold text-sm border border-white/10 hover:border-transparent transition-all flex items-center justify-center gap-2 cursor-pointer group/btn"
                >
                  <span>Explore Demo & Specs</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
