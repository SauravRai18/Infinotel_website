import React from 'react';
import { motion } from 'framer-motion';

export interface SectionDividerProps {
  glowColor?: 'cyan' | 'blue' | 'indigo' | 'purple';
  className?: string;
  withBeam?: boolean;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ 
  glowColor = 'cyan',
  className = '',
  withBeam = true
}) => {
  const colorStyles = {
    cyan: {
      ambient: 'from-cyan-500/25 via-blue-500/15 to-transparent',
      line: 'from-transparent via-slate-800/40 via-cyan-500/45 via-sky-400/60 via-blue-500/45 via-slate-800/40 to-transparent',
      core: 'from-transparent via-cyan-300/80 to-transparent',
      pulse: 'from-transparent via-cyan-200/50 to-transparent',
      pinBorder: 'border-cyan-400/60 shadow-[0_0_12px_rgba(10,168,240,0.5)]',
      dot: 'bg-cyan-300',
      ring: 'border-cyan-400/30'
    },
    blue: {
      ambient: 'from-blue-500/25 via-indigo-500/15 to-transparent',
      line: 'from-transparent via-slate-800/40 via-blue-500/45 via-cyan-400/60 via-indigo-500/45 via-slate-800/40 to-transparent',
      core: 'from-transparent via-blue-300/80 to-transparent',
      pulse: 'from-transparent via-blue-200/50 to-transparent',
      pinBorder: 'border-blue-400/60 shadow-[0_0_12px_rgba(26,115,245,0.5)]',
      dot: 'bg-blue-300',
      ring: 'border-blue-400/30'
    },
    indigo: {
      ambient: 'from-indigo-500/25 via-cyan-500/15 to-transparent',
      line: 'from-transparent via-slate-800/40 via-indigo-500/45 via-sky-400/60 via-purple-500/45 via-slate-800/40 to-transparent',
      core: 'from-transparent via-indigo-300/80 to-transparent',
      pulse: 'from-transparent via-indigo-200/50 to-transparent',
      pinBorder: 'border-indigo-400/60 shadow-[0_0_12px_rgba(99,102,241,0.5)]',
      dot: 'bg-indigo-300',
      ring: 'border-indigo-400/30'
    },
    purple: {
      ambient: 'from-purple-500/25 via-cyan-500/15 to-transparent',
      line: 'from-transparent via-slate-800/40 via-purple-500/45 via-cyan-400/60 via-blue-500/45 via-slate-800/40 to-transparent',
      core: 'from-transparent via-purple-300/80 to-transparent',
      pulse: 'from-transparent via-purple-200/50 to-transparent',
      pinBorder: 'border-purple-400/60 shadow-[0_0_12px_rgba(168,85,247,0.5)]',
      dot: 'bg-purple-300',
      ring: 'border-purple-400/30'
    }
  };

  const style = colorStyles[glowColor] || colorStyles.cyan;

  return (
    <div 
      className={`relative w-full overflow-hidden pointer-events-none select-none py-4 sm:py-6 ${className}`}
      aria-hidden="true"
    >
      {/* 1. Ambient Elliptical Mesh Flare with breathing pulse */}
      <motion.div 
        animate={{ 
          opacity: [0.35, 0.65, 0.35],
          scaleY: [0.85, 1.15, 0.85]
        }}
        transition={{ 
          duration: 4.5, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className={`absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-3/4 max-w-4xl h-14 bg-gradient-to-b ${style.ambient} blur-2xl rounded-full`}
      />

      {/* 2. Full Multi-stop Gradient-Mesh Line Container */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-center">
          {/* Base gradient track fading gracefully to transparent on both ends */}
          <div className={`w-full h-[1px] bg-gradient-to-r ${style.line}`} />

          {/* Intense center light beam */}
          <div className={`absolute w-3/4 sm:w-1/2 max-w-md h-[1px] bg-gradient-to-r ${style.core} opacity-75`} />

          {/* Subtle gliding light pulse across the track */}
          {withBeam && (
            <div className="absolute inset-x-0 h-[2px] overflow-hidden -top-[0.5px]">
              <motion.div 
                animate={{ 
                  x: ['-100%', '200%']
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: "easeInOut",
                  repeatDelay: 1.5
                }}
                className={`w-40 sm:w-60 h-full bg-gradient-to-r ${style.pulse} blur-[1.5px]`}
              />
            </div>
          )}

          {/* Central geometric diamond pin anchor with rhythmic pulse */}
          <div className="absolute flex items-center justify-center">
            {/* Outer pulsating energy ring */}
            <motion.div 
              animate={{ 
                scale: [1, 1.6, 1],
                opacity: [0.4, 0, 0.4]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                ease: "easeOut" 
              }}
              className={`absolute w-6 h-6 rotate-45 border rounded-sm ${style.ring}`}
            />

            {/* Core Diamond Anchor */}
            <div className={`w-3.5 h-3.5 rotate-45 border bg-[#070C1E] flex items-center justify-center ${style.pinBorder}`}>
              <motion.div 
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className={`w-1 h-1 rounded-full ${style.dot}`} 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
