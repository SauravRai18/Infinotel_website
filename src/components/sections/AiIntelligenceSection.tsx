import React, { useState, useEffect, useRef } from 'react';
import { BrainCircuit, Cpu, Filter, Layers, Sliders, Sparkles, TrendingUp } from 'lucide-react';

export const AiIntelligenceSection: React.FC = () => {
  const [activeStage, setActiveStage] = useState<'raw' | 'patterns' | 'prediction' | 'action'>('prediction');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const stages = [
    { id: 'raw', name: '01. Raw Noise', subtitle: 'Unstructured register receipts, door footfall, local weather' },
    { id: 'patterns', name: '02. Vectorization', subtitle: 'Dimensional clustering of customer habits & order timings' },
    { id: 'prediction', name: '03. Predictive Curve', subtitle: 'Forecasted dinner rush volume & ingredient depletion' },
    { id: 'action', name: '04. Autonomous Action', subtitle: 'Automated chef shift scheduling & supplier order dispatch' }
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let time = 0;

    // 250 data particles
    const particleCount = 260;
    const particles: Array<{
      x: number;
      y: number;
      targetX: number;
      targetY: number;
      baseX: number;
      baseY: number;
      vx: number;
      vy: number;
      color: string;
      size: number;
    }> = [];

    const width = canvas.width;
    const height = canvas.height;

    for (let i = 0; i < particleCount; i++) {
      const baseX = Math.random() * width;
      const baseY = Math.random() * height;
      particles.push({
        x: baseX,
        y: baseY,
        targetX: baseX,
        targetY: baseY,
        baseX,
        baseY,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        color: i % 4 === 0 ? '#10B981' : (i % 3 === 0 ? '#06B6D4' : '#64748B'),
        size: Math.random() * 2 + 1.2
      });
    }

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, i) => {
        // Compute target shape based on active stage
        if (activeStage === 'raw') {
          // Chaotic brownian random drift
          p.targetX = p.baseX + Math.sin(time + i) * 35;
          p.targetY = p.baseY + Math.cos(time * 0.8 + i) * 35;
        } else if (activeStage === 'patterns') {
          // 3 distinct cluster vortexes
          const clusterIndex = i % 3;
          const clusterCenters = [
            { x: width * 0.25, y: height * 0.5 },
            { x: width * 0.5, y: height * 0.4 },
            { x: width * 0.75, y: height * 0.55 },
          ];
          const center = clusterCenters[clusterIndex];
          const angle = (i / (particleCount / 3)) * Math.PI * 2 + time * 0.8;
          const r = 40 + (i % 10) * 4;
          p.targetX = center.x + Math.cos(angle) * r;
          p.targetY = center.y + Math.sin(angle) * r;
        } else if (activeStage === 'prediction') {
          // Structured sine predictive trend curve
          const normX = (i / particleCount);
          p.targetX = width * 0.1 + normX * width * 0.8;
          const curveY = height * 0.5 - Math.sin(normX * Math.PI * 2 + time * 0.5) * 60;
          const jitter = (Math.sin(i * 1.7) - 0.5) * 22;
          p.targetY = curveY + jitter;
        } else {
          // Action grid: strict crystalline matrix representing structured execution
          const cols = 20;
          const col = i % cols;
          const row = Math.floor(i / cols);
          p.targetX = width * 0.15 + (col / cols) * width * 0.7;
          p.targetY = height * 0.2 + (row / 14) * height * 0.6;
        }

        // Smooth physics towards target
        p.x += (p.targetX - p.x) * 0.08;
        p.y += (p.targetY - p.y) * 0.08;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = activeStage === 'action' ? '#10B981' : p.color;
        ctx.fill();

        // Connect neighboring points if in patterns or prediction stage
        if ((activeStage === 'patterns' || activeStage === 'prediction') && i > 0 && i % 3 === 0) {
          const prev = particles[i - 1];
          const dist = Math.hypot(prev.x - p.x, prev.y - p.y);
          if (dist < 40) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(prev.x, prev.y);
            ctx.strokeStyle = 'rgba(16, 185, 129, 0.15)';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [activeStage]);

  return (
    <section id="intelligence" className="py-24 bg-[#090B10] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300 mb-4">
            <BrainCircuit className="w-3.5 h-3.5 text-emerald-400" />
            <span>06. Machine Intelligence</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            From raw operational noise to autonomous business decisions.
          </h2>

          <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
            No generic chatbots. Infinotel AI processes millions of ground operational data points 
            to forecast stock run rates, balance kitchen loads, and optimize cross-border revenues.
          </p>
        </div>

        {/* Dynamic State Pipeline Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Vector Particle Canvas (8 cols) */}
          <div className="lg:col-span-8 min-w-0 bg-slate-900/80 border border-white/10 rounded-2xl p-4 sm:p-6 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-300 uppercase">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Abstract Vector Field Representation</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-950/40 border border-emerald-500/20">
                ACTIVE MODEL: PRO-DEMAND-V4
              </span>
            </div>

            {/* Canvas display */}
            <div className="relative rounded-xl bg-black/70 border border-white/5 overflow-hidden">
              <canvas 
                ref={canvasRef} 
                width={700} 
                height={320} 
                className="w-full h-72 sm:h-80 pointer-events-none"
              />
              <div className="absolute bottom-3 left-4 font-mono text-[11px] text-slate-400">
                STAGE: <span className="text-white font-bold">{activeStage.toUpperCase()}</span>
              </div>
            </div>

            {/* Stage Selector Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
              {stages.map(s => (
                <button
                  key={s.id}
                  onClick={() => setActiveStage(s.id as any)}
                  className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                    activeStage === s.id
                      ? 'bg-emerald-950/40 border-emerald-500/50 text-white shadow-md'
                      : 'bg-slate-800/40 border-white/5 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="text-xs font-semibold">{s.name}</div>
                  <div className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{s.subtitle}</div>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Concrete Ground Outcomes (4 cols) */}
          <div className="lg:col-span-4 min-w-0 bg-slate-900/80 border border-white/10 rounded-2xl p-4 sm:p-6 backdrop-blur-md space-y-4">
            <h3 className="text-xs font-mono uppercase text-slate-400">
              Quantifiable Business Impact
            </h3>

            <div className="p-4 rounded-xl bg-black/40 border border-white/5">
              <div className="text-2xl font-bold font-mono text-white tabular-nums">96.4%</div>
              <div className="text-xs font-medium text-slate-300 mt-1">Tomorrow Rush Demand Accuracy</div>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Prevents both costly food wastage and damaging stockouts during high-demand holidays in Delhi and Kathmandu.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/5">
              <div className="text-2xl font-bold font-mono text-emerald-400 tabular-nums">-28.4%</div>
              <div className="text-xs font-medium text-slate-300 mt-1">Perishable Goods Waste Reduction</div>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                Automatically adjusts raw procurement volumes based on real-time consumption velocity and local weather trends.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border border-white/5">
              <div className="text-2xl font-bold font-mono text-cyan-400 tabular-nums">&lt;180ms</div>
              <div className="text-xs font-medium text-slate-300 mt-1">Autonomous PO Trigger Time</div>
              <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                When a threshold is breached, the system drafts and routes the supplier order without human intervention.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
