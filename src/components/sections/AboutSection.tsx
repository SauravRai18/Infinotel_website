import React from 'react';
import { 
  ShieldCheck, 
  Layers, 
  Handshake, 
  MapPin, 
  Linkedin, 
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Cpu
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

export const AboutSection: React.FC = () => {
  const principles = [
    {
      num: '01',
      title: 'Connected by Design',
      description: 'No software should exist as an isolated island. Every bill, stock item, voice call, and ledger line in our ecosystem natively triggers corresponding actions across all systems in real time.'
    },
    {
      num: '02',
      title: 'Built for Real Operational Chaos',
      description: 'We engineer for erratic Wi-Fi, peak dinner rushes, multi-branch complexity, and regional payment rails (eSewa, Khalti, UPI). If it cannot survive a packed Friday night dinner or slow connection, it does not ship.'
    },
    {
      num: '03',
      title: 'Honest Engineering, Zero Slop',
      description: 'We do not sell vaporware or buzzwords. We build robust, reliable software with clean architectures, transparent delivery milestones, direct founder communication, and guaranteed uptime.'
    }
  ];

  const regionalHubs = [
    { city: 'Delhi NCR', country: 'India', role: 'Engineering Hub & Core Backend Ledgers' },
    { city: 'Kathmandu', country: 'Nepal', role: 'Hospitality & Wallet Integration (eSewa/Khalti)' },
    { city: 'Pokhara', country: 'Nepal', role: 'Tourism & Restaurant Mesh Deployment' },
    { city: 'Bengaluru', country: 'India', role: 'Voice AI & Distributed Telephony Research' },
  ];

  return (
    <section id="about" className="py-24 bg-[#070C1E] border-t border-white/[0.08] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Tag */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/25 text-xs text-cyan-300 font-semibold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            ABOUT INFINOTEL
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            Why we started Infinotel.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Technology should remove operational friction, not introduce more disconnected subscriptions.
          </p>
        </div>

        {/* Origin Story Card (No personal name or photo placeholder) */}
        <div className="max-w-4xl mx-auto mb-20">
          <div className="bg-[#0D1533] border border-white/[0.08] rounded-2xl p-8 sm:p-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
              <div>
                <span className="text-xs font-mono uppercase text-cyan-400 font-semibold">
                  Engineering Thesis · Origin Story
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  "Software shouldn't fight against itself."
                </h3>
              </div>
              <a
                href={SITE_CONFIG.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-cyan-500/40 text-xs font-semibold text-slate-300 hover:text-white inline-flex items-center gap-2 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Infinotel on LinkedIn</span>
              </a>
            </div>

            <div className="text-slate-300 space-y-4 text-base leading-relaxed font-normal">
              <p>
                Having spent years working hands-on in telephony, Voice AI, and high-load distributed backend systems, 
                we watched the same painful story play out in businesses across India and Nepal:
              </p>
              <p className="pl-4 border-l-2 border-cyan-500/50 text-slate-200 italic">
                A restaurant owner has one software for table orders, another for inventory, a separate ledger for accounts, 
                missed telephone calls during rush hour, and none of them share data. Every night, someone is forced to manually re-enter numbers across three spreadsheets.
              </p>
              <p>
                We built <strong className="text-white">Infinotel Private Limited</strong> to solve this fundamental fragmentation. 
                We don't build generic SaaS bloatware. We engineer cohesive software systems where POS, inventory, ERP, and voice phone bots speak the exact same language in real time.
              </p>
              <p>
                Starting right here in India and Nepal, our systems are architected to withstand the realities of local commerce: 
                instant eSewa and Khalti settlements, UPI QR payments, GST and VAT audits, and sub-second voice agents that handle local dialects.
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
              <div>
                <div className="text-base font-bold text-white">Infinotel Private Limited</div>
                <div className="text-xs text-slate-400">Systems Architecture & Engineering · India & Nepal</div>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Principles */}
        <div className="mb-20">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h3 className="text-2xl font-bold text-white">Our 3 Core Principles</h3>
            <p className="text-xs text-slate-400 mt-1">The non-negotiable rules behind every line of code we ship.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((p) => (
              <div
                key={p.num}
                className="bg-[#0D1533]/90 border border-white/[0.08] hover:border-cyan-500/30 rounded-2xl p-7 transition-all duration-200"
              >
                <div className="text-3xl font-black text-cyan-400/30 font-mono mb-4">
                  {p.num}
                </div>
                <h4 className="text-lg font-bold text-white mb-2">{p.title}</h4>
                <p className="text-sm text-slate-300 leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* India + Nepal Presence (Simple elegant visual, not a heavy map) */}
        <div className="bg-[#0D1533] border border-cyan-500/20 rounded-2xl p-8 sm:p-10 relative overflow-hidden">
          <div className="max-w-2xl mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300 mb-3">
              <MapPin className="w-3.5 h-3.5 text-cyan-400" />
              <span>Cross-Border Operational Presence</span>
            </div>
            <h3 className="text-2xl font-black text-white">Starting in India and Nepal. Built for everywhere.</h3>
            <p className="text-sm text-slate-300 mt-2">
              Our engineering footprint connects key commercial centers across India and Nepal with low-latency regional nodes.
            </p>
          </div>

          {/* Simple elegant visual tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {regionalHubs.map((hub) => (
              <div
                key={hub.city}
                className="p-4 rounded-xl bg-[#070C1E] border border-white/[0.08] flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white text-base">{hub.city}</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-500/30">
                    {hub.country}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">{hub.role}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
