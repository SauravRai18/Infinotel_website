import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <aside 
      className="fixed bottom-6 right-6 z-40 flex items-center gap-3 select-none"
      aria-label="Floating WhatsApp Help"
    >
      {/* Desktop Tooltip */}
      <div 
        className={`hidden md:flex items-center gap-2 bg-[#0D1533] border border-cyan-500/30 text-white text-xs font-semibold px-3 py-2 rounded-xl shadow-xl transition-all duration-300 pointer-events-none ${
          showTooltip ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span>Chat with us on WhatsApp</span>
      </div>

      {/* Floating Button */}
      <a
        href={SITE_CONFIG.getWhatsAppUrl('Floating Button')}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="group relative w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white flex items-center justify-center shadow-xl shadow-emerald-500/30 hover:shadow-emerald-400/50 hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 cursor-pointer"
        aria-label="Chat on WhatsApp with Infinotel"
        title="Chat with Infinotel on WhatsApp"
      >
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-40 animate-ping pointer-events-none" />

        <MessageCircle className="w-7 h-7 relative z-10" />
      </a>
    </aside>
  );
};
