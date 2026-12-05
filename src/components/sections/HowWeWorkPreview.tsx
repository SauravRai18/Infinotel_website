import React from 'react';
import { PhoneCall, FileText, Layers, Rocket, ArrowRight } from 'lucide-react';

export const HowWeWorkPreview: React.FC = () => {
  const previewSteps = [
    { num: '01', title: 'Discovery Call', desc: 'Map current workflows and identify where data gets lost.' },
    { num: '02', title: 'Architecture Proposal', desc: 'Clear scope, fixed milestone pricing, zero hidden surprises.' },
    { num: '03', title: 'Interactive Demo', desc: 'Test clickable workflows on your devices before full code.' },
    { num: '04', title: 'Launch & Support', desc: 'On-site rollout, staff training, payment gateway certification.' }
  ];

  return (
    <section className="py-20 bg-[#0B1535]/30 border-t border-white/[0.06] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="text-xs font-mono font-semibold uppercase text-cyan-400 tracking-wider block mb-2">
              HOW WE WORK · PREVIEW
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              Built with engineering discipline.
            </h2>
          </div>

          <a
            href="#how-we-work"
            className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span>View complete 5-step process & FAQ</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {previewSteps.map((step) => (
            <div
              key={step.num}
              className="p-6 rounded-2xl bg-[#0D1533] border border-white/[0.08] flex flex-col justify-between"
            >
              <div>
                <span className="text-2xl font-black font-mono text-cyan-400/40 block mb-3">
                  {step.num}
                </span>
                <h3 className="text-base font-bold text-white mb-2">{step.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
