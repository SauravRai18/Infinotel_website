import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

interface StartupModule {
  id: string;
  name: string;
  category: string;
  telemetry: string;
  accentColor: string;
}

const STARTUP_MODULES: StartupModule[] = [
  {
    id: 'restaurant-os',
    name: 'Restaurant OS',
    category: 'Floor-to-Kitchen Operating System',
    telemetry: 'Mesh sync 0.8ms · Table state locked',
    accentColor: '#06B6D4' // Cyan
  },
  {
    id: 'inventory-intel',
    name: 'Inventory Intelligence',
    category: 'Autonomous Stock Ledgers',
    telemetry: 'Real-time depletion engine connected',
    accentColor: '#3B82F6' // Cobalt Blue
  },
  {
    id: 'enterprise-erp',
    name: 'Enterprise ERP',
    category: 'Dual-Currency Financial Spine',
    telemetry: 'INR & NPR cross-border ledger verified',
    accentColor: '#8B5CF6' // Violet
  },
  {
    id: 'voice-ai',
    name: 'Voice AI Engine',
    category: 'Acoustic Conversational Highway',
    telemetry: 'Multilingual dialect models online (<280ms)',
    accentColor: '#EC4899' // Pink
  },
  {
    id: 'predictive-ml',
    name: 'Predictive Intelligence',
    category: 'Decision Science & Demand Synthesis',
    telemetry: 'Multi-branch forecast pipeline active',
    accentColor: '#10B981' // Emerald
  }
];

interface StartupLoaderProps {
  onComplete: () => void;
  isReplay?: boolean;
}

