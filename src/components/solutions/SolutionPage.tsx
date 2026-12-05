import React, { useState } from 'react';
import { SolutionData } from '../../data/solutionsData';
import { useSEO } from '../../utils/generateMetadata';
import { useFAQPageSchema } from '../../utils/faqSchemaHelper';
import { SITE_CONFIG } from '../../config/siteConfig';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  AlertTriangle, 
  MessageCircle, 
  Play, 
  Sparkles, 
  ChevronRight, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Layers, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  BookOpen,
  UtensilsCrossed,
  PhoneCall,
  FileSpreadsheet,
  Boxes,
  Smartphone
} from 'lucide-react';

interface SolutionPageProps {
  solution: SolutionData;
  onBackToHome: (targetAnchor?: string) => void;
  onOpenLiveDemo?: (demoId: string) => void;
  onOpenBlogArticle?: (slug: string) => void;
}

export const SolutionPage: React.FC<SolutionPageProps> = ({
  solution,
  onBackToHome,
  onOpenLiveDemo,
  onOpenBlogArticle
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Inject Technical SEO (Title, Description, Service Schema, Breadcrumbs)
  useSEO({
    title: solution.metaTitle,
    description: solution.metaDescription,
    path: `/solutions/${solution.slug}`,
    keywords: solution.targetKeywords,
    service: {
      name: solution.title,
      description: solution.metaDescription,
      serviceType: solution.category,
      areaServed: ['India', 'Nepal']
    },
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Solutions', url: '/#services' },
      { name: solution.shortTitle, url: `/solutions/${solution.slug}` }
    ]
  });

  // Inject Localized FAQPage Schema
  useFAQPageSchema(solution.faqs, {
    pageTitle: `${solution.title} — Frequently Asked Questions`,
    pageUrl: typeof window !== 'undefined' ? window.location.href : `https://infinotel.com/solutions/${solution.slug}`,
    areaServed: ['India', 'Nepal']
  });

  const getSolutionIcon = (slug: string) => {
    switch (slug) {
      case 'restaurant-pos':
        return <UtensilsCrossed className="w-6 h-6 text-cyan-400" />;
      case 'voice-ai':
        return <PhoneCall className="w-6 h-6 text-pink-400" />;
      case 'enterprise-erp':
        return <FileSpreadsheet className="w-6 h-6 text-purple-400" />;
      case 'inventory-management':
        return <Boxes className="w-6 h-6 text-blue-400" />;
      case 'business-automation':
        return <Cpu className="w-6 h-6 text-amber-400" />;
      case 'web-mobile-apps':
        return <Smartphone className="w-6 h-6 text-indigo-400" />;
      default:
        return <Cpu className="w-6 h-6 text-cyan-400" />;
    }
  };

  const handleLaunchSimulator = () => {
    if (onOpenLiveDemo) {
      onOpenLiveDemo(solution.slug);
    } else {
      onBackToHome('#demos');
    }
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#070C1E] text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-400 mb-8 pb-4 border-b border-white/10" aria-label="Breadcrumb">
          <button 
            onClick={() => onBackToHome()} 
            className="hover:text-cyan-400 cursor-pointer transition-colors"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
          <button 
            onClick={() => onBackToHome('#services')} 
            className="hover:text-cyan-400 cursor-pointer transition-colors"
          >
            Solutions
          </button>
          <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="text-cyan-400 font-semibold truncate">
            {solution.shortTitle}
          </span>
        </nav>

        {/* Hero Section */}
        <div className="mb-16">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-slate-900 border border-white/10">
              {getSolutionIcon(solution.slug)}
            </div>
            <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-bold">
              {solution.category}
            </span>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              {solution.statusBadge}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight mb-4">
            {solution.title}
          </h1>

          <p className="text-xl sm:text-2xl text-cyan-300 font-medium mb-4">
            {solution.subtitle}
          </p>

          <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed mb-8">
            {solution.heroTagline}
          </p>

          {/* Tech Tags Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <span className="text-xs font-mono text-slate-400 mr-2 uppercase tracking-wider">Tech Stack:</span>
            {solution.techTags.map((tech) => (
              <span 
                key={tech}
                className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900/90 border border-white/10 text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={handleLaunchSimulator}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] hover:from-[#1560d0] hover:to-[#0995d6] text-white font-bold text-sm flex items-center gap-2 shadow-lg shadow-blue-500/25 active:scale-95 transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Launch Live Simulator Demo</span>
            </button>

            <a
              href={SITE_CONFIG.getDemoRequestWhatsAppUrl(solution.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 font-bold text-sm flex items-center gap-2 transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Request WhatsApp Walkthrough</span>
            </a>
          </div>
        </div>

        {/* Demo Video / Interactive Simulator Card Placeholder */}
        <div className="mb-20 rounded-2xl overflow-hidden border border-cyan-500/30 bg-[#0A1128] shadow-2xl shadow-black/80">
          <div className="p-4 bg-slate-900/80 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-3 h-3 rounded-full bg-red-500/80 shrink-0" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 shrink-0" />
              <span className="w-3 h-3 rounded-full bg-green-500/80 shrink-0" />
              <span className="text-xs font-mono text-slate-400 ml-2 truncate">
                demo_simulator://{solution.slug}.infinotel.local
              </span>
            </div>
            <span className="text-xs font-mono text-cyan-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Interactive Prototype Active
            </span>
          </div>

          <div className={`p-8 sm:p-12 bg-gradient-to-br ${solution.demoPreview.posterGradient} flex flex-col items-center justify-center text-center relative overflow-hidden`}>
            {/* Background circuit grid watermark */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#0AA8F0_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

            <div className="relative z-10 max-w-lg">
              <div 
                onClick={handleLaunchSimulator}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-cyan-500/20 border-2 border-cyan-400/80 flex items-center justify-center mx-auto mb-6 cursor-pointer hover:scale-105 transition-all shadow-xl shadow-cyan-500/30 group"
              >
                <Play className="w-8 h-8 text-cyan-300 fill-cyan-300 ml-1 group-hover:scale-110 transition-transform" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                {solution.demoPreview.videoPlaceholderText}
              </h3>
              <p className="text-sm text-slate-300 mb-6">
                Click below to launch the live interactive simulation in your browser. Test table clicks, KOT routing, ingredient stock decrements, and wallet checkouts.
              </p>

              <button
                onClick={handleLaunchSimulator}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-950 font-bold text-xs hover:bg-slate-200 transition-colors shadow-lg cursor-pointer"
              >
                <span>Test Live Architecture Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Real-time Architecture Benchmarks */}
          <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/10 bg-slate-900/60 divide-x divide-white/10">
            {solution.demoPreview.stats.map((stat, i) => (
              <div key={i} className="p-4 text-center">
                <div className="text-lg sm:text-xl font-mono font-black text-cyan-400">
                  {stat.value}
                </div>
                <div className="text-[11px] text-slate-400 uppercase font-mono mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Problem-Solution Analysis Grid */}
        <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Column 1: The Problem (What breaks) */}
          <div className="p-7 rounded-2xl bg-red-950/20 border border-red-500/20 shadow-xl">
            <div className="flex items-center gap-2 mb-4 text-red-400 font-mono text-xs font-bold uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4" />
              <span>THE OPERATIONAL PROBLEM</span>
            </div>

            <h2 className="text-2xl font-bold text-white mb-6 leading-snug">
              {solution.problemAnalysis.headline}
            </h2>

            <div className="space-y-5">
              {solution.problemAnalysis.points.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="p-1 rounded bg-red-500/20 text-red-400 mt-0.5 flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 block" />
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-red-200 mb-1">
                      {point.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: The Infinotel Solution (How we solve it) */}
          <div className="p-7 rounded-2xl bg-cyan-950/25 border border-cyan-500/30 shadow-xl shadow-cyan-500/5">
            <div className="flex items-center gap-2 mb-4 text-cyan-400 font-mono text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>THE INFINOTEL ARCHITECTURE</span>
            </div>

            <h2 className="text-2xl font-bold text-white mb-4 leading-snug">
              {solution.solutionAnalysis.headline}
            </h2>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
              {solution.solutionAnalysis.description}
            </p>

            <div className="space-y-5">
              {solution.solutionAnalysis.points.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">
                      {point.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Feature Highlights Grid */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono uppercase text-cyan-400 tracking-wider">CAPABILITIES & WORKFLOWS</span>
            <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
              Engineered for continuous high-stress operations.
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {solution.features.map((feat, i) => (
              <div 
                key={i}
                className="p-5 rounded-xl bg-slate-900/60 border border-white/10 hover:border-cyan-500/30 transition-colors"
              >
                <h4 className="text-base font-bold text-white mb-1.5 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  {feat.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Architecture Callouts */}
        <div className="mb-20 p-8 rounded-2xl bg-gradient-to-r from-slate-900 to-[#0A1128] border border-cyan-500/20">
          <div className="flex items-center gap-2 mb-6">
            <Cpu className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">Under the Hood: Engineering Highlights</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {solution.architectureDetails.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-black/40 border border-white/10">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                  {item.badge}
                </span>
                <h4 className="text-sm font-bold text-white mt-2.5 mb-1">{item.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Local SEO FAQ Section */}
        <div className="mb-20 pt-10 border-t border-white/10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2">
              <HelpCircle className="w-4 h-4" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              Questions about {solution.shortTitle} in Nepal & India
            </h3>
          </div>

          <div className="space-y-3.5">
            {solution.faqs.map((faq, idx) => {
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
                    <span className="text-sm sm:text-base font-bold text-white">{faq.question}</span>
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

        {/* Related Blog Article Link (if available) */}
        {solution.relatedBlogSlug && (
          <div className="mb-16 p-6 rounded-2xl bg-slate-900/80 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-cyan-950 text-cyan-400 border border-cyan-500/30 flex-shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-400">PRACTICAL GUIDE ON THIS TOPIC</span>
                <h4 className="text-base font-bold text-white">
                  Read our in-depth engineering breakdown in Insights
                </h4>
              </div>
            </div>

            <button
              onClick={() => {
                if (onOpenBlogArticle) {
                  onOpenBlogArticle(solution.relatedBlogSlug!);
                } else {
                  window.location.href = `/insights/${solution.relatedBlogSlug}`;
                }
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer flex-shrink-0"
            >
              <span>Read Insight Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Bottom CTA Card */}
        <div className="p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-blue-950/70 via-slate-900 to-cyan-950/50 border border-cyan-500/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-xs font-mono uppercase text-cyan-400 tracking-wider">TALK TO OUR BUILDERS</span>
            <h3 className="text-2xl sm:text-3xl font-black text-white mt-1 mb-2">
              Ready to connect your business with {solution.shortTitle}?
            </h3>
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              We don’t do pressure sales. Tell us about your current friction points, and we’ll map out the exact architecture within 24 hours.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 flex-shrink-0 w-full sm:w-auto">
            <a
              href={SITE_CONFIG.getWhatsAppUrl(`Solution CTA: ${solution.shortTitle}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us Directly</span>
            </a>

            <button
              onClick={() => onBackToHome('#contact')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm flex items-center justify-center gap-2 border border-white/10 transition-colors cursor-pointer"
            >
              <span>Schedule Call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
