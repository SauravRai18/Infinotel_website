import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Search, 
  ArrowRight, 
  X, 
  Layers, 
  UtensilsCrossed, 
  BarChart3, 
  Radio, 
  BrainCircuit, 
  Globe, 
  ShieldCheck, 
  Terminal, 
  BookOpen, 
  FileText, 
  Sparkles, 
  Bell, 
  LogIn, 
  UserCheck, 
  Boxes, 
  Mic, 
  Zap, 
  Check,
  ExternalLink,
  Clock,
  Tag,
  ChevronRight
} from 'lucide-react';
import { SYSTEM_NODES } from '../../data/mockData';
import { SystemNode } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { SOLUTIONS_DATA, SolutionData } from '../../data/solutionsData';
import { BLOG_ARTICLES } from '../../data/blogArticles';
import { BlogArticle } from '../../types/blog';

export type SearchItemType = 'solution' | 'article' | 'command' | 'node' | 'doc';

export interface SearchResultItem {
  id: string;
  type: SearchItemType;
  category: 'Solutions' | 'Insights & Blog' | 'Navigation' | 'System Nodes' | 'Administrative' | 'Documentation';
  title: string;
  description: string;
  badge?: string;
  meta?: string;
  shortcut?: string;
  icon: React.ReactNode;
  action: () => void;
  // Raw payload for rich live preview
  solutionData?: SolutionData;
  articleData?: BlogArticle;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectNode?: (node: SystemNode) => void;
  onOpenConsole?: () => void;
  onOpenNotifications?: () => void;
  onOpenDiagnostics?: () => void;
  onQuickPosAction?: (action: 'add_momo' | 'settle_t1') => void;
  onReplayStartup?: () => void;
  onOpenSolution?: (slug: string) => void;
  onOpenArticle?: (slug: string) => void;
  onOpenInsights?: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectNode,
  onOpenConsole,
  onOpenNotifications,
  onOpenDiagnostics,
  onQuickPosAction,
  onReplayStartup,
  onOpenSolution,
  onOpenArticle,
  onOpenInsights
}) => {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'solutions' | 'insights' | 'commands'>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [docModalContent, setDocModalContent] = useState<{ title: string; content: string } | null>(null);
  
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const { openAuthModal, setDemoPersona, currentUser } = useAuth();

  // Scroll to section helper
  const scrollTo = (id: string) => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  const getSolutionIcon = (slug: string) => {
    switch (slug) {
      case 'restaurant-pos':
        return <UtensilsCrossed className="w-4 h-4 text-cyan-400" />;
      case 'voice-ai':
        return <Mic className="w-4 h-4 text-pink-400" />;
      case 'enterprise-erp':
        return <BarChart3 className="w-4 h-4 text-blue-400" />;
      case 'inventory-management':
        return <Boxes className="w-4 h-4 text-emerald-400" />;
      case 'business-automation':
        return <Zap className="w-4 h-4 text-amber-400" />;
      case 'web-mobile-apps':
        return <Globe className="w-4 h-4 text-indigo-400" />;
      default:
        return <Layers className="w-4 h-4 text-cyan-400" />;
    }
  };

  // Compile all search items
  const allItems: SearchResultItem[] = useMemo(() => {
    // 1. Solution Pages
    const solutionItems: SearchResultItem[] = Object.values(SOLUTIONS_DATA).map(sol => ({
      id: `sol-${sol.slug}`,
      type: 'solution',
      category: 'Solutions',
      title: sol.title,
      description: sol.subtitle || sol.heroTagline,
      badge: sol.category,
      meta: sol.statusBadge,
      icon: getSolutionIcon(sol.slug),
      solutionData: sol,
      action: () => {
        onClose();
        if (onOpenSolution) {
          onOpenSolution(sol.slug);
        } else {
          window.location.pathname = `/solutions/${sol.slug}`;
        }
      }
    }));

    // 2. Blog Posts / Insights
    const blogItems: SearchResultItem[] = BLOG_ARTICLES.map(art => ({
      id: `art-${art.slug}`,
      type: 'article',
      category: 'Insights & Blog',
      title: art.title,
      description: art.description,
      badge: art.category,
      meta: art.readingTime,
      icon: <BookOpen className="w-4 h-4 text-amber-400" />,
      articleData: art,
      action: () => {
        onClose();
        if (onOpenArticle) {
          onOpenArticle(art.slug);
        } else {
          window.location.pathname = `/insights/${art.slug}`;
        }
      }
    }));

    // 3. Navigation Shortcuts
    const navItems: SearchResultItem[] = [
      {
        id: 'nav-pos',
        type: 'command',
        category: 'Navigation',
        title: 'Restaurant OS & Table POS (Section)',
        description: 'Dining floor plan, real-time ticket billing & kitchen KDS',
        shortcut: 'G P',
        icon: <UtensilsCrossed className="w-4 h-4 text-cyan-400" />,
        action: () => scrollTo('restaurant-pos')
      },
      {
        id: 'nav-insights-hub',
        type: 'command',
        category: 'Navigation',
        title: 'Insights & Editorial Knowledge Base',
        description: 'Browse all engineering breakdowns and practical implementation guides',
        shortcut: 'G I',
        icon: <BookOpen className="w-4 h-4 text-cyan-400" />,
        action: () => {
          onClose();
          if (onOpenInsights) onOpenInsights();
          else window.location.pathname = '/insights';
        }
      },
      {
        id: 'nav-analytics',
        type: 'command',
        category: 'Navigation',
        title: 'Enterprise Analytics Telemetry',
        description: 'Gross volume, active terminals & cross-border sync metrics',
        shortcut: 'G A',
        icon: <BarChart3 className="w-4 h-4 text-blue-400" />,
        action: () => scrollTo('analytics')
      },
      {
        id: 'nav-talks',
        type: 'command',
        category: 'Navigation',
        title: 'Everything Talks Event Mesh',
        description: 'Live sub-millisecond event bus & packet inspector',
        shortcut: 'G T',
        icon: <Radio className="w-4 h-4 text-purple-400" />,
        action: () => scrollTo('everything-talks')
      },
      {
        id: 'nav-contact',
        type: 'command',
        category: 'Navigation',
        title: 'Contact Engineering / Request Brief',
        description: 'Direct contact form and WhatsApp consultation with Infinotel',
        shortcut: 'G C',
        icon: <ArrowRight className="w-4 h-4 text-cyan-400" />,
        action: () => scrollTo('contact')
      }
    ];

    // 4. Administrative & Quick Actions
    const adminItems: SearchResultItem[] = [
      {
        id: 'admin-console',
        type: 'command',
        category: 'Administrative',
        title: 'Infinotel Cloud Console',
        description: 'Manage billing ledger, enterprise subscriptions & API tokens',
        shortcut: '⌘ O',
        icon: <ShieldCheck className="w-4 h-4 text-cyan-400" />,
        action: () => {
          onClose();
          if (onOpenConsole) onOpenConsole();
        }
      },
      {
        id: 'admin-auth',
        type: 'command',
        category: 'Administrative',
        title: currentUser ? `User Session: ${currentUser.email}` : 'Sign In / Register (Firebase Auth)',
        description: currentUser ? 'Manage authenticated account or sign out' : 'One-click Google or Email login with Firebase backend',
        shortcut: '⌘ L',
        icon: currentUser ? <UserCheck className="w-4 h-4 text-emerald-400" /> : <LogIn className="w-4 h-4 text-cyan-400" />,
        action: () => {
          onClose();
          if (currentUser) {
            if (onOpenConsole) onOpenConsole();
          } else {
            openAuthModal('signin');
          }
        }
      },
      {
        id: 'admin-pos-momo',
        type: 'command',
        category: 'Administrative',
        title: 'POS: Order Truffle Momo (Auto-Deduct Stock)',
        description: 'Adds item and triggers real-time momo recipe ingredient deduction',
        shortcut: 'P 1',
        icon: <Zap className="w-4 h-4 text-amber-400" />,
        action: () => {
          onClose();
          scrollTo('restaurant-pos');
          if (onQuickPosAction) onQuickPosAction('add_momo');
        }
      },
      {
        id: 'admin-pos-settle',
        type: 'command',
        category: 'Administrative',
        title: 'POS: Settle & Bill Active Table',
        description: 'Processes settlement, updates ledger and issues live event',
        shortcut: 'P S',
        icon: <Check className="w-4 h-4 text-emerald-400" />,
        action: () => {
          onClose();
          scrollTo('restaurant-pos');
          if (onQuickPosAction) onQuickPosAction('settle_t1');
        }
      },
      {
        id: 'admin-diagnostics',
        type: 'command',
        category: 'Administrative',
        title: 'Launch Kernel Diagnostics HUD',
        description: 'Internal developer telemetry and mesh peer monitor (Easter Egg)',
        shortcut: 'S',
        icon: <Terminal className="w-4 h-4 text-cyan-400" />,
        action: () => {
          onClose();
          if (onOpenDiagnostics) onOpenDiagnostics();
        }
      }
    ];

    // 5. System Nodes
    const nodeItems: SearchResultItem[] = SYSTEM_NODES.map(node => ({
      id: `node-${node.id}`,
      type: 'node',
      category: 'System Nodes',
      title: `Inspect: ${node.name}`,
      description: `${node.tagline} · ${node.category}`,
      icon: <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: node.color }} />,
      action: () => {
        onClose();
        if (onSelectNode) onSelectNode(node);
      }
    }));

    // 6. Technical Specifications
    const docItems: SearchResultItem[] = [
      {
        id: 'doc-gst-vat',
        type: 'doc',
        category: 'Documentation',
        title: 'Spec: Dual-Currency GST & VAT Synchronization',
        description: 'Technical architecture for simultaneous INR ₹ and NPR रू tax reconciliation',
        icon: <FileText className="w-4 h-4 text-blue-400" />,
        action: () => {
          setDocModalContent({
            title: 'Dual-Currency GST & VAT Synchronization Spec',
            content: 'Infinotel’s Enterprise Ledger engine runs continuous dual-posting for cross-border operations between India and Nepal. Indian branches calculate CGST/SGST/IGST according to GSTN specifications with auto-generated IRN e-invoicing. Nepal branches simultaneously generate certified Inland Revenue Department (IRD) billing sequences in NPR रू with standard 13% VAT and optional 10% service charge. Bank settlement feeds from Razorpay (India) and Khalti/eSewa (Nepal) are reconciled at 00:00 midnight with zero variance.'
          });
        }
      },
      {
        id: 'doc-latency-bus',
        type: 'doc',
        category: 'Documentation',
        title: 'Spec: Sub-Millisecond Neural Highway Protocol',
        description: 'Deterministic event mesh for POS, KDS, inventory and accounting',
        icon: <FileText className="w-4 h-4 text-purple-400" />,
        action: () => {
          setDocModalContent({
            title: 'Sub-Millisecond Neural Highway Protocol Spec',
            content: 'The Infinotel event mesh leverages multiplexed gRPC streams over QUIC with local edge fallback buffers. When a dining table ticket is settled or updated at the terminal, the emitter publishes an immutable protobuf event. Inventory Intelligence intercepts the event within 4ms, calculates BOM (Bill of Materials) recipe depletion, and adjusts raw stock counts in-memory before persisting to distributed storage. If regional connectivity drops, the terminal switches to an offline CRDT store, re-synchronizing with zero conflict upon uplink restoration.'
          });
        }
      }
    ];

    return [...solutionItems, ...blogItems, ...navItems, ...adminItems, ...nodeItems, ...docItems];
  }, [currentUser, onOpenSolution, onOpenArticle, onOpenInsights, onOpenConsole, onQuickPosAction, onOpenDiagnostics, onSelectNode]);

  // Deep search matching across titles, descriptions, categories, tech tags, keywords & content
  const filteredItems = useMemo(() => {
    const q = query.toLowerCase().trim();

    return allItems.filter(item => {
      // Type filter
      if (activeFilter === 'solutions' && item.type !== 'solution') return false;
      if (activeFilter === 'insights' && item.type !== 'article') return false;
      if (activeFilter === 'commands' && (item.type === 'solution' || item.type === 'article')) return false;

      if (!q) return true;

      // Base fields
      if (item.title.toLowerCase().includes(q)) return true;
      if (item.description.toLowerCase().includes(q)) return true;
      if (item.category.toLowerCase().includes(q)) return true;
      if (item.badge && item.badge.toLowerCase().includes(q)) return true;
      if (item.shortcut && item.shortcut.toLowerCase().includes(q)) return true;

      // Solution specific content matches
      if (item.solutionData) {
        const sol = item.solutionData;
        if (sol.techTags.some(t => t.toLowerCase().includes(q))) return true;
        if (sol.targetKeywords.some(k => k.toLowerCase().includes(q))) return true;
        if (sol.features.some(f => f.title.toLowerCase().includes(q) || f.description.toLowerCase().includes(q))) return true;
        if (sol.problemAnalysis.points.some(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))) return true;
      }

      // Blog article specific content matches
      if (item.articleData) {
        const art = item.articleData;
        if (art.targetKeywords.some(k => k.toLowerCase().includes(q))) return true;
        if (art.tableOfContents.some(t => t.title.toLowerCase().includes(q))) return true;
        if (art.content.toLowerCase().includes(q)) return true;
      }

      return false;
    });
  }, [allItems, query, activeFilter]);

  // Group items by category
  const categoriesOrder: Array<SearchResultItem['category']> = [
    'Solutions',
    'Insights & Blog',
    'Navigation',
    'Administrative',
    'System Nodes',
    'Documentation'
  ];

  const grouped = useMemo(() => {
    return categoriesOrder.map(cat => ({
      category: cat,
      items: filteredItems.filter(c => c.category === cat)
    })).filter(g => g.items.length > 0);
  }, [filteredItems]);

  // Flattened items for keyboard indexing
  const flatItems = useMemo(() => grouped.flatMap(g => g.items), [grouped]);

  // Active highlighted item for live preview
  const activeItem = flatItems[selectedIndex] || flatItems[0] || null;

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    setSelectedIndex(0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (docModalContent) {
          setDocModalContent(null);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % (flatItems.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + flatItems.length) % (flatItems.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const selected = flatItems[selectedIndex];
        if (selected) {
          selected.action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, flatItems, selectedIndex, docModalContent, onClose]);

  // Focus input automatically
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  // Scroll selected item into view
  useEffect(() => {
    const selectedEl = document.getElementById(`cmd-item-${selectedIndex}`);
    if (selectedEl) {
      selectedEl.scrollIntoView({ block: 'nearest' });
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Infinotel Command & Search Palette"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-[#090C15] border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-slate-100"
        onClick={e => e.stopPropagation()}
      >
        {/* Search Bar Input & Filter Tabs */}
        <div className="border-b border-white/[0.08] bg-slate-900/80 p-3 sm:p-4 space-y-2.5">
          <div className="flex items-center">
            <Search className="w-5 h-5 text-cyan-400 shrink-0 mr-3" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              placeholder="Search /solutions, /insights blog, specs, or commands (e.g. POS, Voice, Momo, VAT, Khalti)..."
              className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-slate-500 focus:outline-none font-sans"
            />
            {query ? (
              <button
                onClick={() => {
                  setQuery('');
                  setSelectedIndex(0);
                }}
                className="p-1 text-slate-400 hover:text-white rounded ml-2"
                title="Clear query"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <span className="text-[10px] font-mono text-slate-400 bg-black/50 px-2 py-0.5 rounded border border-white/10 shrink-0 ml-2">
                ESC
              </span>
            )}
          </div>

          {/* Quick Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-1 no-scrollbar text-xs">
            <button
              onClick={() => { setActiveFilter('all'); setSelectedIndex(0); }}
              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-all cursor-pointer ${
                activeFilter === 'all' 
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              All Results ({allItems.length})
            </button>
            <button
              onClick={() => { setActiveFilter('solutions'); setSelectedIndex(0); }}
              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-all cursor-pointer ${
                activeFilter === 'solutions' 
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Solutions ({Object.keys(SOLUTIONS_DATA).length})
            </button>
            <button
              onClick={() => { setActiveFilter('insights'); setSelectedIndex(0); }}
              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-all cursor-pointer ${
                activeFilter === 'insights' 
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Insights ({BLOG_ARTICLES.length})
            </button>
            <button
              onClick={() => { setActiveFilter('commands'); setSelectedIndex(0); }}
              className={`px-2.5 py-1 rounded-lg font-mono text-[11px] transition-all cursor-pointer ${
                activeFilter === 'commands' 
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              Commands & Specs
            </button>
          </div>
        </div>

        {/* 2-Pane Content Area: Search List + Live Preview Panel */}
        <div className="flex-1 flex overflow-hidden min-h-[350px]">
          {/* Left Column: Grouped Search Results */}
          <div ref={listRef} className="w-full md:w-7/12 overflow-y-auto p-2.5 space-y-4 border-r border-white/[0.08]">
            {flatItems.length === 0 ? (
              <div className="py-16 text-center text-slate-400 space-y-2">
                <Search className="w-8 h-8 text-slate-600 mx-auto stroke-1" />
                <div className="font-semibold text-sm text-slate-300">No results found for &ldquo;{query}&rdquo;</div>
                <div className="text-xs text-slate-500 max-w-xs mx-auto">
                  Try searching for keywords like &ldquo;POS&rdquo;, &ldquo;Voice AI&rdquo;, &ldquo;Momo&rdquo;, &ldquo;Offline&rdquo;, or &ldquo;VAT&rdquo;
                </div>
              </div>
            ) : (
              grouped.map(group => (
                <div key={group.category} className="space-y-1">
                  <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-cyan-400/90 font-bold flex items-center justify-between">
                    <span>{group.category}</span>
                    <span className="text-slate-500 text-[9px]">{group.items.length}</span>
                  </div>

                  {group.items.map(item => {
                    const globalIdx = flatItems.findIndex(f => f.id === item.id);
                    const isSelected = globalIdx === selectedIndex;

                    return (
                      <div
                        key={item.id}
                        id={`cmd-item-${globalIdx}`}
                        onClick={() => item.action()}
                        onMouseEnter={() => setSelectedIndex(globalIdx)}
                        className={`px-3 py-2.5 rounded-xl cursor-pointer transition-all flex items-center justify-between text-xs group ${
                          isSelected
                            ? 'bg-slate-800 text-white border border-cyan-500/50 shadow-md shadow-cyan-950/50'
                            : 'text-slate-300 hover:bg-slate-800/50 border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0 pr-2">
                          <div className={`p-2 rounded-lg bg-black/50 border shrink-0 transition-colors ${
                            isSelected ? 'border-cyan-500/40 text-cyan-300' : 'border-white/5 text-slate-400'
                          }`}>
                            {item.icon}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 truncate">
                              <span className={`font-bold truncate ${isSelected ? 'text-cyan-200' : 'text-slate-100'}`}>
                                {item.title}
                              </span>
                              {item.badge && (
                                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-950/80 text-cyan-400 border border-cyan-500/20 shrink-0">
                                  {item.badge}
                                </span>
                              )}
                            </div>
                            <div className="text-[11px] text-slate-400 truncate mt-0.5">
                              {item.description}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 ml-2">
                          {item.meta && (
                            <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">
                              {item.meta}
                            </span>
                          )}
                          {item.shortcut && (
                            <span className="text-[10px] font-mono text-slate-400 px-1.5 py-0.5 rounded bg-black/50 border border-white/10">
                              {item.shortcut}
                            </span>
                          )}
                          <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'translate-x-0.5 text-cyan-400' : 'opacity-0'}`} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))
            )}
          </div>

          {/* Right Column: Live Preview Panel */}
          <div className="hidden md:flex md:w-5/12 flex-col bg-[#070A14] p-5 overflow-y-auto">
            {activeItem ? (
              <div className="space-y-4 animate-in fade-in duration-150">
                {/* Preview Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-bold">
                      {activeItem.category}
                    </span>
                    {activeItem.badge && (
                      <span className="text-[10px] font-mono text-slate-400">
                        {activeItem.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    LIVE PREVIEW
                  </span>
                </div>

                {/* Solution Preview Details */}
                {activeItem.type === 'solution' && activeItem.solutionData && (
                  <div className="space-y-3.5">
                    <div>
                      <h3 className="text-base font-extrabold text-white leading-snug">
                        {activeItem.solutionData.title}
                      </h3>
                      <p className="text-xs text-cyan-400 font-medium mt-1">
                        {activeItem.solutionData.subtitle}
                      </p>
                      <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                        {activeItem.solutionData.heroTagline}
                      </p>
                    </div>

                    {/* Tech Tags */}
                    <div>
                      <div className="text-[10px] font-mono uppercase text-slate-400 mb-1.5 flex items-center gap-1">
                        <Tag className="w-3 h-3 text-cyan-400" />
                        <span>Core Architecture Stack</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {activeItem.solutionData.techTags.map((tag, i) => (
                          <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-white/10 text-slate-300">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Highlighted Feature Points */}
                    <div>
                      <div className="text-[10px] font-mono uppercase text-slate-400 mb-1.5">Key Capabilities</div>
                      <div className="space-y-1.5">
                        {activeItem.solutionData.features.slice(0, 3).map((feat, i) => (
                          <div key={i} className="text-xs bg-slate-900/60 p-2 rounded-lg border border-white/5">
                            <span className="font-semibold text-white">{feat.title}: </span>
                            <span className="text-slate-300">{feat.description}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => activeItem.action()}
                      className="w-full mt-2 py-2 px-3 rounded-xl bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] hover:from-[#1560d0] hover:to-[#0995d6] text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-500/20"
                    >
                      <span>Open Solution Page</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Insight Blog Preview Details */}
                {activeItem.type === 'article' && activeItem.articleData && (
                  <div className="space-y-3.5">
                    <div>
                      <div className="flex items-center gap-2 text-[10px] font-mono text-amber-400/90 mb-1">
                        <Clock className="w-3 h-3" />
                        <span>{activeItem.articleData.readingTime}</span>
                        <span>·</span>
                        <span>{activeItem.articleData.date}</span>
                      </div>
                      <h3 className="text-base font-extrabold text-white leading-snug">
                        {activeItem.articleData.title}
                      </h3>
                      <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                        {activeItem.articleData.description}
                      </p>
                    </div>

                    {/* Table of contents preview */}
                    <div>
                      <div className="text-[10px] font-mono uppercase text-slate-400 mb-1.5">Article Breakdown</div>
                      <div className="space-y-1">
                        {activeItem.articleData.tableOfContents.slice(0, 4).map((toc) => (
                          <div key={toc.id} className="text-[11px] text-slate-300 flex items-center gap-1.5">
                            <ChevronRight className="w-3 h-3 text-amber-400 shrink-0" />
                            <span className="truncate">{toc.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Author Byline */}
                    <div className="text-[11px] text-slate-400 pt-1 border-t border-white/5">
                      By <span className="font-semibold text-slate-200">{activeItem.articleData.author}</span> · {activeItem.articleData.authorRole}
                    </div>

                    <button
                      onClick={() => activeItem.action()}
                      className="w-full mt-2 py-2 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <span>Read Full Insight Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Standard Command or System Node Preview */}
                {(activeItem.type === 'command' || activeItem.type === 'node' || activeItem.type === 'doc') && (
                  <div className="space-y-3.5">
                    <div className="p-3 rounded-xl bg-slate-900/60 border border-white/10 flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-black/60 border border-white/10 text-cyan-400">
                        {activeItem.icon}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-white">{activeItem.title}</h3>
                        <p className="text-xs text-slate-300 mt-1">{activeItem.description}</p>
                      </div>
                    </div>

                    {activeItem.shortcut && (
                      <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5 text-xs text-slate-300 flex items-center justify-between">
                        <span>Keyboard Shortcut:</span>
                        <kbd className="px-2 py-1 rounded bg-black/60 border border-white/15 font-mono text-[11px] text-cyan-300">
                          {activeItem.shortcut}
                        </kbd>
                      </div>
                    )}

                    <button
                      onClick={() => activeItem.action()}
                      className="w-full mt-3 py-2 px-3 rounded-xl bg-cyan-500 text-[#07080D] font-bold text-xs hover:bg-cyan-400 flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <span>Execute Action</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-500">
                Select an item to view preview
              </div>
            )}
          </div>
        </div>

        {/* Bottom Status / Keyboard Navigation Hints Bar */}
        <div className="px-4 py-2.5 border-t border-white/[0.08] bg-slate-950/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-black/50 border border-white/10 text-[10px]">↑</kbd>
              <kbd className="px-1.5 py-0.5 rounded bg-black/50 border border-white/10 text-[10px]">↓</kbd>
              <span className="ml-1 text-[10px]">navigate</span>
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded bg-black/50 border border-white/10 text-[10px]">↵</kbd>
              <span className="ml-1 text-[10px]">open</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-cyan-400 text-[10px]">
            <Sparkles className="w-3 h-3" />
            <span className="hidden sm:inline">RETRIEVING FROM /SOLUTIONS & /INSIGHTS</span>
            <span className="sm:hidden">SEARCH</span>
          </div>
        </div>
      </div>

      {/* Embedded Technical Specification Modal Preview */}
      {docModalContent && (
        <div 
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in"
          onClick={() => setDocModalContent(null)}
        >
          <div 
            className="w-full max-w-xl bg-[#090C15] border border-cyan-500/30 rounded-2xl p-6 shadow-2xl space-y-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>{docModalContent.title}</span>
              </div>
              <button
                onClick={() => setDocModalContent(null)}
                className="p-1 text-slate-400 hover:text-white rounded hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {docModalContent.content}
            </p>

            <div className="pt-3 border-t border-white/10 flex justify-end">
              <button
                onClick={() => setDocModalContent(null)}
                className="px-4 py-2 rounded-lg bg-cyan-500 text-[#07080D] font-bold text-xs hover:bg-cyan-400 transition-colors"
              >
                Close Spec
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
