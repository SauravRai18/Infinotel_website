import React, { useState } from 'react';
import { BLOG_ARTICLES } from '../../data/blogArticles';
import { BlogArticle } from '../../types/blog';
import { useSEO } from '../../utils/generateMetadata';
import { 
  Search, 
  Calendar, 
  Clock, 
  User, 
  ArrowRight, 
  BookOpen, 
  Tag, 
  Sparkles,
  ArrowLeft,
  MessageCircle,
  AlertCircle
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

interface InsightsListingProps {
  onSelectArticle: (slug: string) => void;
  onBackToHome: () => void;
}

export const InsightsListing: React.FC<InsightsListingProps> = ({ 
  onSelectArticle, 
  onBackToHome 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Inject structured SEO data for Insights Listing
  useSEO({
    title: 'Insights & Technical Guides | Infinotel Private Limited',
    description: 'Engineering insights, POS guides for Nepal & India, Voice AI realities, and practical inventory control for growing businesses.',
    path: '/insights',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Insights', url: '/insights' }
    ]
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

  const filteredArticles = BLOG_ARTICLES.filter(article => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch = 
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.targetKeywords.some(kw => kw.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#070C1E] text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Navigation Breadcrumb / Back button */}
        <div className="flex items-center justify-between pb-8 mb-8 border-b border-white/10">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer group transition-colors"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Infinotel Home</span>
          </button>

          <span className="text-xs font-mono px-2.5 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>6 Editorial Drafts [REVIEW BEFORE PUBLISHING]</span>
          </span>
        </div>

        {/* Hero Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Engineering & Operational Insights</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            Pragmatic guides for operators who build to last.
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Honest architectural breakdowns, local POS realities for Nepal & India, cutting through the Voice AI hype, and raw inventory economics. Written by engineers, not marketing agencies.
          </p>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="mb-10 space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search guides by keyword (e.g. Nepal POS, Voice AI, eSewa, Inventory, Par Levels)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-slate-900/90 border border-white/10 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm transition-all"
            />
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap gap-2 pt-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-white/10 hover:border-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Article Cards Grid */}
        {filteredArticles.length === 0 ? (
          <div className="p-12 text-center bg-slate-900/40 rounded-2xl border border-white/10">
            <p className="text-slate-400">No guides found matching your search. Try different keywords.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                onClick={() => onSelectArticle(article.slug)}
                className="group p-6 rounded-2xl bg-gradient-to-b from-[#0D1533]/80 to-[#070C1E]/90 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between cursor-pointer hover:shadow-xl hover:shadow-cyan-500/5 hover:-translate-y-1"
              >
                <div>
                  {/* Top metadata row */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono uppercase px-2.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-semibold">
                      {article.category}
                    </span>

                    <span className="text-[10px] font-mono text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                      {article.status}
                    </span>
                  </div>

                  {/* Article Title */}
                  <h2 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2.5 leading-snug">
                    {article.title}
                  </h2>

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
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA Card */}
        <div className="mt-16 p-8 rounded-2xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-cyan-950/40 border border-cyan-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              Have questions about your tech stack?
            </h3>
            <p className="text-sm text-slate-300">
              Speak directly with Saurav and our engineering team in Kathmandu or Delhi. No sales reps.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href={SITE_CONFIG.getWhatsAppUrl('Insights Page Bottom')}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-semibold text-xs flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Direct WhatsApp</span>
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
