import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Logo } from './Logo';
import { ThemeSwitcher } from './ThemeSwitcher';
import { 
  Menu, 
  X, 
  Search,
  ArrowRight, 
  MessageCircle, 
  ChevronDown, 
  UtensilsCrossed, 
  Boxes, 
  FileSpreadsheet, 
  PhoneCall, 
  Cpu, 
  Smartphone,
  Play,
  Sparkles,
  BookOpen,
  Video,
  FileText,
  TrendingUp,
  Layers
} from 'lucide-react';
import { SITE_CONFIG, whatsappNumber } from '../../config/siteConfig';
import { DEMOS_CONFIG } from '../../data/demosConfig';
import { blogData, webinarData, caseStudyData } from '../../data/resourcesData';
import { SITE_WIDE_FAQ_PAGE_SCHEMA } from '../../data/faqData';

interface HeaderProps {
  onEasterEgg?: () => void;
  onSelectDemo?: (demoId: string) => void;
  onOpenInsights?: (tab?: 'all' | 'blog' | 'case-studies' | 'webinars') => void;
  onOpenSolution?: (slug: string) => void;
  onOpenArticle?: (slug: string) => void;
  onOpenCommandPalette?: () => void;
}

const dropdownContainerVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 10, 
    scale: 0.98 
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: {
      duration: 0.22,
      ease: [0.16, 1, 0.3, 1] as const,
      staggerChildren: 0.03,
      delayChildren: 0.02
    }
  },
  exit: { 
    opacity: 0, 
    y: 8, 
    scale: 0.98,
    transition: { 
      duration: 0.16, 
      ease: [0.4, 0, 0.2, 1] as const 
    }
  }
};

const dropdownItemVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 10,
    scale: 0.98
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      duration: 0.22, 
      ease: [0.16, 1, 0.3, 1] as const 
    }
  }
};

