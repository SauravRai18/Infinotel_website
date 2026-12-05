import React, { useState, useEffect } from 'react';
import { BLOG_ARTICLES } from '../../data/blogArticles';
import { webinarData as RESOURCE_WEBINARS } from '../../data/resourcesData';
import { useSEO } from '../../utils/generateMetadata';
import { 
  Search, 
  Clock, 
  User, 
  ArrowRight, 
  BookOpen, 
  Sparkles,
  ArrowLeft,
  MessageCircle,
  AlertCircle,
  Video,
  FileText,
  TrendingUp,
  Play,
  Layers
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

export type ResourceTypeTab = 'all' | 'blog' | 'case-studies' | 'webinars';

interface InsightsListingProps {
  onSelectArticle: (slug: string) => void;
  onBackToHome: () => void;
  initialTab?: ResourceTypeTab;
}

export const InsightsListing: React.FC<InsightsListingProps> = ({ 
  onSelectArticle, 
  onBackToHome,
  initialTab = 'all'
}) => {
  const [activeTab, setActiveTab] = useState<ResourceTypeTab>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('All');

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Inject structured SEO data for Insights Listing
  useSEO({
    title: 'Resources, Blog & Masterclasses | Infinotel Private Limited',
    description: 'Engineering insights, POS guides for Nepal & India, Voice AI realities, webinars, and practical inventory control for growing businesses.',
    path: '/insights',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Resources', url: '/insights' }
    ]
  });

  const blogSlugs = new Set([
    'how-to-choose-a-restaurant-pos-in-nepal',
    'what-a-voice-ai-bot-can-and-cant-do-for-a-business',
    'what-is-agent-assist-for-call-centers'
  ]);

  const caseStudySlugs = new Set([
    'pos-vs-manual-billing-what-small-restaurants-lose',
    'why-disconnected-software-costs-growing-businesses-money',
    'inventory-management-basics-for-restaurants-and-retail'
  ]);

  const filteredArticles = BLOG_ARTICLES.filter(article => {
    // Type tab filter
    if (activeTab === 'blog' && !blogSlugs.has(article.slug)) return false;
    if (activeTab === 'case-studies' && !caseStudySlugs.has(article.slug)) return false;
    if (activeTab === 'webinars') return false; // articles hidden on webinars tab

    // Subcategory filter
    const matchesSubCategory = selectedSubCategory === 'All' || article.category === selectedSubCategory;

    // Search query filter
    const matchesSearch = 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.targetKeywords.some(kw => kw.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesSubCategory && matchesSearch;
  });

  const filteredWebinars = RESOURCE_WEBINARS.filter(w => {
    if (activeTab === 'blog' || activeTab === 'case-studies') return false;
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return w.title.toLowerCase().includes(q) || w.description.toLowerCase().includes(q) || w.keyTakeaway.toLowerCase().includes(q);
  });

  const categories = [
    'All',
    'Restaurant POS',
    'Voice AI & Automation',
    'Operations & Finance',
    'Enterprise Support',
    'Enterprise Architecture',
    'Inventory & Supply Chain'
  ];

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#070C1E] text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Navigation Breadcrumb / Back button */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-8 mb-8 border-b border-white/10">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer group transition-colors"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Infinotel Home</span>
          </button>

          <span className="text-xs font-mono px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>6 Editorial Guides & 3 Masterclasses</span>
          </span>
        </div>

        {/* Hero Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Infinotel Knowledge & Technical Resources</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            Engineering intelligence, live webinars & ROI playbooks.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Honest architectural breakdowns, offline POS realities for Nepal & India, cutting through the Voice AI hype, and raw inventory economics. Built by systems engineers.
          </p>
        </div>

        {/* Main Resource Type Tabs (All, Blog, Webinars, Case Studies) */}
        <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-slate-900/90 border border-white/10 mb-8 max-w-2xl">
          <button
            onClick={() => { setActiveTab('all'); setSelectedSubCategory('All'); }}
            className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'all'
                ? 'bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] text-white shadow-md shadow-blue-500/20'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>All Resources</span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/40">9</span>
          </button>

          <button
            onClick={() => { setActiveTab('blog'); setSelectedSubCategory('All'); }}
            className={`flex-1 min-w-[110px] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'blog'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Blog</span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/30">3</span>
          </button>

          <button
            onClick={() => { setActiveTab('webinars'); setSelectedSubCategory('All'); }}
            className={`flex-1 min-w-[110px] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'webinars'
                ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Webinars</span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/30">3</span>
          </button>

          <button
            onClick={() => { setActiveTab('case-studies'); setSelectedSubCategory('All'); }}
            className={`flex-1 min-w-[120px] py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'case-studies'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'text-slate-300 hover:text-white hover:bg-white/5'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Case Studies</span>
            <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-black/30">3</span>
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-10 space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides, webinars, or ROI analyses (e.g. Nepal POS, eSewa, Voice AI, Telephony, Mesh, Inventory)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-slate-900/90 border border-white/10 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm transition-all"
            />
          </div>

          {/* Subcategory Chips (shown when not solely on webinars) */}
          {activeTab !== 'webinars' && (
            <div className="flex flex-wrap gap-2 pt-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedSubCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedSubCategory === cat
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold'
                      : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-white/10 hover:border-white/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Section 1: Webinars Grid (shown if activeTab is 'all' or 'webinars') */}
        {(activeTab === 'all' || activeTab === 'webinars') && filteredWebinars.length > 0 && (
          <div className="mb-14">
            <div className="flex items-center justify-between pb-3 mb-6 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-indigo-500/20 border border-indigo-500/30 text-indigo-400">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Webinars & Tech Masterclasses</h2>
                  <p className="text-xs text-slate-400">Recorded sessions on high-density POS networks, voice telephony, and tax architectures</p>
                </div>
              </div>
              <span className="text-xs font-mono text-indigo-400">{filteredWebinars.length} Available</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredWebinars.map((webinar) => (
                <div
                  key={webinar.id}
                  className="p-6 rounded-2xl bg-gradient-to-b from-indigo-950/30 via-slate-900/90 to-[#070C1E] border border-indigo-500/30 flex flex-col justify-between hover:border-indigo-400 transition-all hover:shadow-xl hover:shadow-indigo-500/10 group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-bold ${webinar.badgeColor}`}>
                        {webinar.badge}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {webinar.duration}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-indigo-200 transition-colors mb-2.5 leading-snug">
                      {webinar.title}
                    </h3>

                    <p className="text-xs text-slate-300 leading-relaxed mb-4">
                      {webinar.description}
                    </p>

                    <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 mb-4 text-[11px]">
                      <span className="text-slate-400 block mb-0.5">Core Architecture:</span>
                      <span className="text-cyan-300 font-mono font-medium">{webinar.keyTakeaway}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold text-slate-200 block">{webinar.presenter}</span>
                      <span className="text-[10px] text-slate-400">{webinar.presenterRole}</span>
                    </div>

                    <a
                      href={SITE_CONFIG.getWhatsAppUrl(webinar.whatsappSubject)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-500/40 text-indigo-300 text-xs font-semibold transition-colors"
                    >
                      <Play className="w-3 h-3 fill-indigo-300" />
                      <span>Request Access</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 2: Articles & Case Studies Grid */}
        {activeTab !== 'webinars' && (
          <div>
            <div className="flex items-center justify-between pb-3 mb-6 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="p-1.5 rounded-lg bg-cyan-500/20 border border-cyan-500/30 text-cyan-400">
                  {activeTab === 'case-studies' ? (
                    <TrendingUp className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <FileText className="w-4 h-4 text-cyan-400" />
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">
                    {activeTab === 'case-studies'
                      ? 'Case Studies & ROI Audits'
                      : activeTab === 'blog'
                      ? 'Engineering Blog & Guides'
                      : 'Articles & Field Audits'}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {activeTab === 'case-studies'
                      ? 'Itemized financial models, inventory leakage math, and operational audits'
                      : 'Technical blueprints and real-world system deployments'}
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono text-cyan-400">{filteredArticles.length} Available</span>
            </div>

            {filteredArticles.length === 0 ? (
              <div className="p-12 text-center bg-slate-900/40 rounded-2xl border border-white/10">
                <p className="text-slate-400">No guides found matching your search. Try different keywords.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredArticles.map((article) => {
                  const isCaseStudy = caseStudySlugs.has(article.slug);
                  return (
                    <article
                      key={article.slug}
                      onClick={() => onSelectArticle(article.slug)}
                      className="group p-6 rounded-2xl bg-gradient-to-b from-[#0D1533]/80 to-[#070C1E]/90 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between cursor-pointer hover:shadow-xl hover:shadow-cyan-500/5 hover:-translate-y-1"
                    >
                      <div>
                        {/* Top metadata row */}
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className={`text-[11px] font-mono uppercase px-2.5 py-0.5 rounded border font-semibold ${
                            isCaseStudy 
                              ? 'bg-emerald-950 text-emerald-300 border-emerald-500/30' 
                              : 'bg-cyan-950 text-cyan-300 border border-cyan-500/30'
                          }`}>
                            {isCaseStudy ? 'CASE STUDY & ROI' : article.category}
                          </span>

                          <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                            {article.status}
                          </span>
                        </div>

                        {/* Article Title */}
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2.5 leading-snug">
                          {article.title}
                        </h3>

                        {/* Description */}
                        <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 mb-4 leading-relaxed">
                          {article.description}
                        </p>

                        {/* Keywords pills */}
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {article.targetKeywords.slice(0, 3).map((kw, i) => (
                            <span key={i} className="text-[10px] text-slate-400 bg-black/40 px-2 py-0.5 rounded border border-white/5">
                              #{kw}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Footer of Card */}
                      <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1 font-medium text-slate-300">
                            <User className="w-3.5 h-3.5 text-cyan-400" />
                            {article.author}
                          </span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {article.readingTime}
                          </span>
                        </div>

                        <span className="text-cyan-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          <span>{isCaseStudy ? 'Read Case Study' : 'Read Guide'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Bottom Direct Help Card */}
        <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-cyan-950/40 border border-cyan-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              Have questions about your tech stack or operations?
            </h3>
            <p className="text-sm text-slate-300">
              Speak directly with our engineering leads in Kathmandu or Delhi. Direct line via WhatsApp.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <a
              href={SITE_CONFIG.getWhatsAppUrl('Resources Hub Bottom')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-semibold text-xs flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us (+91 72092 16246)</span>
            </a>
            <button
              onClick={onBackToHome}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
            >
              <span>Explore Demos</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
