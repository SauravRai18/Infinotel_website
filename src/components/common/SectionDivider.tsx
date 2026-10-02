import React from 'react';

interface SectionDividerProps {
  glowColor?: 'cyan' | 'blue' | 'indigo';
  className?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({ 
  glowColor = 'cyan',
  className = ''
}) => {
  const glowBg = 
    glowColor === 'blue' 
      ? 'bg-blue-500/25' 
      : glowColor === 'indigo' 
      ? 'bg-indigo-500/25' 
      : 'bg-cyan-500/25';

  const lineGradient = 
    glowColor === 'blue'
      ? 'bg-gradient-to-r from-transparent via-blue-500/30 to-transparent'
      : glowColor === 'indigo'
      ? 'bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent'
      : 'bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent';

  const diamondBorder = 
    glowColor === 'blue'
      ? 'border-blue-400/40 shadow-blue-500/40'
      : glowColor === 'indigo'
      ? 'border-indigo-400/40 shadow-indigo-500/40'
      : 'border-cyan-400/40 shadow-cyan-500/40';

  return (
    <div 
      className={`relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 overflow-hidden pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <div className="relative flex items-center justify-center">
        {/* Soft Ambient Mesh Glow */}
        <div 
          className={`absolute w-3/5 sm:w-1/2 h-6 -top-3 blur-xl opacity-40 rounded-full transition-opacity ${glowBg}`} 
        />
        
        {/* Gradient Mesh Horizontal Divider Line */}
        <div 
          className={`w-full h-[1px] ${lineGradient}`}
        />

        {/* Central Geometric Anchor Pin */}
        <div 
          className={`absolute w-2 h-2 rotate-45 border bg-[#070C1E] shadow-sm ${diamondBorder}`} 
        />
      </div>
    </div>
  );
};
