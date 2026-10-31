import React, { useState } from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showText?: boolean;
  showSubtitle?: boolean;
  onEasterEgg?: () => void;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  showText = true, 
  showSubtitle = true,
  onEasterEgg,
  className = '' 
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount % 3 === 0 && onEasterEgg) {
      onEasterEgg();
    }
  };

  // Dimensions tuned for bold visibility so it never looks small, with strict 1:1 aspect ratio badge
  const dimMap = {
    sm: { 
      badgeSize: 'w-10 h-10 aspect-square',
      iconW: 32, 
      iconH: 20, 
      titleSize: 'text-base font-extrabold', 
      subSize: 'text-[9px] tracking-[0.22em]' 
    },
    md: { 
      badgeSize: 'w-12 h-12 sm:w-[52px] sm:h-[52px] aspect-square',
      iconW: 42, 
      iconH: 26, 
      titleSize: 'text-lg sm:text-xl font-black', 
      subSize: 'text-[10px] tracking-[0.25em]' 
    },
    lg: { 
      badgeSize: 'w-14 h-14 sm:w-16 sm:h-16 aspect-square',
      iconW: 52, 
      iconH: 32, 
      titleSize: 'text-xl sm:text-2xl font-black', 
      subSize: 'text-[10px] sm:text-[11px] tracking-[0.26em]' 
    },
    hero: { 
      badgeSize: 'w-20 h-20 sm:w-24 sm:h-24 aspect-square',
      iconW: 72, 
      iconH: 44, 
      titleSize: 'text-3xl sm:text-4xl font-black', 
      subSize: 'text-xs tracking-[0.32em]' 
    }
  };

  const current = dimMap[size];

  // Precision infinity loop path definition for viewBox 0 0 64 40
  // Left loop center ~ (18, 20), Right loop center ~ (46, 20), Center cross ~ (32, 20)
  const infinityPath = "M 32 20 C 37 12 43 8 50 8 C 57 8 62 13 62 20 C 62 27 57 32 50 32 C 43 32 37 28 32 20 C 27 12 21 8 14 8 C 7 8 2 13 2 20 C 2 27 7 32 14 32 C 21 32 27 28 32 20 Z";

  return (
    <div 
      className={`inline-flex items-center gap-3.5 cursor-pointer select-none group ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      title="Infinotel Private Limited"
      role="banner"
    >
      {/* 1:1 Aspect-Ratio Grounded Emblem Badge */}
      <div 
        className={`relative flex-shrink-0 flex items-center justify-center rounded-2xl bg-gradient-to-tr from-[#0F1D4A] via-[#0A1332] to-[#080E26] border border-cyan-500/35 shadow-lg shadow-cyan-500/10 transition-all duration-300 ease-out group-hover:border-cyan-400/60 group-hover:shadow-cyan-500/25 ${current.badgeSize}`}
        style={{ aspectRatio: '1 / 1' }}
      >
        {/* Luminous atmospheric halo on hover */}
        <div 
          className={`absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-cyan-500/20 rounded-2xl blur-md transition-opacity duration-300 ${
            isHovered ? 'opacity-100 scale-110' : 'opacity-0 scale-95'
          }`}
        />

        <svg 
          width={current.iconW} 
          height={current.iconH} 
          viewBox="0 0 64 40" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="relative transition-transform duration-300 ease-out group-hover:scale-105"
        >
          <defs>
            {/* Navy -> Blue -> Cyan gradient for brand key moments */}
            <linearGradient id="infinotel_grad_main" x1="2" y1="8" x2="62" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0AA8F0" />
              <stop offset="50%" stopColor="#1A73F5" />
              <stop offset="100%" stopColor="#0AA8F0" />
            </linearGradient>

            <linearGradient id="infinotel_glow_grad" x1="2" y1="8" x2="62" y2="32" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0AA8F0" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#1A73F5" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0AA8F0" stopOpacity="0.4" />
            </linearGradient>

            {/* Path element with ID for particle animation */}
            <path id="infinotel_motion_path" d={infinityPath} />
          </defs>

          {/* Underlay glow path */}
          <path 
            d={infinityPath}
            stroke="url(#infinotel_glow_grad)" 
            strokeWidth="5" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={`transition-opacity duration-300 ${isHovered ? 'opacity-90' : 'opacity-30'}`}
          />

          {/* Main Infinity Ribbon */}
          <path 
            d={infinityPath}
            stroke="url(#infinotel_grad_main)" 
            strokeWidth="3.6" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="transition-all duration-300"
          />

          {/* Circuit trace branches & nodes: subtle connected nodes */}
          {/* Top-right circuit node */}
          <line x1="50" y1="8" x2="56" y2="4" stroke="#0AA8F0" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="56" cy="4" r="1.8" fill="#FFFFFF" stroke="#0AA8F0" strokeWidth="1" />

          {/* Bottom-right circuit node */}
          <line x1="50" y1="32" x2="55" y2="36" stroke="#1A73F5" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="55" cy="36" r="1.8" fill="#FFFFFF" stroke="#1A73F5" strokeWidth="1" />

          {/* Top-left circuit node */}
          <line x1="14" y1="8" x2="8" y2="4" stroke="#0AA8F0" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="8" cy="4" r="1.8" fill="#FFFFFF" stroke="#0AA8F0" strokeWidth="1" />

          {/* Bottom-left circuit node */}
          <line x1="14" y1="32" x2="9" y2="36" stroke="#1A73F5" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="9" cy="36" r="1.8" fill="#FFFFFF" stroke="#1A73F5" strokeWidth="1" />

          {/* Center synchronization locus */}
          <circle cx="32" cy="20" r="2.2" fill="#FFFFFF" />
          <circle cx="32" cy="20" r="4" stroke="#0AA8F0" strokeWidth="0.8" strokeDasharray="2 2" className="animate-spin origin-center" />

          {/* Easter egg: Data particle traveling along the infinity loop on hover */}
          {isHovered && (
            <circle r="3" fill="#FFFFFF" filter="drop-shadow(0 0 4px #0AA8F0)">
              <animateMotion dur="2.4s" repeatCount="indefinite">
                <mpath href="#infinotel_motion_path" />
              </animateMotion>
            </circle>
          )}
        </svg>
      </div>

      {/* Brand Typography */}
      {showText && (
        <div className="flex flex-col justify-center min-w-0">
          <div className="flex items-center gap-1.5 leading-tight">
            <span className={`tracking-tight uppercase text-white font-black ${current.titleSize} transition-colors group-hover:text-cyan-300 truncate`}>
              INFINOTEL
            </span>
          </div>
          {showSubtitle && (
            <span className={`uppercase font-bold ${current.subSize} text-cyan-400/90 tracking-[0.22em] mt-0.5 leading-tight group-hover:text-cyan-300 transition-colors hidden min-[440px]:block`}>
              PRIVATE LIMITED
            </span>
          )}
        </div>
      )}
    </div>
  );
};