export const Header: React.FC<HeaderProps> = ({ 
  onEasterEgg, 
  onSelectDemo, 
  onOpenInsights,
  onOpenSolution,
  onOpenArticle,
  onOpenCommandPalette 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Desktop dropdown states
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const [resourcesDropdownOpen, setResourcesDropdownOpen] = useState(false);
  
  // Mobile accordion states
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const productsTriggerRef = useRef<HTMLDivElement>(null);
  const productsDropdownRef = useRef<HTMLDivElement>(null);
  const resourcesTriggerRef = useRef<HTMLDivElement>(null);
  const resourcesDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        productsTriggerRef.current && 
        !productsTriggerRef.current.contains(target) &&
        productsDropdownRef.current && 
        !productsDropdownRef.current.contains(target)
      ) {
        setProductsDropdownOpen(false);
      }
      if (
        resourcesTriggerRef.current && 
        !resourcesTriggerRef.current.contains(target) &&
        resourcesDropdownRef.current && 
        !resourcesDropdownRef.current.contains(target)
      ) {
        setResourcesDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProductsDropdownOpen(false);
        setResourcesDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (dropdownTimeoutRef.current) {
        clearTimeout(dropdownTimeoutRef.current);
      }
    };
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Site-wide FAQPage Schema.org structured data injection for Google Search rich results
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const SCRIPT_ID = 'infinotel-faqpage-jsonld';
    let scriptEl = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = SCRIPT_ID;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(SITE_WIDE_FAQ_PAGE_SCHEMA, null, 2);
  }, []);

  // Hover handlers for Products & Solutions
  const handleMouseEnterProducts = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setResourcesDropdownOpen(false);
    setProductsDropdownOpen(true);
  };

  const handleMouseLeaveProducts = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    dropdownTimeoutRef.current = setTimeout(() => {
      setProductsDropdownOpen(false);
    }, 280);
  };

  // Hover handlers for Resources
  const handleMouseEnterResources = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setProductsDropdownOpen(false);
    setResourcesDropdownOpen(true);
  };

  const handleMouseLeaveResources = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    dropdownTimeoutRef.current = setTimeout(() => {
      setResourcesDropdownOpen(false);
    }, 280);
  };

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
    setResourcesDropdownOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const demoIdToSlug: Record<string, string> = {
    'restaurant-pos': 'restaurant-pos',
    'voice-ai': 'voice-ai',
    'inventory-intel': 'inventory-management',
    'enterprise-erp': 'enterprise-erp',
    'omni-automation': 'business-automation',
    'web-mobile-apps': 'web-mobile-apps'
  };

  const handleProductSelect = (demoId: string) => {
    setProductsDropdownOpen(false);
    setMobileMenuOpen(false);
    const slug = demoIdToSlug[demoId] || demoId;
    if (onOpenSolution) {
      onOpenSolution(slug);
    } else if (onSelectDemo) {
      onSelectDemo(demoId);
    } else {
      const target = document.querySelector('#services');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleArticleClick = (slug: string) => {
    setResourcesDropdownOpen(false);
    setMobileMenuOpen(false);
    if (onOpenArticle) {
      onOpenArticle(slug);
    } else if (onOpenInsights) {
      onOpenInsights();
    } else {
      window.location.hash = `#insights/${slug}`;
    }
  };

  const handleOpenResourcesHub = (tab: 'all' | 'blog' | 'case-studies' | 'webinars' = 'all') => {
    setResourcesDropdownOpen(false);
    setMobileMenuOpen(false);
    if (onOpenInsights) {
      onOpenInsights(tab);
    } else {
      window.location.hash = tab === 'all' ? '#insights' : `#insights/${tab}`;
    }
  };

  // Icon mapping for each product
  const getProductIcon = (id: string) => {
    switch (id) {
      case 'restaurant-pos':
        return <UtensilsCrossed className="w-5 h-5 text-cyan-400" />;
      case 'voice-ai':
        return <PhoneCall className="w-5 h-5 text-pink-400" />;
      case 'inventory-intel':
        return <Boxes className="w-5 h-5 text-blue-400" />;
      case 'enterprise-erp':
        return <FileSpreadsheet className="w-5 h-5 text-purple-400" />;
      case 'omni-automation':
        return <Cpu className="w-5 h-5 text-amber-400" />;
      case 'web-mobile-apps':
        return <Smartphone className="w-5 h-5 text-indigo-400" />;
      default:
        return <Cpu className="w-5 h-5 text-cyan-400" />;
    }
  };

  const getGradientBorder = (id: string) => {
    switch (id) {
      case 'restaurant-pos':
        return 'hover:border-cyan-400/50 hover:shadow-cyan-500/10';
      case 'voice-ai':
        return 'hover:border-pink-400/50 hover:shadow-pink-500/10';
      case 'inventory-intel':
        return 'hover:border-blue-400/50 hover:shadow-blue-500/10';
      case 'enterprise-erp':
        return 'hover:border-purple-400/50 hover:shadow-purple-500/10';
      case 'omni-automation':
        return 'hover:border-amber-400/50 hover:shadow-amber-500/10';
      case 'web-mobile-apps':
        return 'hover:border-indigo-400/50 hover:shadow-indigo-500/10';
      default:
        return 'hover:border-cyan-400/50 hover:shadow-cyan-500/10';
    }
  };

  return (
    <>
      {/* Site-wide FAQPage Structured Data for Google Search Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_WIDE_FAQ_PAGE_SCHEMA) }}
      />
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'h-20 bg-[#070C1E]/95 backdrop-blur-xl border-b border-cyan-500/20 shadow-2xl shadow-black/80' 
            : 'h-20 sm:h-24 bg-[#070C1E]/92 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/50'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-full gap-4">
            
            {/* Zone 1: Brand Logo */}
            <div className="flex items-center flex-shrink-0 min-w-0 pr-1 sm:pr-2">
              <a 
                href="#" 
                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-2xl transition-all hover:opacity-95 block"
                aria-label="Infinotel Private Limited Home"
              >
                <Logo 
                  size={isScrolled ? 'sm' : 'md'} 
                  onEasterEgg={onEasterEgg} 
                  className="transition-all duration-300 ease-out"
                />
              </a>
            </div>

            {/* Zone 2: Navigation Links: Products & Solutions, Resources, Demos, How We Work, About */}
            <nav 
              className="hidden lg:flex items-center justify-center gap-6 xl:gap-8 text-sm font-bold text-slate-200" 
              aria-label="Main Navigation"
            >
              
              {/* 1. Products & Solutions Dropdown */}
              <div 
                ref={productsTriggerRef}
                className="relative py-4 flex-shrink-0"
                onMouseEnter={handleMouseEnterProducts}
                onMouseLeave={handleMouseLeaveProducts}
                onFocus={handleMouseEnterProducts}
              >
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    if (dropdownTimeoutRef.current) {
                      clearTimeout(dropdownTimeoutRef.current);
                      dropdownTimeoutRef.current = null;
                    }
                    setResourcesDropdownOpen(false);
                    setProductsDropdownOpen(prev => !prev);
                  }}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded text-[15px] font-bold tracking-wide ${
                    productsDropdownOpen ? 'text-cyan-400' : 'hover:text-cyan-400 text-slate-200'
                  }`}
                  aria-expanded={productsDropdownOpen}
                  aria-haspopup="true"
                  aria-controls="products-mega-menu"
                >
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-cyan-400" />
                    <span>Products & Solutions</span>
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${productsDropdownOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'}`} />
                </button>

                {/* Dropdown Indicator underline */}
                <span className={`absolute bottom-2 left-0 h-[2px] bg-gradient-to-r from-cyan-400 to-[#1A73F5] transition-all duration-200 rounded-full ${
                  productsDropdownOpen ? 'w-full' : 'w-0'
                }`} />

                {/* Products & Solutions Mega Menu */}
                <AnimatePresence>
                  {productsDropdownOpen && (
                    <motion.div 
                      ref={productsDropdownRef}
                      id="products-mega-menu"
                      variants={dropdownContainerVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      onMouseEnter={handleMouseEnterProducts}
                      onMouseLeave={handleMouseLeaveProducts}
                      className="fixed top-20 sm:top-24 left-1/2 -translate-x-1/2 w-[920px] lg:w-[980px] max-w-[calc(100vw-2rem)] bg-[#0A1128]/98 border border-cyan-500/35 rounded-2xl shadow-2xl shadow-black/95 p-6 backdrop-blur-2xl z-50 text-slate-100 before:content-[''] before:absolute before:-top-5 before:left-0 before:right-0 before:h-6 before:bg-transparent"
                      role="menu"
                      aria-label="Products and Solutions"
                    >
                      {/* Parent Section Banner */}
                      <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-cyan-500/20 bg-slate-900/60 -mx-6 -mt-6 p-4 rounded-t-2xl">
                        <div className="flex items-center gap-2.5">
                          <div className="p-1.5 rounded-lg bg-cyan-950 border border-cyan-500/30 text-cyan-400">
                            <Sparkles className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[11px] font-mono uppercase font-bold text-cyan-300 tracking-wider block">
                              CORE ARCHITECTURES & PRODUCTION SUITES
                            </span>
                            <span className="text-[11px] text-slate-400">
                              Connected technology running modern hospitality, retail, and enterprises in India & Nepal
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleLinkClick('#services')}
                          className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 cursor-pointer group"
                        >
                          <span>Explore All Solutions</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>

                      {/* 3 Columns x 2 Rows Grid: 6 Production Products */}
                      <div className="grid grid-cols-3 gap-3.5">
                        {DEMOS_CONFIG.map((demo) => (
                          <motion.div
                            key={demo.id}
                            variants={dropdownItemVariants}
                            whileHover={{ scale: 1.025, y: -2 }}
                            whileTap={{ scale: 0.985 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            onClick={() => handleProductSelect(demo.id)}
                            className={`group p-4 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-500/50 hover:bg-slate-900 transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-md ${getGradientBorder(demo.id)}`}
                            role="menuitem"
                          >
                            <div>
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-mono uppercase font-bold text-cyan-400/90 tracking-wider">
                                  {demo.category}
                                </span>
                                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${demo.statusColor}`}>
                                  {demo.status}
                                </span>
                              </div>

                              <h4 className="text-sm font-extrabold text-white group-hover:text-cyan-200 transition-colors leading-snug flex items-center gap-2">
                                <span className="p-1 rounded bg-black/40 border border-white/10 group-hover:border-cyan-500/30 flex-shrink-0">
                                  {getProductIcon(demo.id)}
                                </span>
                                <span>{demo.title}</span>
                              </h4>

                              <p className="text-[11.5px] text-slate-300 group-hover:text-slate-200 mt-2 line-clamp-2 leading-relaxed">
                                {demo.problemSolved}
                              </p>
                            </div>

                            <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-xs">
                              <span className="text-[11px] font-medium text-cyan-400 group-hover:text-cyan-300 flex items-center gap-1.5">
                                <Play className="w-2.5 h-2.5 fill-cyan-400" />
                                <span>Launch Architecture</span>
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-300 group-hover:translate-x-1 transition-all" />
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      {/* Parent Footer Ribbon */}
                      <motion.div 
                        variants={dropdownItemVariants}
                        className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2 text-slate-300">
                          <span className="font-semibold text-white">Full-Stack Interoperability:</span>
                          <span className="text-slate-400">Everything syncs in real-time across POS, Inventory, Voice AI, and ERP.</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleLinkClick('#restaurant-pos')}
                            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                          >
                            Try Mini POS Demo →
                          </button>
                          <span className="text-white/20">|</span>
                          <a
                            href={SITE_CONFIG.getWhatsAppUrl('Products MegaMenu')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp Consultation (+91 72092 16246)</span>
                          </a>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 2. Resources Dropdown (Blog, Webinars, Case Studies & Architecture Guides) */}
              <div 
                ref={resourcesTriggerRef}
                className="relative py-4 flex-shrink-0"
                onMouseEnter={handleMouseEnterResources}
                onMouseLeave={handleMouseLeaveResources}
                onFocus={handleMouseEnterResources}
              >
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    if (dropdownTimeoutRef.current) {
                      clearTimeout(dropdownTimeoutRef.current);
                      dropdownTimeoutRef.current = null;
                    }
                    setProductsDropdownOpen(false);
                    setResourcesDropdownOpen(prev => !prev);
                  }}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded text-[15px] font-bold tracking-wide ${
                    resourcesDropdownOpen ? 'text-cyan-400' : 'hover:text-cyan-400 text-slate-200'
                  }`}
                  aria-expanded={resourcesDropdownOpen}
                  aria-haspopup="true"
                  aria-controls="resources-mega-menu"
                >
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-cyan-400" />
                    <span>Resources</span>
                  </span>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                    Hub
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${resourcesDropdownOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'}`} />
                </button>

                {/* Dropdown Indicator underline */}
                <span className={`absolute bottom-2 left-0 h-[2px] bg-gradient-to-r from-cyan-400 to-[#1A73F5] transition-all duration-200 rounded-full ${
                  resourcesDropdownOpen ? 'w-full' : 'w-0'
                }`} />

                {/* Resources Mega Menu: 3 Columns (Blog, Case Studies, Webinars) */}
                <AnimatePresence>
                  {resourcesDropdownOpen && (
                    <motion.div 
                      ref={resourcesDropdownRef}
                      id="resources-mega-menu"
                      variants={dropdownContainerVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      onMouseEnter={handleMouseEnterResources}
                      onMouseLeave={handleMouseLeaveResources}
                      className="fixed top-20 sm:top-24 left-1/2 -translate-x-1/2 w-[940px] lg:w-[980px] max-w-[calc(100vw-2rem)] bg-[#0A1128]/98 border border-cyan-500/35 rounded-2xl shadow-2xl shadow-black/95 p-6 backdrop-blur-2xl z-50 text-slate-100 before:content-[''] before:absolute before:-top-5 before:left-0 before:right-0 before:h-6 before:bg-transparent"
                      role="menu"
                      aria-label="Resources, Blog, Webinars and Case Studies"
                    >
                      {/* Parent Section Banner */}
                      <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-cyan-500/20 bg-slate-900/60 -mx-6 -mt-6 p-4 rounded-t-2xl">
                        <div className="flex items-center gap-2.5">
                          <div className="p-1.5 rounded-lg bg-cyan-950 border border-cyan-500/30 text-cyan-400">
                            <BookOpen className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="text-[11px] font-mono uppercase font-bold text-cyan-300 tracking-wider block">
                              ENGINEERING INTELLIGENCE & BUSINESS PLAYBOOKS
                            </span>
                            <span className="text-[11px] text-slate-400">
                              Technical breakdowns, practical POS blueprints, financial ROI audits, and live masterclasses
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleOpenResourcesHub('all')}
                          className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 cursor-pointer group"
                        >
                          <span>Explore All 9 Resources</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>

                      {/* 3 Prominent Category Quick-Nav Buttons */}
                      <div className="grid grid-cols-3 gap-3 mb-4">
                        <button
                          onClick={() => handleOpenResourcesHub('blog')}
                          className="flex items-center gap-3 p-2.5 rounded-xl bg-cyan-950/30 hover:bg-cyan-950/60 border border-cyan-500/20 hover:border-cyan-400/60 transition-all text-left group cursor-pointer"
                        >
                          <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 group-hover:bg-cyan-500/20 flex-shrink-0">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white group-hover:text-cyan-300 flex items-center gap-1.5">
                              <span>Blog</span>
                              <span className="text-[10px] font-mono font-medium text-cyan-400/80">3 Guides</span>
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">Engineering blueprints & POS tech</div>
                          </div>
                        </button>

                        <button
                          onClick={() => handleOpenResourcesHub('webinars')}
                          className="flex items-center gap-3 p-2.5 rounded-xl bg-indigo-950/30 hover:bg-indigo-950/60 border border-indigo-500/20 hover:border-indigo-400/60 transition-all text-left group cursor-pointer"
                        >
                          <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 group-hover:bg-indigo-500/20 flex-shrink-0">
                            <Video className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white group-hover:text-indigo-300 flex items-center gap-1.5">
                              <span>Webinars</span>
                              <span className="text-[10px] font-mono font-medium text-indigo-400/80">3 Sessions</span>
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">Recorded tech masterclasses</div>
                          </div>
                        </button>

                        <button
                          onClick={() => handleOpenResourcesHub('case-studies')}
                          className="flex items-center gap-3 p-2.5 rounded-xl bg-emerald-950/30 hover:bg-emerald-950/60 border border-emerald-500/20 hover:border-emerald-400/60 transition-all text-left group cursor-pointer"
                        >
                          <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 group-hover:bg-emerald-500/20 flex-shrink-0">
                            <TrendingUp className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white group-hover:text-emerald-300 flex items-center gap-1.5">
                              <span>Case Studies</span>
                              <span className="text-[10px] font-mono font-medium text-emerald-400/80">3 ROI Audits</span>
                            </div>
                            <div className="text-[11px] text-slate-400 truncate">Financial leaks & savings data</div>
                          </div>
                        </button>
                      </div>

                      {/* 3 Columns: 1. Blog, 2. Webinars, 3. Case Studies */}
                      <div className="grid grid-cols-3 gap-5">
                        
                        {/* Column 1: Blog & Engineering Guides */}
                        <motion.div variants={dropdownItemVariants} className="space-y-3">
                          <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs font-bold text-cyan-300 uppercase tracking-wider">
                            <div className="flex items-center gap-2">
                              <FileText className="w-4 h-4 text-cyan-400" />
                              <span>Blog & Guides</span>
                            </div>
                            <button
                              onClick={() => handleOpenResourcesHub('blog')}
                              className="text-[11px] font-medium text-cyan-400 hover:text-cyan-200 capitalize tracking-normal cursor-pointer flex items-center gap-0.5"
                            >
                              <span>View all</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <div className="space-y-2">
                            {blogData.map((blog) => (
                              <button
                                key={blog.slug}
                                onClick={() => handleArticleClick(blog.slug)}
                                className="w-full text-left p-3 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-white/5 hover:border-cyan-500/40 transition-all group cursor-pointer"
                              >
                                <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400/90 font-semibold mb-1">
                                  <span>{blog.categoryTag}</span>
                                  <span className="text-slate-400 font-normal">{blog.date}</span>
                                </div>
                                <h5 className="text-xs font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug line-clamp-2">
                                  {blog.title}
                                </h5>
                                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                                  {blog.description}
                                </p>
                              </button>
                            ))}
                          </div>
                        </motion.div>

                        {/* Column 2: Webinars & Technical Masterclasses */}
                        <motion.div variants={dropdownItemVariants} className="space-y-3">
                          <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs font-bold text-indigo-300 uppercase tracking-wider">
                            <div className="flex items-center gap-2">
                              <Video className="w-4 h-4 text-indigo-400" />
                              <span>Webinars & Demos</span>
                            </div>
                            <button
                              onClick={() => handleOpenResourcesHub('webinars')}
                              className="text-[11px] font-medium text-indigo-400 hover:text-indigo-200 capitalize tracking-normal cursor-pointer flex items-center gap-0.5"
                            >
                              <span>View all</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <div className="space-y-2">
                            {webinarData.map((webinar) => (
                              <div 
                                key={webinar.id}
                                className="p-3 rounded-xl bg-gradient-to-br from-indigo-950/30 to-slate-900 border border-indigo-500/25 relative overflow-hidden group hover:border-indigo-400/50 transition-all"
                              >
                                <div className="flex items-center justify-between mb-1.5">
                                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded border font-bold ${webinar.badgeColor}`}>
                                    {webinar.badge}
                                  </span>
                                  <span className="text-[10px] text-slate-400 font-mono">{webinar.date}</span>
                                </div>
                                <h5 className="text-xs font-bold text-white leading-snug line-clamp-2 group-hover:text-indigo-200 transition-colors">
                                  {webinar.title}
                                </h5>
                                <p className="text-[11px] text-slate-300 mt-1 line-clamp-2">
                                  {webinar.description}
                                </p>
                                <a
                                  href={SITE_CONFIG.getWhatsAppUrl(webinar.whatsappSubject)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-400 hover:text-cyan-300 mt-2.5"
                                >
                                  <Play className="w-2.5 h-2.5 fill-cyan-400" />
                                  <span>Request Deck & Access</span>
                                  <ArrowRight className="w-3 h-3" />
                                </a>
                              </div>
                            ))}
                          </div>
                        </motion.div>

                        {/* Column 3: Case Studies & ROI Audits */}
                        <motion.div variants={dropdownItemVariants} className="space-y-3">
                          <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs font-bold text-emerald-300 uppercase tracking-wider">
                            <div className="flex items-center gap-2">
                              <TrendingUp className="w-4 h-4 text-emerald-400" />
                              <span>Case Studies & ROI</span>
                            </div>
                            <button
                              onClick={() => handleOpenResourcesHub('case-studies')}
                              className="text-[11px] font-medium text-emerald-400 hover:text-emerald-200 capitalize tracking-normal cursor-pointer flex items-center gap-0.5"
                            >
                              <span>View all</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                          
                          <div className="space-y-2">
                            {caseStudyData.map((caseStudy) => (
                              <button
                                key={caseStudy.slug}
                                onClick={() => handleArticleClick(caseStudy.slug)}
                                className="w-full text-left p-3 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-white/5 hover:border-emerald-500/40 transition-all group cursor-pointer"
                              >
                                <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400 font-semibold mb-1">
                                  <span className="truncate pr-1">{caseStudy.categoryTag}</span>
                                  <span className="text-[10px] text-slate-400 font-normal flex-shrink-0">{caseStudy.date}</span>
                                </div>
                                <h5 className="text-xs font-bold text-white group-hover:text-emerald-200 transition-colors leading-snug line-clamp-2">
                                  {caseStudy.title}
                                </h5>
                                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                                  {caseStudy.description}
                                </p>
                              </button>
                            ))}
                          </div>
                        </motion.div>

                      </div>

                      {/* Parent Footer Ribbon */}
                      <motion.div 
                        variants={dropdownItemVariants}
                        className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2 text-slate-300">
                          <span className="font-semibold text-white">Need tailored advice for your operation?</span>
                          <span className="text-slate-400">Our engineering leads consult directly on system architecture.</span>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleOpenResourcesHub('all')}
                            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                          >
                            Browse All 9 Resources in Hub →
                          </button>
                          <span className="text-white/20">|</span>
                          <a
                            href={SITE_CONFIG.getWhatsAppUrl('Resources MegaMenu')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp Technical Desk (+91 72092 16246)</span>
                          </a>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 3. Demos Nav link */}
              <button
                onClick={() => handleLinkClick('#demos')}
                className="whitespace-nowrap flex-shrink-0 hover:text-cyan-400 text-slate-200 transition-colors duration-200 cursor-pointer relative py-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded group tracking-wide text-[15px] font-bold"
              >
                <span>Demos</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-[#1A73F5] transition-all duration-200 group-hover:w-full rounded-full" />
              </button>

              {/* 4. How We Work Nav link */}
              <button
                onClick={() => handleLinkClick('#how-we-work')}
                className="whitespace-nowrap flex-shrink-0 hover:text-cyan-400 text-slate-200 transition-colors duration-200 cursor-pointer relative py-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded group tracking-wide text-[15px] font-bold"
              >
                <span>How We Work</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-[#1A73F5] transition-all duration-200 group-hover:w-full rounded-full" />
              </button>

              {/* 5. About Nav link */}
              <button
                onClick={() => handleLinkClick('#about')}
                className="whitespace-nowrap flex-shrink-0 hover:text-cyan-400 text-slate-200 transition-colors duration-200 cursor-pointer relative py-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded group tracking-wide text-[15px] font-bold"
              >
                <span>About</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-[#1A73F5] transition-all duration-200 group-hover:w-full rounded-full" />
              </button>

            </nav>

            {/* Zone 3: Desktop CTA Buttons (shown on lg and above) */}
            <div className="hidden lg:flex items-center flex-shrink-0 gap-3">
              {/* Quick Search Button (⌘K) */}
              {onOpenCommandPalette && (
                <button
                  onClick={onOpenCommandPalette}
                  type="button"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-white/10 hover:border-cyan-500/40 text-slate-400 hover:text-slate-200 text-xs transition-all shadow-sm cursor-pointer group"
                  title="Search Solutions, Insights & Specs (⌘K)"
                >
                  <Search className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span className="font-medium hidden xl:inline">Search...</span>
                  <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/50 border border-white/10 text-slate-400">
                    ⌘K
                  </kbd>
                </button>
              )}

              {/* Theme Switcher: returns null while Clean Light is disabled */}
              <ThemeSwitcher variant="compact" />

              <a
                href={SITE_CONFIG.getWhatsAppUrl('Navbar Header')}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 transition-all cursor-pointer"
                title={`Direct WhatsApp with Infinotel (+91 72092 16246)`}
                aria-label="Direct WhatsApp Chat"
              >
                <MessageCircle className="w-5 h-5" />
              </a>

              <button
                onClick={() => handleLinkClick('#contact')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] hover:from-[#1560d0] hover:to-[#0995d6] text-white font-bold text-sm shadow-lg shadow-blue-500/20 hover:shadow-cyan-500/35 active:scale-95 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Talk to us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile / Tablet Controls (visible on screens below lg) */}
            <div className="flex lg:hidden items-center gap-1.5 sm:gap-2.5 flex-shrink-0 relative z-50">
              {onOpenCommandPalette && (
                <button
                  onClick={onOpenCommandPalette}
                  type="button"
                  className="hidden min-[400px]:flex items-center justify-center w-10 h-10 rounded-xl bg-slate-900/90 border border-white/10 hover:border-cyan-500/40 text-slate-300 hover:text-white cursor-pointer transition-colors shadow-sm"
                  title="Search Solutions & Insights"
                  aria-label="Search"
                >
                  <Search className="w-4 h-4 text-cyan-400" />
                </button>
              )}
              <ThemeSwitcher variant="compact" />
              <a
                href={SITE_CONFIG.getWhatsAppUrl('Navbar Mobile')}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 transition-all cursor-pointer shadow-sm"
                title="Direct WhatsApp"
                aria-label="Direct WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <button
                onClick={() => setMobileMenuOpen(prev => !prev)}
                className={`w-11 h-11 flex items-center justify-center rounded-xl transition-all duration-200 cursor-pointer shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070C1E] active:scale-95 ${
                  mobileMenuOpen
                    ? 'bg-cyan-950/95 border border-cyan-400 text-cyan-300 shadow-[0_0_14px_rgba(10,168,240,0.45)] ring-1 ring-cyan-400/40'
                    : 'bg-[#09112B] hover:bg-[#0D1A3F] border border-cyan-500/35 hover:border-cyan-400/60 text-cyan-400 hover:text-cyan-300 shadow-black/50'
                }`}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-cyan-300 animate-in spin-in-90 duration-150" />
                ) : (
                  <Menu className="w-5 h-5 text-cyan-400" />
                )}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer with Expandable Accordions for Products & Resources */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-x-0 top-20 sm:top-24 bottom-0 z-40 bg-[#070C1E]/98 backdrop-blur-2xl border-t border-cyan-500/20 px-5 sm:px-6 py-6 flex flex-col justify-between lg:hidden animate-in fade-in slide-in-from-top-2 duration-200 overflow-y-auto shadow-2xl"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <div className="space-y-4">
            <nav className="flex flex-col gap-2.5">
              {/* Quick Search trigger in drawer */}
              {onOpenCommandPalette && (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenCommandPalette();
                  }}
                  className="w-full text-left py-3 px-3.5 rounded-2xl bg-slate-900/70 hover:bg-slate-900 border border-white/10 hover:border-cyan-500/40 text-slate-200 font-bold flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <Search className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm">Search Solutions & Insights</span>
                  </span>
                  <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/50 text-slate-400 border border-white/10">
                    ⌘K
                  </kbd>
                </button>
              )}

              {/* 1. Expandable Products & Solutions on Mobile */}
              <div className="rounded-2xl bg-slate-900/50 border border-white/10 overflow-hidden">
                <button
                  onClick={() => setMobileProductsOpen(prev => !prev)}
                  className="w-full text-left py-3.5 px-3.5 text-base sm:text-lg font-bold text-slate-100 hover:text-cyan-400 hover:bg-slate-900/80 transition-colors flex items-center justify-between"
                  aria-expanded={mobileProductsOpen}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-cyan-950 border border-cyan-500/30 text-cyan-400">
                      <Layers className="w-4 h-4" />
                    </div>
                    <span>Products & Solutions</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      6 Suites
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-cyan-400 transition-transform duration-200 ${mobileProductsOpen ? 'rotate-180' : ''}`} />
                </button>

                {mobileProductsOpen && (
                  <div className="px-3 pb-3 pt-1 border-t border-white/5 bg-[#070D22]/60">
                    <div className="ml-3 pl-3 border-l-2 border-cyan-500/40 space-y-2 py-1.5">
                      {DEMOS_CONFIG.map((demo) => (
                        <button
                          key={demo.id}
                          onClick={() => handleProductSelect(demo.id)}
                          className="w-full text-left p-2.5 rounded-xl bg-slate-900/70 border border-white/5 hover:border-cyan-500/40 hover:bg-slate-900 text-sm text-slate-300 hover:text-white transition-all flex items-center justify-between group cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 pr-2">
                            <div className="p-1.5 rounded-lg bg-black/40 border border-white/10 group-hover:border-cyan-500/40 transition-colors flex-shrink-0">
                              {getProductIcon(demo.id)}
                            </div>
                            <div className="truncate">
                              <span className="block text-[10px] font-mono uppercase font-semibold text-cyan-400/90 group-hover:text-cyan-300">
                                {demo.category}
                              </span>
                              <span className="font-bold text-slate-100 group-hover:text-white truncate block text-[13px]">
                                {demo.title}
                              </span>
                            </div>
                          </div>
                          <span className={`text-[9px] font-mono px-2 py-0.5 rounded-full border flex-shrink-0 ${demo.statusColor}`}>
                            {demo.status}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 2. Expandable Resources on Mobile (Blog, Webinars, Case Studies) */}
              <div className="rounded-2xl bg-slate-900/50 border border-white/10 overflow-hidden">
                <button
                  onClick={() => setMobileResourcesOpen(prev => !prev)}
                  className="w-full text-left py-3.5 px-3.5 text-base sm:text-lg font-bold text-slate-100 hover:text-cyan-400 hover:bg-slate-900/80 transition-colors flex items-center justify-between"
                  aria-expanded={mobileResourcesOpen}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-cyan-950 border border-cyan-500/30 text-cyan-400">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <span>Resources</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      9 Resources
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-cyan-400 transition-transform duration-200 ${mobileResourcesOpen ? 'rotate-180' : ''}`} />
                </button>

                {mobileResourcesOpen && (
                  <div className="px-3 pb-3 pt-1 border-t border-white/5 bg-[#070D22]/60 space-y-3.5">
                    {/* Quick Category Jump Pills */}
                    <div className="grid grid-cols-3 gap-2 pt-1.5">
                      <button
                        onClick={() => handleOpenResourcesHub('blog')}
                        className="p-2 rounded-xl bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-950 text-center font-bold text-xs flex flex-col items-center gap-1 cursor-pointer transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Blog</span>
                        <span className="text-[9px] font-mono text-cyan-400/80 font-normal">3 Guides</span>
                      </button>

                      <button
                        onClick={() => handleOpenResourcesHub('webinars')}
                        className="p-2 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-950 text-center font-bold text-xs flex flex-col items-center gap-1 cursor-pointer transition-colors"
                      >
                        <Video className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Webinars</span>
                        <span className="text-[9px] font-mono text-indigo-400/80 font-normal">3 Sessions</span>
                      </button>

                      <button
                        onClick={() => handleOpenResourcesHub('case-studies')}
                        className="p-2 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-950 text-center font-bold text-xs flex flex-col items-center gap-1 cursor-pointer transition-colors"
                      >
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Case Studies</span>
                        <span className="text-[9px] font-mono text-emerald-400/80 font-normal">3 Audits</span>
                      </button>
                    </div>

                    {/* Blog Section */}
                    <div>
                      <div className="flex items-center justify-between px-2 py-1">
                        <span className="text-[10px] font-mono uppercase font-bold text-cyan-400 flex items-center gap-1.5">
                          <FileText className="w-3 h-3" />
                          <span>Blog & Guides</span>
                        </span>
                        <button
                          onClick={() => handleOpenResourcesHub('blog')}
                          className="text-[10px] text-cyan-400 hover:underline cursor-pointer"
                        >
                          View all →
                        </button>
                      </div>
                      <div className="ml-3 pl-3 border-l-2 border-cyan-500/40 space-y-1.5 py-1">
                        {blogData.map((blog) => (
                          <button
                            key={blog.slug}
                            onClick={() => handleArticleClick(blog.slug)}
                            className="w-full text-left p-2.5 rounded-lg bg-slate-900/70 hover:bg-slate-900 border border-white/5 hover:border-cyan-500/30 text-xs text-slate-200 hover:text-white block group transition-colors"
                          >
                            <div className="flex items-center justify-between text-[9px] font-mono text-cyan-400/90 mb-0.5">
                              <span>{blog.categoryTag}</span>
                              <span className="text-slate-400 font-normal">{blog.date}</span>
                            </div>
                            <span className="font-semibold block leading-snug">{blog.title}</span>
                            <span className="text-[11px] text-slate-400 line-clamp-1 mt-0.5 block">{blog.description}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Webinars Section */}
                    <div>
                      <div className="flex items-center justify-between px-2 py-1">
                        <span className="text-[10px] font-mono uppercase font-bold text-indigo-400 flex items-center gap-1.5">
                          <Video className="w-3 h-3" />
                          <span>Webinars & Masterclasses</span>
                        </span>
                        <button
                          onClick={() => handleOpenResourcesHub('webinars')}
                          className="text-[10px] text-indigo-400 hover:underline cursor-pointer"
                        >
                          View all →
                        </button>
                      </div>
                      <div className="ml-3 pl-3 border-l-2 border-indigo-500/40 space-y-1.5 py-1">
                        {webinarData.map((webinar) => (
                          <a
                            key={webinar.id}
                            href={SITE_CONFIG.getWhatsAppUrl(webinar.whatsappSubject)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full text-left p-2.5 rounded-lg bg-slate-900/70 hover:bg-slate-900 border border-white/5 hover:border-indigo-500/30 text-xs text-slate-200 hover:text-white block group transition-colors"
                          >
                            <div className="flex items-center justify-between text-[9px] font-mono text-indigo-400 mb-0.5">
                              <span>{webinar.badge}</span>
                              <span className="text-slate-400 font-normal">{webinar.date}</span>
                            </div>
                            <span className="font-semibold block leading-snug truncate">{webinar.title}</span>
                            <span className="text-[11px] text-slate-400 line-clamp-1 mt-0.5 block">{webinar.description}</span>
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Case Studies Section */}
                    <div>
                      <div className="flex items-center justify-between px-2 py-1">
                        <span className="text-[10px] font-mono uppercase font-bold text-emerald-400 flex items-center gap-1.5">
                          <TrendingUp className="w-3 h-3" />
                          <span>Case Studies & ROI Audits</span>
                        </span>
                        <button
                          onClick={() => handleOpenResourcesHub('case-studies')}
                          className="text-[10px] text-emerald-400 hover:underline cursor-pointer"
                        >
                          View all →
                        </button>
                      </div>
                      <div className="ml-3 pl-3 border-l-2 border-emerald-500/40 space-y-1.5 py-1">
                        {caseStudyData.map((caseStudy) => (
                          <button
                            key={caseStudy.slug}
                            onClick={() => handleArticleClick(caseStudy.slug)}
                            className="w-full text-left p-2.5 rounded-lg bg-slate-900/70 hover:bg-slate-900 border border-white/5 hover:border-emerald-500/30 text-xs text-slate-200 hover:text-white block group transition-colors"
                          >
                            <div className="flex items-center justify-between text-[9px] font-mono text-emerald-400/90 mb-0.5">
                              <span>{caseStudy.categoryTag}</span>
                              <span className="text-slate-400 font-normal">{caseStudy.date}</span>
                            </div>
                            <span className="font-semibold block leading-snug">{caseStudy.title}</span>
                            <span className="text-[11px] text-slate-400 line-clamp-1 mt-0.5 block">{caseStudy.description}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* View All Resources Button */}
                    <button
                      onClick={() => handleOpenResourcesHub('all')}
                      className="w-full py-2.5 px-3 rounded-xl bg-cyan-950/70 hover:bg-cyan-950 border border-cyan-500/30 text-cyan-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Explore All 9 Resources in Hub</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              {/* 3. Demos */}
              <button
                onClick={() => handleLinkClick('#demos')}
                className="w-full text-left py-3 px-3 rounded-xl text-lg font-bold text-slate-200 hover:text-cyan-400 hover:bg-slate-900/60 transition-colors flex items-center justify-between"
              >
                <span>Demos</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </button>

              {/* 4. How We Work */}
              <button
                onClick={() => handleLinkClick('#how-we-work')}
                className="w-full text-left py-3 px-3 rounded-xl text-lg font-bold text-slate-200 hover:text-cyan-400 hover:bg-slate-900/60 transition-colors flex items-center justify-between"
              >
                <span>How We Work</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </button>

              {/* 5. About */}
              <button
                onClick={() => handleLinkClick('#about')}
                className="w-full text-left py-3 px-3 rounded-xl text-lg font-bold text-slate-200 hover:text-cyan-400 hover:bg-slate-900/60 transition-colors flex items-center justify-between"
              >
                <span>About</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </button>
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <button
              onClick={() => handleLinkClick('#contact')}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] text-white font-bold text-base flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 active:scale-98"
            >
              <span>Talk to us</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={SITE_CONFIG.getWhatsAppUrl('Mobile Menu')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-emerald-500/25 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Direct WhatsApp: {SITE_CONFIG.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
