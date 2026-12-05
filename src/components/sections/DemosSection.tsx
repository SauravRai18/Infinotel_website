import React, { useState } from 'react';
import { DEMOS_CONFIG, DemoItem } from '../../data/demosConfig';
import { DemoDetailModal } from './DemoDetailModal';
import { 
  ArrowRight, 
  MessageCircle, 
  ExternalLink, 
  Sparkles,
  Play,
  Layers
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

interface DemosSectionProps {
  onContactClick: () => void;
  selectedDemoId?: string | null;
  onClearSelectedDemo?: () => void;
}

export const DemosSection: React.FC<DemosSectionProps> = ({
  onContactClick,
  selectedDemoId,
  onClearSelectedDemo
}) => {
  const [activeModalDemo, setActiveModalDemo] = useState<DemoItem | null>(null);

  // If passed an external selectedDemoId, open it
  React.useEffect(() => {
    if (selectedDemoId) {
      const found = DEMOS_CONFIG.find(d => d.id === selectedDemoId);
      if (found) {
        setActiveModalDemo(found);
      }
    }
  }, [selectedDemoId]);

  const handleCloseModal = () => {
    setActiveModalDemo(null);
    if (onClearSelectedDemo) onClearSelectedDemo();
  };

  return (
    <section id="demos" className="py-24 bg-[#0B1535]/50 border-t border-white/[0.08] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/25 text-xs text-blue-300 font-semibold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              PORTFOLIO & DEMOS
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              Watch our technology in action.
            </h2>
            <p className="text-slate-300 text-base sm:text-lg mt-4 leading-relaxed">
              Every system is documented, demonstrated, and configurable. Explore how our solutions solve 
              real operational bottlenecks before any commitment.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={SITE_CONFIG.getWhatsAppUrl('Demos Header')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-600 text-white font-semibold text-sm shadow-md transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Schedule Custom Live Demo</span>
            </a>
          </div>
        </div>

        {/* Demo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {DEMOS_CONFIG.map((demo) => (
            <div
              key={demo.id}
              className="group bg-[#070C1E] border border-white/[0.08] hover:border-cyan-500/40 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-cyan-950/40"
            >
              <div>
                {/* Status Badge + Category */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${demo.statusColor}`}>
                    {demo.status}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    {demo.category}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                  {demo.title}
                </h3>
                <p className="text-xs font-medium text-cyan-400/90 mb-4">
                  {demo.tagline}
                </p>

                {/* Problem it solves */}
                <div className="p-3 rounded-xl bg-slate-900/90 border border-white/[0.06] mb-5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    Problem It Solves:
                  </span>
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                    {demo.problemSolved}
                  </p>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {demo.techTags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-slate-900 border border-white/[0.06] text-[10px] font-mono text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                  {demo.techTags.length > 4 && (
                    <span className="px-2 py-0.5 rounded-md bg-slate-900 border border-white/[0.06] text-[10px] font-mono text-slate-500">
                      +{demo.techTags.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                <button
                  onClick={() => setActiveModalDemo(demo)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-300 hover:text-white text-xs font-semibold border border-white/10 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>View Details</span>
                </button>

                <a
                  href={SITE_CONFIG.getDemoRequestWhatsAppUrl(demo.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] hover:from-[#1560d0] hover:to-[#0995d6] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Request Live Demo</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal View */}
      {activeModalDemo && (
        <DemoDetailModal
          demo={activeModalDemo}
          onClose={handleCloseModal}
          onContactClick={onContactClick}
        />
      )}
    </section>
  );
};
