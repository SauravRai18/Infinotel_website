import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

interface FinalCtaSectionProps {
  onContactClick: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onContactClick }) => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#070C1E] via-[#0B1535] to-[#070C1E] border-t border-white/[0.08] relative overflow-hidden">
      {/* Decorative luminous gradient blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-r from-blue-600/15 via-cyan-500/15 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-xs font-semibold text-cyan-300 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          START YOUR TRANSFORMATION
        </span>

        <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
          Tell us what you're building.
        </h2>

        <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
          Whether you need a rock-solid Nepal restaurant POS with eSewa/Khalti, a bilingual Voice AI agent, 
          or an enterprise ledger that never drops a rupee — we are ready to engineer it.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onContactClick}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] hover:from-[#1560d0] hover:to-[#0995d6] text-white font-bold text-base shadow-xl shadow-blue-500/25 active:scale-95 transition-all flex items-center gap-2.5 cursor-pointer"
          >
            <span>Start a conversation</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <a
            href={SITE_CONFIG.getWhatsAppUrl('Final CTA Section')}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-4 rounded-xl bg-emerald-600/90 hover:bg-emerald-600 text-white font-bold text-base shadow-lg shadow-emerald-600/20 active:scale-95 transition-all flex items-center gap-2.5"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
