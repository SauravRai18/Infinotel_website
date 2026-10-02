import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

interface ThemeSwitcherProps {
  variant?: 'compact' | 'expanded';
  className?: string;
}

export const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ 
  variant = 'compact',
  className = '' 
}) => {
  const { theme, themeName, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  if (variant === 'expanded') {
    return (
      <div className={`p-3.5 rounded-2xl bg-slate-900/60 border border-white/10 flex items-center justify-between ${className}`}>
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-xl border transition-colors ${
            isDark 
              ? 'bg-blue-950/80 border-cyan-500/30 text-cyan-400' 
              : 'bg-amber-100 border-amber-300 text-amber-600'
          }`}>
            {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </div>
          <div>
            <div className="text-sm font-bold text-slate-100">
              {themeName} Mode
            </div>
            <div className="text-[11px] text-slate-400">
              {isDark ? 'Signature deep navy high-contrast' : 'Clean high-ambient-light readability'}
            </div>
          </div>
        </div>

        {/* Interactive Pill Switch */}
        <button
          onClick={toggleTheme}
          type="button"
          aria-label={`Toggle theme, current is ${themeName}`}
          className="relative inline-flex h-8 w-14 items-center rounded-full bg-slate-800 border border-white/15 p-1 transition-colors hover:border-cyan-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
        >
          <motion.span
            layout
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className={`flex h-6 w-6 items-center justify-center rounded-full shadow-md ${
              isDark 
                ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white ml-0' 
                : 'bg-amber-400 text-slate-950 ml-6'
            }`}
          >
            {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
          </motion.span>
        </button>
      </div>
    );
  }

  // Compact navbar icon button
  return (
    <button
      onClick={toggleTheme}
      type="button"
      className={`relative p-2.5 rounded-xl border transition-all duration-200 cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
        isDark 
          ? 'bg-slate-900/80 hover:bg-slate-900 border-white/10 hover:border-cyan-500/40 text-cyan-400 hover:text-cyan-300 shadow-sm' 
          : 'bg-white hover:bg-slate-100 border-slate-300 hover:border-cyan-500 text-slate-700 hover:text-cyan-600 shadow-sm'
      } ${className}`}
      title={`Active: ${themeName} Mode. Click to switch to ${isDark ? 'Clean Light' : 'Deep Navy'}`}
      aria-label={`Switch to ${isDark ? 'Clean Light' : 'Deep Navy'} theme`}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -45, scale: 0.8, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        exit={{ rotate: 45, scale: 0.8, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="flex items-center justify-center"
      >
        {isDark ? (
          <Moon className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
        ) : (
          <Sun className="w-4 h-4 text-amber-500 group-hover:scale-110 transition-transform" />
        )}
      </motion.div>

      {/* Subtle indicator dot for active theme */}
      <span className={`absolute -top-1 -right-1 w-2 h-2 rounded-full ${
        isDark ? 'bg-cyan-400 shadow-[0_0_6px_#0AA8F0]' : 'bg-amber-400 shadow-[0_0_6px_#F59E0B]'
      }`} />
    </button>
  );
};
