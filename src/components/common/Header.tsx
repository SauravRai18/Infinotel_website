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
  ExternalLink
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { DEMOS_CONFIG, DemoItem } from '../../data/demosConfig';

interface HeaderProps {
  onEasterEgg?: () => void;
  onSelectDemo?: (demoId: string) => void;
  onOpenInsights?: () => void;
  onOpenSolution?: (slug: string) => void;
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
      duration: 0.24,
      ease: [0.16, 1, 0.3, 1] as const,
      staggerChildren: 0.04,
      delayChildren: 0.03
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
    y: 12,
    scale: 0.97
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    transition: { 
      duration: 0.26, 
      ease: [0.16, 1, 0.3, 1] as const 
    }
  }
};

export const Header: React.FC<HeaderProps> = ({ 
  onEasterEgg, 
  onSelectDemo, 
  onOpenInsights,
  onOpenSolution,
  onOpenCommandPalette 
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const servicesTriggerRef = useRef<HTMLDivElement>(null);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        servicesTriggerRef.current && 
        !servicesTriggerRef.current.contains(target) &&
        servicesDropdownRef.current && 
        !servicesDropdownRef.current.contains(target)
      ) {
        setServicesDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesDropdownOpen(false);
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

  const handleMouseEnterServices = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setServicesDropdownOpen(true);
  };

  const handleMouseLeaveServices = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    // Flicker-free 320ms safe exit buffer
    dropdownTimeoutRef.current = setTimeout(() => {
      setServicesDropdownOpen(false);
    }, 320);
  };

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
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

  const handleServiceSelect = (demoId: string) => {
    setServicesDropdownOpen(false);
    setMobileMenuOpen(false);
    const slug = demoIdToSlug[demoId] || demoId;
    if (onOpenSolution) {
      onOpenSolution(slug);
    } else if (onSelectDemo) {
      onSelectDemo(demoId);
    } else {
      const target = document.querySelector('#demos');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Icon mapping for each demo
  const getDemoIcon = (id: string) => {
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
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'h-22 bg-[#070C1E]/95 backdrop-blur-xl border-b border-cyan-500/20 shadow-2xl shadow-black/80' 
            : 'h-24 bg-[#070C1E]/92 backdrop-blur-md border-b border-white/[0.08] shadow-lg shadow-black/50'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between h-full">
            
            {/* Zone 1: Logo with increased dimensions, prominent visual grounding, and 1:1 aspect ratio */}
            <div className="flex items-center flex-shrink-0 pr-4 sm:pr-6 lg:pr-8">
              <a 
                href="#" 
                className="focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-2xl p-1 transition-all hover:opacity-95 block"
                aria-label="Infinotel Private Limited Home"
              >
                <Logo 
                  size={isScrolled ? 'md' : 'lg'} 
                  onEasterEgg={onEasterEgg} 
                  className="transition-all duration-300 ease-out"
                />
              </a>
            </div>

            {/* Zone 2: Navigation Links with flex-grow, centered distribution, and consistent horizontal breathing room */}
            <nav 
              className="hidden md:flex flex-1 flex-grow items-center justify-center px-4 md:px-6 lg:px-8 xl:px-12 gap-5 md:gap-6 lg:gap-8 xl:gap-10 text-sm font-semibold text-slate-200 min-w-0" 
              aria-label="Main Navigation"
            >
              
              {/* Interactive Services Dropdown with 6-Demo Preview Grid & Flicker-Free Bridge */}
              <div 
                ref={servicesTriggerRef}
                className="relative py-4 flex-shrink-0"
                onMouseEnter={handleMouseEnterServices}
                onMouseLeave={handleMouseLeaveServices}
                onFocus={handleMouseEnterServices}
              >
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    if (dropdownTimeoutRef.current) {
                      clearTimeout(dropdownTimeoutRef.current);
                      dropdownTimeoutRef.current = null;
                    }
                    setServicesDropdownOpen(prev => !prev);
                  }}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded text-[15px] font-bold tracking-wide ${
                    servicesDropdownOpen ? 'text-cyan-400' : 'hover:text-cyan-400 text-slate-200'
                  }`}
                  aria-expanded={servicesDropdownOpen}
                  aria-haspopup="true"
                  aria-controls="services-mega-menu"
                >
                  <span>Services</span>
                  <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'}`} />
                </button>

                {/* Dropdown Indicator underline */}
                <span className={`absolute bottom-2 left-0 h-[2px] bg-gradient-to-r from-cyan-400 to-[#1A73F5] transition-all duration-200 rounded-full ${
                  servicesDropdownOpen ? 'w-full' : 'w-0'
                }`} />

                {/* Grid of Demo Previews Dropdown Menu with Flicker-Free Bridge & Clear Parent-Child Distinction */}
                <AnimatePresence>
                  {servicesDropdownOpen && (
                    <motion.div 
                      ref={servicesDropdownRef}
                      id="services-mega-menu"
                      variants={dropdownContainerVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      onMouseEnter={handleMouseEnterServices}
                      onMouseLeave={handleMouseLeaveServices}
                      className="absolute top-full left-1/2 -translate-x-1/2 w-[920px] lg:w-[980px] bg-[#0A1128]/98 border border-cyan-500/35 rounded-2xl shadow-2xl shadow-black/95 p-6 mt-1.5 backdrop-blur-2xl z-50 text-slate-100 before:content-[''] before:absolute before:-top-3.5 before:left-0 before:right-0 before:h-4 before:bg-transparent"
                      role="menu"
                      aria-label="Services and Solutions"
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
                              Production-grade systems built for real-world resilience in India & Nepal
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleLinkClick('#services')}
                          className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 cursor-pointer group"
                        >
                          <span>All Solutions</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                      </div>

                      {/* 3 Columns x 2 Rows Grid: Child Service Cards with Clear Hierarchy */}
                      <div className="grid grid-cols-3 gap-3.5">
                        {DEMOS_CONFIG.map((demo) => (
                          <motion.div
                            key={demo.id}
                            variants={dropdownItemVariants}
                            whileHover={{ scale: 1.025, y: -2 }}
                            whileTap={{ scale: 0.985 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            onClick={() => handleServiceSelect(demo.id)}
                            className={`group p-4 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-500/50 hover:bg-slate-900 transition-all duration-200 cursor-pointer flex flex-col justify-between shadow-md ${getGradientBorder(demo.id)}`}
                            role="menuitem"
                          >
                            <div>
                              {/* Parent Category & Status Ribbon */}
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-[10px] font-mono uppercase font-bold text-cyan-400/90 tracking-wider">
                                  {demo.category}
                                </span>
                                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${demo.statusColor}`}>
                                  {demo.status}
                                </span>
                              </div>

                              {/* Child Title */}
                              <h4 className="text-sm font-extrabold text-white group-hover:text-cyan-200 transition-colors leading-snug flex items-center gap-2">
                                <span className="p-1 rounded bg-black/40 border border-white/10 group-hover:border-cyan-500/30 flex-shrink-0">
                                  {getDemoIcon(demo.id)}
                                </span>
                                <span>{demo.title}</span>
                              </h4>

                              {/* Child Description / Problem Solved */}
                              <p className="text-[11.5px] text-slate-300 group-hover:text-slate-200 mt-2 line-clamp-2 leading-relaxed">
                                {demo.problemSolved}
                              </p>
                            </div>

                            {/* Card Footer: Child Action Prompt */}
                            <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-xs">
                              <span className="text-[11px] font-medium text-cyan-400 group-hover:text-cyan-300 flex items-center gap-1.5">
                                <Play className="w-2.5 h-2.5 fill-cyan-400" />
                                <span>Explore Architecture</span>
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
                          <span className="font-semibold text-white">Need a connected system?</span>
                          <span className="text-slate-400">Everything syncs in real-time across POS, Inventory, and Voice AI.</span>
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
                            href={SITE_CONFIG.getWhatsAppUrl('Services MegaMenu')}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp Consultation</span>
                          </a>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Demos Nav link */}
              <button
                onClick={() => handleLinkClick('#demos')}
                className="whitespace-nowrap flex-shrink-0 hover:text-cyan-400 text-slate-200 transition-colors duration-200 cursor-pointer relative py-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded group tracking-wide text-[15px] font-bold"
              >
                <span>Demos</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-[#1A73F5] transition-all duration-200 group-hover:w-full rounded-full" />
              </button>

              {/* How We Work Nav link */}
              <button
                onClick={() => handleLinkClick('#how-we-work')}
                className="whitespace-nowrap flex-shrink-0 hover:text-cyan-400 text-slate-200 transition-colors duration-200 cursor-pointer relative py-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded group tracking-wide text-[15px] font-bold"
              >
                <span>How We Work</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-[#1A73F5] transition-all duration-200 group-hover:w-full rounded-full" />
              </button>

              {/* About Nav link */}
              <button
                onClick={() => handleLinkClick('#about')}
                className="whitespace-nowrap flex-shrink-0 hover:text-cyan-400 text-slate-200 transition-colors duration-200 cursor-pointer relative py-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded group tracking-wide text-[15px] font-bold"
              >
                <span>About</span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-[#1A73F5] transition-all duration-200 group-hover:w-full rounded-full" />
              </button>

              {/* Insights Blog Link */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setServicesDropdownOpen(false);
                  if (onOpenInsights) {
                    onOpenInsights();
                  } else {
                    window.location.hash = '#insights';
                  }
                }}
                className="whitespace-nowrap flex-shrink-0 hover:text-cyan-400 text-slate-200 transition-colors duration-200 cursor-pointer relative py-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded group tracking-wide text-[15px] font-bold flex items-center gap-1.5"
              >
                <span>Insights</span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                  Blog
                </span>
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-[#1A73F5] transition-all duration-200 group-hover:w-full rounded-full" />
              </button>
            </nav>

            {/* Zone 3: Primary CTA Buttons with consistent spacing & Theme Switcher */}
            <div className="hidden sm:flex items-center flex-shrink-0 gap-3.5 pl-4 sm:pl-6 lg:pl-8">
              {/* Quick Search Button (⌘K) */}
              {onOpenCommandPalette && (
                <button
                  onClick={onOpenCommandPalette}
                  type="button"
                  className="hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/80 hover:bg-slate-900 border border-white/10 hover:border-cyan-500/40 text-slate-400 hover:text-slate-200 text-xs transition-all shadow-sm cursor-pointer group"
                  title="Search Solutions, Insights & Specs (⌘K)"
                >
                  <Search className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span className="font-medium">Search...</span>
                  <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/50 border border-white/10 text-slate-400">
                    ⌘K
                  </kbd>
                </button>
              )}

              {/* Theme Switcher: Deep Navy <-> Clean Light */}
              <ThemeSwitcher variant="compact" />

              <a
                href={SITE_CONFIG.getWhatsAppUrl('Navbar Header')}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 transition-all cursor-pointer"
                title="Direct WhatsApp with Infinotel"
                aria-label="Direct WhatsApp Chat"
              >
                <MessageCircle className="w-5 h-5" />
              </a>

              <button
                onClick={() => handleLinkClick('#contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] hover:from-[#1560d0] hover:to-[#0995d6] text-white font-bold text-sm shadow-lg shadow-blue-500/20 hover:shadow-cyan-500/35 active:scale-95 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <span>Talk to us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Controls: Search + Theme Switcher + Hamburger Toggle */}
            <div className="flex md:hidden items-center gap-2">
              {onOpenCommandPalette && (
                <button
                  onClick={onOpenCommandPalette}
                  type="button"
                  className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white cursor-pointer"
                  title="Search Solutions & Insights"
                  aria-label="Search"
                >
                  <Search className="w-4 h-4 text-cyan-400" />
                </button>
              )}
              <ThemeSwitcher variant="compact" />
              <button
                onClick={() => setMobileMenuOpen(prev => !prev)}
                className="p-2.5 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6 text-cyan-400" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Menu with Expandable Services Accordion */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 z-40 bg-[#070C1E]/98 backdrop-blur-2xl pt-28 pb-8 px-6 flex flex-col justify-between md:hidden animate-in fade-in slide-in-from-top-4 duration-200 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <div className="space-y-4">
            <div className="pb-4 border-b border-white/10 flex items-center justify-between">
              <Logo size="md" />
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-2 pt-2">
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

              {/* Expandable Services on Mobile with Clear Parent-Child Distinction */}
              <div className="rounded-2xl bg-slate-900/50 border border-white/10 overflow-hidden">
                {/* Parent Accordion Trigger */}
                <button
                  onClick={() => setMobileServicesOpen(prev => !prev)}
                  className="w-full text-left py-3.5 px-3.5 text-base sm:text-lg font-bold text-slate-100 hover:text-cyan-400 hover:bg-slate-900/80 transition-colors flex items-center justify-between"
                  aria-expanded={mobileServicesOpen}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-lg bg-cyan-950 border border-cyan-500/30 text-cyan-400">
                      <Cpu className="w-4 h-4" />
                    </div>
                    <span>Services & Solutions</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                      6 Suites
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-cyan-400 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Child Items Sub-Tree with Visual Connecting Guide Line */}
                {mobileServicesOpen && (
                  <div className="px-3 pb-3 pt-1 border-t border-white/5 bg-[#070D22]/60">
                    <div className="ml-3 pl-3 border-l-2 border-cyan-500/40 space-y-2 py-1.5">
                      {DEMOS_CONFIG.map((demo) => (
                        <button
                          key={demo.id}
                          onClick={() => handleServiceSelect(demo.id)}
                          className="w-full text-left p-2.5 rounded-xl bg-slate-900/70 border border-white/5 hover:border-cyan-500/40 hover:bg-slate-900 text-sm text-slate-300 hover:text-white transition-all flex items-center justify-between group cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5 min-w-0 pr-2">
                            <div className="p-1.5 rounded-lg bg-black/40 border border-white/10 group-hover:border-cyan-500/40 transition-colors flex-shrink-0">
                              {getDemoIcon(demo.id)}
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

              <button
                onClick={() => handleLinkClick('#demos')}
                className="w-full text-left py-3 px-3 rounded-xl text-lg font-bold text-slate-200 hover:text-cyan-400 hover:bg-slate-900/60 transition-colors flex items-center justify-between"
              >
                <span>Demos</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </button>

              <button
                onClick={() => handleLinkClick('#how-we-work')}
                className="w-full text-left py-3 px-3 rounded-xl text-lg font-bold text-slate-200 hover:text-cyan-400 hover:bg-slate-900/60 transition-colors flex items-center justify-between"
              >
                <span>How We Work</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </button>

              <button
                onClick={() => handleLinkClick('#about')}
                className="w-full text-left py-3 px-3 rounded-xl text-lg font-bold text-slate-200 hover:text-cyan-400 hover:bg-slate-900/60 transition-colors flex items-center justify-between"
              >
                <span>About</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenInsights) onOpenInsights();
                  else window.location.hash = '#insights';
                }}
                className="w-full text-left py-3 px-3 rounded-xl text-lg font-bold text-cyan-400 hover:bg-slate-900/60 transition-colors flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <span>Insights</span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-500/30">
                    6 Guides
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </button>
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            {/* Mobile Theme Switcher */}
            <ThemeSwitcher variant="expanded" />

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
