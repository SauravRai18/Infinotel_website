import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { FloatingWhatsApp } from './components/common/FloatingWhatsApp';
import { StartupLoader } from './components/common/StartupLoader';
import { CommandPalette } from './components/common/CommandPalette';
import { SectionDivider } from './components/common/SectionDivider';
import { AuthModal } from './components/auth/AuthModal';
import { useSEO } from './utils/generateMetadata';

import { DigitalUniverseHero } from './components/hero/DigitalUniverseHero';
import { ServicesWhatWeBuild } from './components/sections/ServicesWhatWeBuild';
import { InteractivePosDemo } from './components/sections/InteractivePosDemo';
import { HowWeWorkPreview } from './components/sections/HowWeWorkPreview';
import { DemosSection } from './components/sections/DemosSection';
import { HowWeWorkSection } from './components/sections/HowWeWorkSection';
import { FounderNoteSection } from './components/sections/FounderNoteSection';
import { AboutSection } from './components/sections/AboutSection';
import { FinalCtaSection } from './components/sections/FinalCtaSection';
import { ConversationalContact } from './components/sections/ConversationalContact';

import { InsightsListing } from './components/insights/InsightsListing';
import { ArticlePage } from './components/insights/ArticlePage';
import { getArticleBySlug } from './data/blogArticles';

import { SolutionPage } from './components/solutions/SolutionPage';
import { getSolutionBySlug } from './data/solutionsData';

import { INITIAL_TABLES, INITIAL_INVENTORY, INITIAL_NOTIFICATIONS } from './data/mockData';
import { PosTable, InventoryItem, LiveNotification } from './types';
import { siteWideFaqs } from './data/faqData';

type RouteState = 
  | { view: 'home' }
  | { view: 'insights' }
  | { view: 'article'; slug: string }
  | { view: 'solution'; slug: string };