export const StartupLoader: React.FC<StartupLoaderProps> = ({ onComplete }) => {
  // Current active step index (0 to 5, where 5 means all initialized)
  const [activeStep, setActiveStep] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [isExiting, setIsExiting] = useState<boolean>(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  useEffect(() => {
    // Escape or Space or Enter to skip instantly
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        skipSequence();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const totalModules = STARTUP_MODULES.length;
    const stepDuration = 380; // ms per module
    const initialDelay = 300; // ms before first module starts

    const timers: NodeJS.Timeout[] = [];

    // Initial progress ramp
    const p1 = setTimeout(() => {
      setProgress(12);
    }, 150);
    timers.push(p1);

    STARTUP_MODULES.forEach((_, idx) => {
      const stepTimer = setTimeout(() => {
        setActiveStep(idx);
        setCompletedSteps(prev => [...prev, idx]);
        const calculatedProgress = Math.round(((idx + 1) / totalModules) * 92);
        setProgress(calculatedProgress);
      }, initialDelay + (idx * stepDuration));
      timers.push(stepTimer);
    });

    // Final lock-in
    const finalTimer = setTimeout(() => {
      setActiveStep(totalModules);
      setProgress(100);

      // Trigger exit transition
      const exitTimer = setTimeout(() => {
        setIsExiting(true);
        const completionTimer = setTimeout(() => {
          onComplete();
        }, 550); // Matches fade-out transition duration
        timers.push(completionTimer);
      }, 450);
      timers.push(exitTimer);
    }, initialDelay + (totalModules * stepDuration) + 100);
    timers.push(finalTimer);

    return () => {
      timers.forEach(t => clearTimeout(t));
    };
  }, [onComplete]);

  const skipSequence = () => {
    setIsExiting(true);
    setTimeout(() => {
      onComplete();
    }, 300);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col justify-between items-center bg-[#07080B] text-slate-100 transition-all duration-500 ease-in-out select-none ${
        isExiting ? 'opacity-0 scale-102 pointer-events-none filter blur-sm' : 'opacity-100 scale-100'
      }`}
      aria-label="Infinotel System Module Initialization"
      role="dialog"
      aria-modal="true"
    >
      {/* Background Radial Glow & Precision Grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 bg-[radial-gradient(circle_at_50%_40%,rgba(14,165,233,0.12)_0%,transparent_65%)]"
        aria-hidden="true" 
      />
      <div 
        className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" 
        aria-hidden="true"
      />

      {/* Top Header Bar */}
      <header className="relative z-10 w-full max-w-4xl px-6 py-6 flex items-center justify-between text-xs text-slate-400 font-mono tracking-wider">
        <div className="flex items-center gap-2 text-slate-400">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>INFINOTEL ARCHITECTURE</span>
          <span aria-hidden="true">·</span>
          <span>BOOT SEQUENCE</span>
        </div>

        <button
          onClick={skipSequence}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono text-slate-400 hover:text-white hover:bg-white/5 transition-colors border border-white/10"
          title="Skip initialization sequence"
        >
          <span>Skip Sequence</span>
          <span className="text-[10px] text-slate-400 bg-white/5 px-1 py-0.5 rounded">Esc</span>
        </button>
      </header>

      {/* Center Stage: Infinotel Animated Geometry & Modular Rack */}
      <div className="relative z-10 w-full max-w-2xl px-6 py-8 flex flex-col items-center">
        {/* Luminous Core Infinotel Mark */}
        <div className="relative mb-6 flex items-center justify-center">
          {/* Subtle Ambient Pulse Ring */}
          <div className="absolute w-28 h-28 rounded-full bg-cyan-500/10 blur-xl animate-pulse-slow" />
          
          <svg 
            width="78" 
            height="54" 
            viewBox="0 0 52 36" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="relative drop-shadow-[0_0_24px_rgba(6,182,212,0.4)]"
          >
            {/* Background trace path */}
            <path 
              d="M 26 18 C 30.5 11.5 35 7.5 40 7.5 C 46 7.5 50.5 12 50.5 18 C 50.5 24 46 28.5 40 28.5 C 35 28.5 30.5 24.5 26 18 C 21.5 11.5 17 7.5 12 7.5 C 6 7.5 1.5 12 1.5 18 C 1.5 24 6 28.5 12 28.5 C 17 28.5 21.5 24.5 26 18 Z" 
              stroke="rgba(255,255,255,0.12)" 
              strokeWidth="3.2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
            {/* Animated Draw Path */}
            <path 
              d="M 26 18 C 30.5 11.5 35 7.5 40 7.5 C 46 7.5 50.5 12 50.5 18 C 50.5 24 46 28.5 40 28.5 C 35 28.5 30.5 24.5 26 18 C 21.5 11.5 17 7.5 12 7.5 C 6 7.5 1.5 12 1.5 18 C 1.5 24 6 28.5 12 28.5 C 17 28.5 21.5 24.5 26 18 Z" 
              stroke="url(#startup_infinotel_grad)" 
              strokeWidth="3.4" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeDasharray="140"
              strokeDashoffset={140 - (progress / 100) * 140}
              className="transition-all duration-300 ease-out"
            />
            {/* Node indicators */}
            <circle 
              cx="40" 
              cy="7.5" 
              r="2.2" 
              className={`transition-all duration-300 ${progress >= 30 ? 'fill-cyan-400 drop-shadow-[0_0_8px_#22D3EE]' : 'fill-slate-600'}`} 
            />
            <circle 
              cx="26" 
              cy="18" 
              r="2" 
              className={`transition-all duration-300 ${progress >= 60 ? 'fill-white drop-shadow-[0_0_8px_#FFFFFF]' : 'fill-slate-500'}`} 
            />
            <circle 
              cx="12" 
              cy="28.5" 
              r="2.2" 
              className={`transition-all duration-300 ${progress >= 90 ? 'fill-violet-400 drop-shadow-[0_0_8px_#8B5CF6]' : 'fill-slate-600'}`} 
            />
            <defs>
              <linearGradient id="startup_infinotel_grad" x1="1" y1="7.5" x2="50.5" y2="28.5" gradientUnits="userSpaceOnUse">
                <stop stopColor="#06B6D4" />
                <stop offset="0.45" stopColor="#3B82F6" />
                <stop offset="1" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Identity & Subtitle */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-black tracking-[0.25em] uppercase text-white mb-1 font-sans">
            INFINOTEL
          </h1>
          <p className="text-[10px] tracking-[0.35em] text-cyan-400/90 uppercase font-mono font-medium mb-1">
            PRIVATE LIMITED
          </p>
          <p className="text-xs text-slate-400 tracking-wider uppercase font-mono">
            {progress < 100 ? 'Initializing Core Enterprise Modules' : 'All Modules Nominal · Launching'}
          </p>
        </div>

        {/* Sequential Module Initialization List */}
        <div className="w-full space-y-2.5 mb-8">
          {STARTUP_MODULES.map((module, idx) => {
            const isCompleted = completedSteps.includes(idx);
            const isCurrent = activeStep === idx && !isCompleted;

            return (
              <div 
                key={module.id}
                className={`relative flex items-center justify-between p-3 rounded-lg border transition-all duration-300 ${
                  isCompleted 
                    ? 'bg-white/[0.03] border-white/10 text-slate-200' 
                    : isCurrent 
                    ? 'bg-white/[0.05] border-cyan-500/40 text-white shadow-[0_0_20px_-5px_rgba(6,182,212,0.15)]' 
                    : 'bg-transparent border-transparent text-slate-600 opacity-40'
                }`}
              >
                {/* Left: Indicator & Name */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative flex items-center justify-center w-5 h-5 flex-shrink-0">
                    {isCompleted ? (
                      <div 
                        className="w-5 h-5 rounded-full flex items-center justify-center transition-transform duration-300 scale-100"
                        style={{ backgroundColor: `${module.accentColor}20`, color: module.accentColor }}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                    ) : isCurrent ? (
                      <div className="w-4 h-4 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
                    ) : (
                      <div className="w-2.5 h-2.5 rounded-full border border-slate-700" />
                    )}
                  </div>

                  <div className="truncate">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium tracking-tight truncate">
                        {module.name}
                      </span>
                      <span className="text-[11px] text-slate-400 hidden sm:inline">
                        · {module.category}
                      </span>
                    </div>
                    {isCompleted && (
                      <p className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                        {module.telemetry}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right: State Readout */}
                <div className="flex items-center gap-2 pl-3 flex-shrink-0 font-mono text-xs">
                  {isCompleted ? (
                    <span 
                      className="text-[11px] font-medium tracking-wider"
                      style={{ color: module.accentColor }}
                    >
                      ONLINE
                    </span>
                  ) : isCurrent ? (
                    <span className="text-cyan-400 text-[11px] font-medium tracking-wider animate-pulse">
                      SYNCING
                    </span>
                  ) : (
                    <span className="text-slate-600 text-[11px]">
                      PENDING
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Progress Bar & Telemetry Gauge */}
        <div className="w-full">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>SYSTEM INTEGRATION</span>
            <span className="text-white tabular-nums font-semibold">{progress}%</span>
          </div>

          <div className="relative w-full h-1 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Sub-telemetry Footer */}
      <footer className="relative z-10 w-full max-w-4xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-slate-400 border-t border-white/[0.04]">
        <div className="flex items-center gap-2">
          <span>INDIA & NEPAL REGIONAL NETWORK</span>
          <span aria-hidden="true">·</span>
          <span>INFINOTEL CLOUD</span>
        </div>
        <div className="flex items-center gap-3">
          <span>LATENCY: 0.8ms</span>
          <span aria-hidden="true">·</span>
          <span>ENTERPRISE LEDGER READY</span>
        </div>
      </footer>
    </div>
  );
};
