import React from 'react';
import { ArrowRight, Quote } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

export const FounderNoteSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#070C1E] border-t border-white/[0.06] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-6 text-cyan-400">
          <Quote className="w-6 h-6" />
        </div>

        <blockquote className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-100 leading-snug mb-8">
          "When we started Infinotel, our single aim was simple: eliminate the friction of 
          disconnected software. If you bill an order, your stock should know immediately. 
          If a customer calls, your system should remember their table. Real businesses deserve technology that speaks as one."
        </blockquote>

        <div className="flex flex-col items-center">
          <div className="text-base font-bold text-white">Infinotel Private Limited</div>
          <div className="text-xs text-cyan-400 font-mono mt-0.5">Connected Systems Architecture · India & Nepal</div>
          <a
            href="#about"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white mt-3 transition-colors"
          >
            <span>Read our full origin story & principles</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