const pageTransitionVariants: Variants = {
  initial: {
    opacity: 0,
    y: 8,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.2,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const sectionFadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function App() {
  const [tables, setTables] = useState<PosTable[]>(INITIAL_TABLES);
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY);
  const [notifications, setNotifications] = useState<LiveNotification[]>(INITIAL_NOTIFICATIONS);
  const [startupLoading, setStartupLoading] = useState(true);
  const [selectedDemoId, setSelectedDemoId] = useState<string | null>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  // Global keyboard shortcut: Cmd+K / Ctrl+K to open Search & Command Palette
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // Client-side routing state supporting /solutions/:slug, /insights/:slug and hash routes
  const [route, setRoute] = useState<RouteState>(() => {
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname;
      const hash = window.location.hash;

      // Check /solutions/:slug
      if (pathname.startsWith('/solutions/')) {
        const slug = pathname.replace('/solutions/', '').replace(/\/$/, '');
        if (slug) return { view: 'solution', slug };
      }
      if (hash.startsWith('#solutions/')) {
        const slug = hash.replace('#solutions/', '');
        if (slug) return { view: 'solution', slug };
      }

      // Check /insights
      if (pathname.startsWith('/insights/')) {
        const slug = pathname.replace('/insights/', '').replace(/\/$/, '');
        if (slug) return { view: 'article', slug };
      }
      if (pathname === '/insights' || hash === '#insights') {
        return { view: 'insights' };
      }
      if (hash.startsWith('#insights/')) {
        const slug = hash.replace('#insights/', '');
        if (slug) return { view: 'article', slug };
      }
    }
    return { view: 'home' };
  });

  // Listen for browser navigation changes
  useEffect(() => {
    const handlePopState = () => {
      const pathname = window.location.pathname;
      const hash = window.location.hash;

      if (pathname.startsWith('/solutions/')) {
        const slug = pathname.replace('/solutions/', '').replace(/\/$/, '');
        if (slug) {
          setRoute({ view: 'solution', slug });
          return;
        }
      }
      if (hash.startsWith('#solutions/')) {
        const slug = hash.replace('#solutions/', '');
        if (slug) {
          setRoute({ view: 'solution', slug });
          return;
        }
      }

      if (pathname.startsWith('/insights/')) {
        const slug = pathname.replace('/insights/', '').replace(/\/$/, '');
        if (slug) {
          setRoute({ view: 'article', slug });
          return;
        }
      }
      if (pathname === '/insights' || hash === '#insights') {
        setRoute({ view: 'insights' });
        return;
      }
      if (hash.startsWith('#insights/')) {
        const slug = hash.replace('#insights/', '');
        if (slug) {
          setRoute({ view: 'article', slug });
          return;
        }
      }
      setRoute({ view: 'home' });
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  // Standardized SEO metadata for Home
  useSEO({
    title: 'Infinotel — Restaurant POS, Voice AI & Business Software | India & Nepal',
    description: 'Unified business software for India & Nepal: Restaurant POS with eSewa & Khalti, acoustic Voice AI call bots, inventory auto-depletion, and ERP solutions.',
    path: '/',
    keywords: [
      'restaurant POS Nepal',
      'POS software with eSewa Khalti',
      'restaurant billing software Nepal',
      'QR ordering system Nepal',
      'voice AI bot India',
      'call center voice bot',
      'agent assist software',
      'inventory management software Nepal',
      'custom software development India',
      'ERP software India'
    ],
    faq: siteWideFaqs
  });

  // Handle table updates from POS demo
  const handleTableUpdate = (
    updatedTables: PosTable[],
    updatedInventory: InventoryItem[],
    newNotification?: LiveNotification
  ) => {
    setTables(updatedTables);
    setInventory(updatedInventory);
    if (newNotification) {
      setNotifications(prev => [newNotification, ...prev]);
    }
  };

  const scrollToDemos = () => {
    if (route.view !== 'home') {
      setRoute({ view: 'home' });
      if (window.history.pushState) {
        window.history.pushState({}, '', '/#demos');
      }
      setTimeout(() => {
        const el = document.querySelector('#demos');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.querySelector('#demos');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    if (route.view !== 'home') {
      setRoute({ view: 'home' });
      if (window.history.pushState) {
        window.history.pushState({}, '', '/#contact');
      }
      setTimeout(() => {
        const el = document.querySelector('#contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.querySelector('#contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectDemo = (demoId: string) => {
    setSelectedDemoId(demoId);
    scrollToDemos();
  };

  const handleOpenSolution = (slug: string) => {
    setRoute({ view: 'solution', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.history.pushState) {
      window.history.pushState({}, '', `/solutions/${slug}`);
    }
  };

  const [insightsTab, setInsightsTab] = useState<'all' | 'blog' | 'case-studies' | 'webinars'>('all');

  const handleNavigateToInsights = (tab: 'all' | 'blog' | 'case-studies' | 'webinars' = 'all') => {
    setInsightsTab(tab);
    setRoute({ view: 'insights' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.history.pushState) {
      window.history.pushState({}, '', tab === 'all' ? '/insights' : `/insights#${tab}`);
    }
  };

  const handleSelectArticle = (slug: string) => {
    setRoute({ view: 'article', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.history.pushState) {
      window.history.pushState({}, '', `/insights/${slug}`);
    }
  };

  const handleNavigateHome = (targetAnchor?: string) => {
    setRoute({ view: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.history.pushState) {
      window.history.pushState({}, '', targetAnchor ? `/${targetAnchor}` : '/');
    }
    if (targetAnchor) {
      setTimeout(() => {
        const el = document.querySelector(targetAnchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  const currentArticle = route.view === 'article' ? getArticleBySlug(route.slug) : null;
  const currentSolution = route.view === 'solution' ? getSolutionBySlug(route.slug) : null;

  const currentRouteKey = 
    route.view === 'solution' 
      ? `solution-${route.slug}` 
      : route.view === 'article' 
      ? `article-${route.slug}` 
      : route.view === 'insights' 
      ? 'insights-listing' 
      : 'home-view';

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#070C1E] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/20 selection:text-cyan-200">
      
      {/* Short skippable startup loader (<1.5s) */}
      {startupLoading && (
        <StartupLoader onComplete={() => setStartupLoading(false)} />
      )}

      {/* Global Header with Products & Solutions, Resources, Search and Demos */}
      <Header 
        onSelectDemo={handleSelectDemo}
        onOpenInsights={handleNavigateToInsights}
        onOpenSolution={handleOpenSolution}
        onOpenArticle={handleSelectArticle}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      {/* Framer Motion Page Transition Wrapper with Smooth Fading */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentRouteKey}
          variants={pageTransitionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="flex-1 flex flex-col w-full min-w-0"
        >
          {route.view === 'solution' && currentSolution ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-full flex-1"
            >
              <SolutionPage
                solution={currentSolution}
                onBackToHome={handleNavigateHome}
                onOpenLiveDemo={handleSelectDemo}
                onOpenBlogArticle={handleSelectArticle}
              />
            </motion.div>
          ) : route.view === 'insights' ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-full flex-1"
            >
              <InsightsListing 
                initialTab={insightsTab}
                onSelectArticle={handleSelectArticle}
                onBackToHome={() => handleNavigateHome()}
              />
            </motion.div>
          ) : route.view === 'article' && currentArticle ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-full flex-1"
            >
              <ArticlePage 
                article={currentArticle}
                onBackToInsights={handleNavigateToInsights}
                onNavigateHome={handleNavigateHome}
              />
            </motion.div>
          ) : (
            /* Home Showcase View */
            <main className="flex-1 w-full min-w-0 overflow-x-hidden">
              <motion.div
                variants={staggerContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-60px' }}
                className="flex-1 flex flex-col w-full min-w-0"
              >
                {/* 1. Home Hero */}
                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <DigitalUniverseHero
                    onSeeDemos={scrollToDemos}
                    onTalkToUs={scrollToContact}
                  />
                </motion.div>

                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SectionDivider glowColor="cyan" />
                </motion.div>

                {/* 2. What We Build */}
                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ServicesWhatWeBuild
                    onSelectDemo={handleSelectDemo}
                  />
                </motion.div>

                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SectionDivider glowColor="blue" />
                </motion.div>

                {/* 3. Featured POS Demo with Live Momo Recipe Depletion */}
                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <InteractivePosDemo
                    tables={tables}
                    inventory={inventory}
                    onTableUpdate={handleTableUpdate}
                  />
                </motion.div>

                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SectionDivider glowColor="cyan" />
                </motion.div>

                {/* 4. How We Work 4-step preview */}
                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <HowWeWorkPreview />
                </motion.div>

                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SectionDivider glowColor="indigo" />
                </motion.div>

                {/* 5. Demos Grid & Detail Modals */}
                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <DemosSection
                    onContactClick={scrollToContact}
                    selectedDemoId={selectedDemoId}
                    onClearSelectedDemo={() => setSelectedDemoId(null)}
                  />
                </motion.div>

                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SectionDivider glowColor="cyan" />
                </motion.div>

                {/* 6. How We Work: 5-step vertical timeline & FAQ */}
                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <HowWeWorkSection />
                </motion.div>

                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SectionDivider glowColor="blue" />
                </motion.div>

                {/* 7. Engineering Philosophy Note */}
                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <FounderNoteSection />
                </motion.div>

                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SectionDivider glowColor="cyan" />
                </motion.div>

                {/* 8. About: Founder story, 3 principles, India + Nepal */}
                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <AboutSection />
                </motion.div>

                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SectionDivider glowColor="indigo" />
                </motion.div>

                {/* 9. Final CTA */}
                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <FinalCtaSection onContactClick={scrollToContact} />
                </motion.div>

                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SectionDivider glowColor="cyan" />
                </motion.div>

                {/* 10. Contact Form & WhatsApp */}
                <motion.div
                  variants={sectionFadeUpVariants}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ConversationalContact />
                </motion.div>
              </motion.div>
            </main>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Global Floating WhatsApp */}
      <FloatingWhatsApp />

      {/* Global Footer */}
      <Footer />

      {/* Expanded Search & Command Palette Modal (Retrieving /solutions & /insights) */}
      <CommandPalette 
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenSolution={handleOpenSolution}
        onOpenArticle={handleSelectArticle}
        onOpenInsights={handleNavigateToInsights}
      />

      {/* Global Authentication Modal (Google & Email Login/Register) */}
      <AuthModal />
    </div>
  );
}
