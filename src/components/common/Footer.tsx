import React from 'react';
import { Logo } from './Logo';
import { ArrowUp, MessageCircle, Mail, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

interface FooterProps {
  onEasterEgg?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onEasterEgg }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05060A] text-slate-300 relative border-t border-white/[0.08] overflow-hidden pt-20 pb-12">
      {/* Background radial highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gradient-to-b from-cyan-500/10 to-transparent pointer-events-none blur-2xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top row: Brand & Monumental Callout */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-14 border-b border-white/[0.08] gap-8">
          <div>
            <Logo size="lg" onEasterEgg={onEasterEgg} className="mb-4" />
            <p className="text-xl sm:text-2xl font-light text-slate-200 tracking-tight max-w-lg">
              Technology that runs your business — connected.
            </p>
            <p className="text-sm text-slate-400 mt-2">
              Starting in India and Nepal. Built for everywhere.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.getWhatsAppUrl('Footer CTA')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us Directly</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl text-slate-400 hover:text-white bg-slate-900 border border-white/10 transition-colors cursor-pointer"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Multi-Column Sitemap */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-14 border-b border-white/[0.08] text-xs">
          {/* Col 1: Solutions */}
          <div className="space-y-3 min-w-0">
            <span className="font-mono uppercase text-slate-400 block tracking-wider text-[11px] font-bold">Solutions</span>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Restaurant POS (Nepal & India)</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Voice AI Call Agents</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Inventory Auto-Depletion</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Enterprise ERP & VAT/GST Ledger</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Workflow Automation Mesh</a></li>
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">Custom Web & Mobile Apps</a></li>
            </ul>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3 min-w-0">
            <span className="font-mono uppercase text-slate-400 block tracking-wider text-[11px] font-bold">Showcase Navigation</span>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#services" className="hover:text-cyan-400 transition-colors">What We Build</a></li>
              <li><a href="#demos" className="hover:text-cyan-400 transition-colors">Interactive Demos</a></li>
              <li><a href="#restaurant-pos" className="hover:text-cyan-400 transition-colors">Featured POS Mini-Demo</a></li>
              <li><a href="#how-we-work" className="hover:text-cyan-400 transition-colors">5-Step Engineering Timeline</a></li>
              <li><a href="#about" className="hover:text-cyan-400 transition-colors">Principles & Ethos</a></li>
              <li><a href="#contact" className="hover:text-cyan-400 transition-colors">Contact Form</a></li>
            </ul>
          </div>

          {/* Col 3: Presence & Regional Hubs */}
          <div className="space-y-3 min-w-0">
            <span className="font-mono uppercase text-slate-400 block tracking-wider text-[11px] font-bold">Regional Presence</span>
            <ul className="space-y-2 text-slate-300">
              <li><span className="text-white font-medium">India:</span> Delhi NCR · Bengaluru</li>
              <li><span className="text-white font-medium">Nepal:</span> Kathmandu · Pokhara</li>
              <li className="pt-2 text-[11px] text-slate-400">
                Payment rails: eSewa, Khalti, UPI, Card, Cash. Compliance: IRD Nepal VAT & Indian GST.
              </li>
            </ul>
          </div>

          {/* Col 4: Direct Contact */}
          <div className="space-y-3 min-w-0">
            <span className="font-mono uppercase text-slate-400 block tracking-wider text-[11px] font-bold">Direct Engineering Contact</span>
            <ul className="space-y-2 text-slate-300">
              <li>
                <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 break-all">
                  <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>{SITE_CONFIG.contactEmail}</span>
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.getWhatsAppUrl('Footer')} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{SITE_CONFIG.whatsappDisplay}</span>
                </a>
              </li>
              <li className="pt-1 text-[11px] text-slate-400">
                Direct reply within 24 hours. No sales spam.
              </li>
            </ul>
          </div>
        </div>

        {/* Monolithic Typography Watermark */}
        <div className="pt-10 pb-6 text-center select-none overflow-hidden">
          <div className="text-[11vw] font-black tracking-tighter text-white/[0.04] leading-none uppercase pointer-events-none">
            INFINOTEL
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 text-[11px] font-mono text-slate-400 gap-4">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Infinotel Private Limited. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <span>India · Nepal</span>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
