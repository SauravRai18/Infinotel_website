import React, { useState } from 'react';
import { 
  PhoneCall, 
  FileText, 
  Layers, 
  Hammer, 
  Rocket, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  CheckCircle2,
  MapPin,
  Sparkles
} from 'lucide-react';
import { useFAQPageSchema, SOLUTIONS_LOCAL_FAQS, FAQItem } from '../../utils/faqSchemaHelper';

export const HowWeWorkSection: React.FC = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [activeFaqTab, setActiveFaqTab] = useState<'solutions' | 'process'>('solutions');

  const steps = [
    {
      num: '01',
      title: 'Discovery Call',
      tagline: 'Deep dive into your current operational friction',
      desc: 'We map how your business actually operates day-to-day: what software you use, where staff are copy-pasting numbers, where customers drop off, and what data is falling between the cracks.',
      icon: <PhoneCall className="w-5 h-5 text-cyan-400" />
    },
    {
      num: '02',
      title: 'Architecture & Transparent Proposal',
      tagline: 'Zero hidden scopes or surprise fees',
      desc: 'We present a crystal-clear systems architecture diagram and technical proposal detailing exact deliverables, integration points, timelines, and milestones [CONFIRM PRICING & SCOPE].',
      icon: <FileText className="w-5 h-5 text-[#1A73F5]" />
    },
    {
      num: '03',
      title: 'Interactive Design & Clickable Demo',
      tagline: 'Test the workflow before writing backend code',
      desc: 'You test the exact user journeys on your actual devices: waiter tablet, kitchen display, cashier settlement, and admin dashboards. We incorporate feedback early.',
      icon: <Layers className="w-5 h-5 text-[#8B5CF6]" />
    },
    {
      num: '04',
      title: 'Iterative Build with Weekly Demos',
      tagline: 'Direct updates from engineers, not account managers',
      desc: 'We develop in focused sprints with continuous deployment. You receive weekly video walkthroughs and staging links to see tangible progress every 7 days.',
      icon: <Hammer className="w-5 h-5 text-[#0AA8F0]" />
    },
    {
      num: '05',
      title: 'On-Site Deployment & Launch Support',
      tagline: 'Guaranteed stability through peak operational rush',
      desc: 'We handle hardware configuration, staff training, payment gateway certification (eSewa, Khalti, UPI), and monitor live operations through your first high-volume cycles.',
      icon: <Rocket className="w-5 h-5 text-emerald-400" />
    }
  ];

  const processFaqs: FAQItem[] = [
    {
      category: 'Process',
      question: 'What is the typical timeline for an implementation?',
      answer: 'Standard implementations usually span 3 to 8 weeks depending on the number of systems being connected and custom hardware requirements. Modular prototypes can be launched in as little as 10 to 14 days [CONFIRM SPECIFIC TIMELINES].'
    },
    {
      category: 'Pricing',
      question: 'How much does a custom connected system cost?',
      answer: 'Because we don’t force you into rigid monthly SaaS fees for features you don’t need, our pricing is modular based on your operational scope. After the discovery call, you receive a fixed, milestone-based quote with zero hidden surprise retainers [CONFIRM COMMERCIAL TERMS].'
    },
    {
      category: 'Global',
      question: 'Can Infinotel build for businesses outside India and Nepal?',
      answer: 'Yes. While our localized payment modules (eSewa, Khalti, UPI) and compliance ledgers (IRD Nepal VAT, GST India) are optimized for the subcontinent, our core connected architecture is globally applicable and can be configured with Stripe, Square, and international gateways.'
    },
    {
      category: 'Hardware',
      question: 'Can you integrate with our existing accounting or POS hardware?',
      answer: 'In most cases, yes. We support thermal ESC/POS printers, barcode scanners, weighing scales, and standard database sync hooks. During the Discovery Call, we audit your current hardware so you don’t spend unnecessarily on replacements.'
    },
    {
      category: 'Support',
      question: 'What kind of support do you provide after launch?',
      answer: 'We provide direct priority engineer support via WhatsApp and dedicated phone channels during operational hours, proactive uptime monitoring, and scheduled software updates [CONFIRM SLA TIERS].'
    }
  ];

  // Combined full list for dynamic Schema.org FAQPage injection in <head>
  const allFaqsForSchema: FAQItem[] = [
    ...SOLUTIONS_LOCAL_FAQS,
    ...processFaqs
  ];

  // Dynamic injection of FAQPage Schema.org to boost local SEO in Nepal & India
  useFAQPageSchema(allFaqsForSchema, {
    pageTitle: 'Infinotel Solutions, Restaurant POS (Nepal/India) & Process FAQ',
    areaServed: ['India', 'Nepal']
  });

  const displayedFaqs = activeFaqTab === 'solutions' ? SOLUTIONS_LOCAL_FAQS : processFaqs;

  return (
    <section id="how-we-work" className="py-24 bg-[#0B1535]/40 border-t border-white/[0.08] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/25 text-xs text-cyan-300 font-semibold mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            HOW WE WORK
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            From first conversation to flawless launch.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            We don’t hand you a generic template or a 500-page manual. We work as your dedicated technical partners through every stage.
          </p>
        </div>

        {/* 5-Step Vertical Timeline */}
        <div className="relative mb-24">
          {/* Vertical central connector line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-cyan-400 via-[#1A73F5] to-emerald-400 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={step.num}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Step Center Node */}
                  <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#070C1E] border-2 border-cyan-400 items-center justify-center text-xs font-mono font-bold text-cyan-400 z-10 shadow-lg shadow-cyan-500/20">
                    {step.num}
                  </div>

                  {/* Empty side for layout balancing */}
                  <div className="sm:w-1/2" />

                  {/* Content card */}
                  <div className={`sm:w-1/2 ${isEven ? 'sm:pr-12' : 'sm:pl-12'} w-full`}>
                    <div className="p-6 rounded-2xl bg-[#0D1533] border border-white/[0.08] hover:border-cyan-500/30 transition-all duration-300 shadow-xl shadow-black/40">
                      <div className={`flex items-center gap-2 mb-2 ${isEven ? 'justify-start' : 'sm:justify-end'}`}>
                        <div className="p-2 rounded-lg bg-slate-900 border border-white/10">
                          {step.icon}
                        </div>
                        <span className="text-xs font-mono font-semibold uppercase text-cyan-400 tracking-wider">
                          Step {step.num}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-1">{step.title}</h3>
                      <p className="text-xs text-slate-400 font-medium mb-3">{step.tagline}</p>
                      <p className="text-sm text-slate-300 leading-relaxed font-normal">{step.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Local SEO FAQ Section */}
        <div className="pt-12 border-t border-white/[0.08]">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">Honest answers to common questions.</h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-2">
              Local operational answers for restaurants, call centers, and enterprises across India & Nepal.
            </p>
          </div>

          {/* FAQ Category Switcher */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex p-1 rounded-xl bg-slate-900/90 border border-white/10">
              <button
                onClick={() => { setActiveFaqTab('solutions'); setOpenFaqIndex(0); }}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeFaqTab === 'solutions'
                    ? 'bg-gradient-to-r from-[#1A73F5] to-cyan-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-cyan-200" />
                <span>India & Nepal Solutions (eSewa, Voice AI, Hardware)</span>
              </button>

              <button
                onClick={() => { setActiveFaqTab('process'); setOpenFaqIndex(0); }}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeFaqTab === 'process'
                    ? 'bg-gradient-to-r from-[#1A73F5] to-cyan-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
                <span>Process & Pricing</span>
              </button>
            </div>
          </div>

          {/* Accordion Items */}
          <div className="space-y-3.5">
            {displayedFaqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;

              return (
                <div
                  key={idx}
                  className="bg-[#0D1533] border border-white/[0.08] hover:border-cyan-500/30 rounded-xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-900/40 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-2.5">
                      {faq.region && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 flex-shrink-0">
                          {faq.region}
                        </span>
                      )}
                      <span className="text-sm sm:text-base font-bold text-white">{faq.question}</span>
                    </div>
                    <span className="p-1 rounded bg-slate-800 text-cyan-400 flex-shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-slate-300 leading-relaxed border-t border-white/[0.04]">
                      {faq.answer}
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
