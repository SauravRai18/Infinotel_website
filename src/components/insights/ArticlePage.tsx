import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { BlogArticle } from '../../types/blog';
import { useSEO } from '../../utils/generateMetadata';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  User, 
  Share2, 
  Check, 
  MessageCircle, 
  ArrowRight, 
  AlertCircle, 
  Sparkles,
  ExternalLink,
  ChevronRight,
  List
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

interface ArticlePageProps {
  article: BlogArticle;
  onBackToInsights: () => void;
  onNavigateHome: (targetAnchor?: string) => void;
}

export const ArticlePage: React.FC<ArticlePageProps> = ({
  article,
  onBackToInsights,
  onNavigateHome
}) => {
  const [copied, setCopied] = useState(false);
  const [activeHeading, setActiveHeading] = useState<string>('');

  // SEO & Structured Data Injection
  useSEO({
    title: `${article.title} | Infinotel Insights`,
    description: article.description,
    path: `/insights/${article.slug}`,
    keywords: article.targetKeywords,
    article: {
      headline: article.title,
      description: article.description,
      authorName: article.author,
      datePublished: article.date,
      dateModified: article.date
    },
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Insights', url: '/insights' },
      { name: article.title, url: `/insights/${article.slug}` }
    ]
  });

  // Track active heading on scroll
  useEffect(() => {
    const handleScroll = () => {
      const headings = article.tableOfContents.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = headings.length - 1; i >= 0; i--) {
        const heading = headings[i];
        if (heading && heading.offsetTop <= scrollPosition) {
          setActiveHeading(article.tableOfContents[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.tableOfContents]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleScrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRelatedSolutionClick = () => {
    onNavigateHome(article.relatedSolution.path);
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#070C1E] text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Navigation Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-slate-400 mb-8 pb-4 border-b border-white/10 overflow-x-auto" aria-label="Breadcrumb">
          <button 
            onClick={() => onNavigateHome()} 
            className="hover:text-cyan-400 cursor-pointer transition-colors"
          >
            Home
          </button>
          <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
          <button 
            onClick={onBackToInsights} 
            className="hover:text-cyan-400 cursor-pointer transition-colors"
          >
            Insights
          </button>
          <ChevronRight className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="text-cyan-400 font-semibold truncate max-w-[240px] sm:max-w-md">
            {article.title}
          </span>
        </nav>

        {/* Back Button */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBackToInsights}
            className="inline-flex items-center gap-2 text-sm text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer group transition-colors"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>All Insights</span>
          </button>

          {/* Draft Notice */}
          <span className="text-xs font-mono px-3 py-1 rounded bg-amber-500/10 text-amber-300 border border-amber-500/25 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>{article.status}</span>
          </span>
        </div>

        {/* Article Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 border border-cyan-500/30 font-semibold">
              {article.category}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
            {article.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-6 font-normal">
            {article.description}
          </p>

          {/* Author, Date & Reading Time Row */}
          <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#1A73F5] to-cyan-400 flex items-center justify-center text-slate-950 font-black text-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-white flex items-center gap-1.5">
                  <span>{article.author}</span>
                  <span className="text-[10px] font-mono text-cyan-400 font-normal px-1.5 py-0.2 rounded bg-cyan-950/60 border border-cyan-500/20">
                    Author
                  </span>
                </div>
                <div className="text-xs text-slate-400">
                  {article.authorRole || 'Systems Engineering Team'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {article.date}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readingTime}
              </span>
              <span>·</span>
              <button
                onClick={handleShare}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors flex items-center gap-1"
                title="Copy share link"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
                <span className="text-[11px]">{copied ? 'Copied' : 'Share'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Table of Contents Accordion / Card */}
        {article.tableOfContents.length > 0 && (
          <div className="mb-10 p-5 rounded-xl bg-[#0A1128] border border-cyan-500/20">
            <div className="flex items-center gap-2 mb-3 text-cyan-400 font-mono text-xs uppercase tracking-wider font-bold">
              <List className="w-4 h-4" />
              <span>Table of Contents</span>
            </div>
            <ul className="space-y-1.5 text-sm">
              {article.tableOfContents.map((toc) => (
                <li key={toc.id}>
                  <button
                    onClick={() => handleScrollToHeading(toc.id)}
                    className={`text-left transition-colors cursor-pointer block py-0.5 hover:text-cyan-300 ${
                      activeHeading === toc.id ? 'text-cyan-400 font-semibold' : 'text-slate-300'
                    }`}
                  >
                    {toc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Markdown Content Area */}
        <div className="prose prose-invert prose-cyan max-w-none overflow-hidden prose-headings:scroll-mt-32 prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-white/10 prose-p:text-slate-300 prose-p:leading-relaxed prose-li:text-slate-300 prose-strong:text-white prose-table:text-sm prose-th:bg-slate-900 prose-th:p-3 prose-td:p-3 prose-td:border-b prose-td:border-white/10">
          <ReactMarkdown
            components={{
              table: ({ children }) => (
                <div className="w-full overflow-x-auto my-6">
                  <table className="w-full">{children}</table>
                </div>
              ),
              pre: ({ children }) => (
                <div className="w-full overflow-x-auto my-4">
                  <pre>{children}</pre>
                </div>
              ),
            }}
          >
            {article.content}
          </ReactMarkdown>
        </div>

        {/* Related Solution Promo Card */}
        <div className="my-12 p-6 rounded-2xl bg-gradient-to-r from-blue-950/60 to-cyan-950/50 border border-cyan-500/40 shadow-xl shadow-cyan-500/5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[11px] font-mono uppercase px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
              RELATED ARCHITECTURE
            </span>
            <span className="text-xs text-slate-400">Interactive Demo Available</span>
          </div>

          <h3 className="text-xl font-bold text-white mb-2">
            {article.relatedSolution.title}
          </h3>

          <p className="text-sm text-slate-300 mb-4 leading-relaxed">
            {article.relatedSolution.description}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleRelatedSolutionClick}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-blue-500/20 active:scale-95 transition-all cursor-pointer"
            >
              <span>Explore Solution Architecture</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href={SITE_CONFIG.getDemoRequestWhatsAppUrl(article.relatedSolution.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-semibold text-xs flex items-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Request WhatsApp Walkthrough</span>
            </a>
          </div>
        </div>

        {/* Author Bio Box */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center gap-5 my-10">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#1A73F5] to-cyan-400 flex items-center justify-center text-slate-950 font-black text-xl flex-shrink-0 shadow-lg">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-base font-bold text-white mb-1">
              About Infinotel Engineering
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
              Systems engineering team at Infinotel Private Limited. Designing low-latency distributed systems, bilingual Voice AI phone agents, and offline POS networks for businesses across India and Nepal.
            </p>
            <div className="flex items-center gap-4 text-xs font-semibold text-cyan-400">
              <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="hover:underline">
                {SITE_CONFIG.contactEmail}
              </a>
              <span>·</span>
              <a href={SITE_CONFIG.getWhatsAppUrl('Author Bio')} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">
                Direct WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Next / Previous Article Navigation */}
        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onBackToInsights}
            className="text-sm text-slate-400 hover:text-white font-medium flex items-center gap-2 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </button>

          <a
            href={SITE_CONFIG.getWhatsAppUrl(`Article: ${article.slug}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Discuss this article on WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
};
