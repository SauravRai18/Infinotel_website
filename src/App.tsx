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

const sectionFadeUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 36,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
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
    faq: [
      {
        question: 'Does the Infinotel Restaurant POS support eSewa and Khalti in Nepal?',
        answer: 'Yes, Infinotel Restaurant POS comes with native integrated payment rails for eSewa, Khalti, Fonepay dynamic QR, as well as Indian UPI and international credit cards.'
      },
      {
        question: 'Can Infinotel software run completely offline when internet drops?',
        answer: 'Yes, our local-first offline mesh engine allows staff to punch KOTs, print bills, and process orders without internet. All data queues locally and syncs to cloud once connectivity resumes.'
      },
      {
        question: 'How do Voice AI call agents handle multilingual customers?',
        answer: 'Our acoustic voice models support low-latency conversational speech in Nepali, Hindi, and Indian English with custom domain vocabulary for table reservations and order inquiry.'
      },
      {
        question: 'Can existing inventory and accounting software connect with Infinotel?',
        answer: 'Infinotel provides REST and webhook event pipelines to connect with existing ERPs, Tally, or custom ledgers with dual VAT (Nepal IRD) and GST (India) compliance.'
      }
    ]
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

  const handleNavigateToInsights = () => {
    setRoute({ view: 'insights' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.history.pushState) {
      window.history.pushState({}, '', '/insights');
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
    <div className="min-h-screen bg-[#070C1E] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/20 selection:text-cyan-200">
      
      {/* Short skippable startup loader (<1.5s) */}
      {startupLoading && (
        <StartupLoader onComplete={() => setStartupLoading(false)} />
      )}

      {/* Global Header with enlarged Logo, Services Dropdown, Search and Insights */}
      <Header 
        onSelectDemo={handleSelectDemo}
        onOpenInsights={handleNavigateToInsights}
        onOpenSolution={handleOpenSolution}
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
            <SolutionPage
              solution={currentSolution}
              onBackToHome={handleNavigateHome}
              onOpenLiveDemo={handleSelectDemo}
              onOpenBlogArticle={handleSelectArticle}
            />
          ) : route.view === 'insights' ? (
            <InsightsListing 
              onSelectArticle={handleSelectArticle}
              onBackToHome={() => handleNavigateHome()}
            />
          ) : route.view === 'article' && currentArticle ? (
            <ArticlePage 
              article={currentArticle}
              onBackToInsights={handleNavigateToInsights}
              onNavigateHome={handleNavigateHome}
            />
          ) : (
            /* Home Showcase View */
            <main className="flex-1">
              {/* 1. Home Hero (Immediate entrance) */}
              <motion.div
                variants={sectionFadeUpVariants}
                initial="hidden"
                animate="visible"
              >
                <DigitalUniverseHero
                  onSeeDemos={scrollToDemos}
                  onTalkToUs={scrollToContact}
                />
              </motion.div>

              <SectionDivider glowColor="cyan" />

              {/* 2. What We Build */}
              <motion.div
                variants={sectionFadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-70px' }}
              >
                <ServicesWhatWeBuild
                  onSelectDemo={handleSelectDemo}
                />
              </motion.div>

              <SectionDivider glowColor="blue" />

              {/* 3. Featured POS Demo with Live Momo Recipe Depletion */}
              <motion.div
                variants={sectionFadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-70px' }}
              >
                <InteractivePosDemo
                  tables={tables}
                  inventory={inventory}
                  onTableUpdate={handleTableUpdate}
                />
              </motion.div>

              <SectionDivider glowColor="cyan" />

              {/* 4. How We Work 4-step preview */}
              <motion.div
                variants={sectionFadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-70px' }}
              >
                <HowWeWorkPreview />
              </motion.div>

              <SectionDivider glowColor="indigo" />

              {/* 5. Demos Grid & Detail Modals */}
              <motion.div
                variants={sectionFadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-70px' }}
              >
                <DemosSection
                  onContactClick={scrollToContact}
                  selectedDemoId={selectedDemoId}
                  onClearSelectedDemo={() => setSelectedDemoId(null)}
                />
              </motion.div>

              <SectionDivider glowColor="cyan" />

              {/* 6. How We Work: 5-step vertical timeline & FAQ */}
              <motion.div
                variants={sectionFadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-70px' }}
              >
                <HowWeWorkSection />
              </motion.div>

              <SectionDivider glowColor="blue" />

              {/* 7. Founder Note by Saurav Suman */}
              <motion.div
                variants={sectionFadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-70px' }}
              >
                <FounderNoteSection />
              </motion.div>

              <SectionDivider glowColor="cyan" />

              {/* 8. About: Founder story, 3 principles, India + Nepal */}
              <motion.div
                variants={sectionFadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-70px' }}
              >
                <AboutSection />
              </motion.div>

              <SectionDivider glowColor="indigo" />

              {/* 9. Final CTA */}
              <motion.div
                variants={sectionFadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-70px' }}
              >
                <FinalCtaSection onContactClick={scrollToContact} />
              </motion.div>

              <SectionDivider glowColor="cyan" />

              {/* 10. Contact Form & WhatsApp */}
              <motion.div
                variants={sectionFadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-70px' }}
              >
                <ConversationalContact />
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
