import React, { useRef, useEffect, useState, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';

interface DigitalUniverseHeroProps {
  onSeeDemos: () => void;
  onTalkToUs: () => void;
}

export const DigitalUniverseHero: React.FC<DigitalUniverseHeroProps> = ({
  onSeeDemos,
  onTalkToUs
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  // Detect touch-based devices to adaptively enable 60fps mobile simplified representation
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return (
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches
    );
  });

  // 6 Core Nodes positioned along the infinity figure-8
  // Lemniscate of Bernoulli:
  // x(t) = a * cos(t) / (1 + sin^2(t))
  // y(t) = b * sin(t) * cos(t) / (1 + sin^2(t))
  const NODES_DATA = [
    { id: 'restaurant-pos', name: 'Restaurant POS', shortLabel: 'POS', t: 0.35, color: '#0AA8F0' },
    { id: 'inventory-intel', name: 'Inventory', shortLabel: 'Stock', t: 1.25, color: '#1A73F5' },
    { id: 'enterprise-erp', name: 'ERP Ledger', shortLabel: 'ERP', t: 2.15, color: '#6366F1' },
    { id: 'voice-ai', name: 'Voice AI', shortLabel: 'Voice', t: 3.50, color: '#0AA8F0' },
    { id: 'omni-automation', name: 'Automation', shortLabel: 'Auto', t: 4.40, color: '#38BDF8' },
    { id: 'web-mobile-apps', name: 'Web & Mobile', shortLabel: 'Apps', t: 5.30, color: '#1A73F5' }
  ];

  const particlesRef = useRef<Array<{
    t: number;
    speed: number;
    size: number;
    color: string;
    opacity: number;
  }>>([]);

  // Initialize data particles: lean 8 particles on touch/mobile for guaranteed 60fps
  useEffect(() => {
    const particles = [];
    const count = isTouchDevice ? 8 : (window.innerWidth < 768 ? 10 : 22);
    for (let i = 0; i < count; i++) {
      particles.push({
        t: (i / count) * Math.PI * 2,
        speed: 0.0022 + (i % 3) * 0.0008,
        size: isTouchDevice ? 2.5 : (2 + (i % 3)),
        color: i % 2 === 0 ? '#0AA8F0' : '#1A73F5',
        opacity: 0.6 + (i % 4) * 0.1
      });
    }
    particlesRef.current = particles;
  }, [isTouchDevice]);

  // Touch listener to guarantee immediate touch-device switch on first interaction
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleTouchStart = (e: TouchEvent) => {
      setIsTouchDevice(true);
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = container.getBoundingClientRect();
        setMousePos({ x: touch.clientX - rect.left, y: touch.clientY - rect.top });
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = container.getBoundingClientRect();
        setMousePos({ x: touch.clientX - rect.left, y: touch.clientY - rect.top });
      }
    };

    const handleTouchEnd = () => {
      setMousePos(null);
    };

    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  // Main 60fps Canvas Animation Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;

    const handleResize = () => {
      if (!canvas || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // On touch devices clamp DPR to 1.25 to prevent mobile GPU fill-rate throttling
      const dpr = isTouchDevice 
        ? Math.min(window.devicePixelRatio || 1, 1.25)
        : Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0); // reset scale
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Compute coordinates on the Lemniscate of Bernoulli
    const getInfinityPoint = (t: number, cx: number, cy: number, scaleX: number, scaleY: number) => {
      const denom = 1 + Math.sin(t) * Math.sin(t);
      const x = cx + (scaleX * Math.cos(t)) / denom;
      const y = cy + (scaleY * Math.sin(t) * Math.cos(t)) / denom;
      return { x, y };
    };

    const render = () => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      // Center and dimension scales for the infinity loop
      const cx = width / 2;
      const cy = height * 0.58;
      
      const isMobile = width < 768;
      const scaleX = isMobile ? Math.min(width * 0.44, 180) : Math.min(width * 0.38, 380);
      const scaleY = isMobile ? Math.min(height * 0.28, 140) : Math.min(height * 0.35, 240);

      // Subtle interaction offset
      let offsetX = 0;
      let offsetY = 0;
      if (mousePos) {
        const factor = isTouchDevice ? 0.02 : 0.04;
        offsetX = (mousePos.x - cx) * factor;
        offsetY = (mousePos.y - cy) * factor;
      }

      const activeCx = cx + offsetX;
      const activeCy = cy + offsetY;

      // 1. Background Ambient Glow
      if (!isTouchDevice) {
        const radialGlow = ctx.createRadialGradient(activeCx, activeCy, 10, activeCx, activeCy, scaleX * 1.2);
        radialGlow.addColorStop(0, 'rgba(10, 168, 240, 0.08)');
        radialGlow.addColorStop(0.5, 'rgba(26, 115, 245, 0.04)');
        radialGlow.addColorStop(1, 'rgba(7, 12, 30, 0)');
        ctx.fillStyle = radialGlow;
        ctx.fillRect(0, 0, width, height);
      } else {
        // Simplified ambient fill on touch devices: single clean arc fill
        ctx.beginPath();
        ctx.arc(activeCx, activeCy, scaleX * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(10, 168, 240, 0.03)';
        ctx.fill();
      }

      // 2. Infinity Guide Path (optimized steps on touch: 48 vs 140)
      ctx.beginPath();
      const steps = isTouchDevice ? 48 : 140;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        const pt = getInfinityPoint(t, activeCx, activeCy, scaleX, scaleY);
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      }
      ctx.closePath();

      // Soft outer track
      ctx.strokeStyle = 'rgba(10, 168, 240, 0.15)';
      ctx.lineWidth = isMobile ? 3 : 5;
      ctx.stroke();

      // Crisp inner ribbon
      ctx.strokeStyle = 'rgba(26, 115, 245, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 3. Moving Data Particles along infinity path
      // On touch devices: zero shadowBlur passes (shadowBlur causes severe mobile raster stalls)
      particlesRef.current.forEach((p) => {
        p.t = (p.t + p.speed) % (Math.PI * 2);
        const pt = getInfinityPoint(p.t, activeCx, activeCy, scaleX, scaleY);

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;

        if (!isTouchDevice) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
        }

        ctx.fill();

        if (!isTouchDevice) {
          ctx.shadowBlur = 0;
        }
      });

      // 4. 6 Core System Nodes
      NODES_DATA.forEach((item) => {
        const pt = getInfinityPoint(item.t, activeCx, activeCy, scaleX, scaleY);
        const isHover = hoveredNode === item.id;

        // On desktop: render detailed circuit stub lines radiating outward
        if (!isTouchDevice) {
          const stubAngle = item.t;
          const stubLen = isHover ? 18 : 12;
          const sx = pt.x + Math.cos(stubAngle) * stubLen;
          const sy = pt.y + Math.sin(stubAngle) * stubLen;

          ctx.beginPath();
          ctx.moveTo(pt.x, pt.y);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = item.color;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(sx, sy, 2, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFFFF';
          ctx.fill();
        }

        // Node Aura (Hardware accelerated alpha ring, zero shadowBlur)
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isTouchDevice ? 11 : (isHover ? 20 : 13), 0, Math.PI * 2);
        ctx.fillStyle = isTouchDevice 
          ? 'rgba(10, 168, 240, 0.16)' 
          : (isHover ? 'rgba(10, 168, 240, 0.25)' : 'rgba(255, 255, 255, 0.06)');
        ctx.fill();

        // Node Center Core
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isTouchDevice ? 4 : (isHover ? 7 : 5), 0, Math.PI * 2);
        ctx.fillStyle = item.color;

        if (!isTouchDevice) {
          ctx.shadowColor = item.color;
          ctx.shadowBlur = isHover ? 16 : 8;
        }

        ctx.fill();

        if (!isTouchDevice) {
          ctx.shadowBlur = 0;
        }

        // Clean typography label
        const labelY = pt.y > activeCy ? pt.y + (isTouchDevice ? 18 : 22) : pt.y - (isTouchDevice ? 12 : 14);
        ctx.font = isTouchDevice 
          ? '600 10px Inter, system-ui, sans-serif' 
          : (isHover ? 'bold 12px Inter, system-ui, sans-serif' : '500 11px Inter, system-ui, sans-serif');
        ctx.fillStyle = isTouchDevice ? '#E2E8F0' : (isHover ? '#FFFFFF' : '#94A3B8');
        ctx.textAlign = 'center';
        ctx.fillText(isTouchDevice || isMobile ? item.shortLabel : item.name, pt.x, labelY);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [mousePos, hoveredNode, isTouchDevice]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouchDevice) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  }, [isTouchDevice]);

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-[92vh] flex flex-col justify-between pt-36 sm:pt-40 md:pt-48 pb-16 sm:pb-24 overflow-hidden bg-[#070C1E] select-none"
      aria-label="Infinotel Homepage Hero"
    >
      {/* Background Interactive 60fps Canvas */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Main Content: Tagline, Mission, and Direct Actions */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Subtle Brand Ribbon */}
        <div className="inline-flex flex-wrap justify-center items-center gap-x-2 gap-y-1 px-3.5 py-1.5 mb-6 sm:mb-8 rounded-full bg-slate-900/90 border border-cyan-500/25 text-xs text-slate-300 shadow-sm backdrop-blur-md max-w-full">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse flex-shrink-0" />
          <span className="font-semibold text-cyan-300">INFINOTEL PRIVATE LIMITED</span>
          <span className="text-slate-600 hidden sm:inline">·</span>
          <span className="text-slate-300">Starting in India and Nepal. Built for everywhere.</span>
        </div>

        {/* Master Tagline as requested: "Technology that runs your business — connected." */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white mb-6 sm:mb-8 leading-[1.08] text-balance">
          Technology that runs <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-white via-cyan-100 to-[#0AA8F0] bg-clip-text text-transparent">
            your business — connected.
          </span>
        </h1>

        {/* Core Idea paragraph matching prompt verbatim */}
        <p className="max-w-3xl mx-auto text-base sm:text-lg md:text-xl text-slate-300 leading-relaxed font-normal mb-10 text-balance">
          Most businesses run on disconnected software — billing in one place, stock in another, 
          calls somewhere else, and nothing talks to each other. Infinotel builds technology that works together: 
          Restaurant POS, Inventory, ERP, Voice AI, Automation, and Web/Mobile apps, so your business runs as one connected system.
        </p>

        {/* Action Controls: "See our demos" and "Talk to us" */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          <button
            onClick={onSeeDemos}
            className="px-7 py-3.5 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#1A73F5] to-[#0AA8F0] hover:from-[#1560d0] hover:to-[#0995d6] rounded-xl transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-cyan-500/35 flex items-center gap-2.5 cursor-pointer active:scale-95"
          >
            <span>See our demos</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onTalkToUs}
            className="px-7 py-3.5 text-sm sm:text-base font-bold text-slate-200 hover:text-white bg-slate-900/80 hover:bg-slate-800/90 border border-white/15 hover:border-cyan-500/40 rounded-xl transition-all duration-200 flex items-center gap-2.5 cursor-pointer active:scale-95 backdrop-blur-md"
          >
            <span>Talk to us</span>
          </button>
        </div>
      </div>

      {/* Subtle Bottom Infinity Hint Label */}
      <div className="relative z-10 text-center mt-12 sm:mt-16 pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1535]/80 border border-cyan-500/20 text-[11px] text-cyan-300/80 font-mono tracking-wider uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          Continuous Connected Infinity Mesh
        </div>
      </div>
    </section>
  );
};
