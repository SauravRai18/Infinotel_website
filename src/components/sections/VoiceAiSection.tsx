import React, { useState, useEffect, useRef } from 'react';
import { VOICE_SCENARIOS } from '../../data/mockData';
import { Mic, Play, Pause, Radio, Volume2, ArrowRight, CheckCircle2, Zap } from 'lucide-react';

export const VoiceAiSection: React.FC = () => {
  const [activeScenarioId, setActiveScenarioId] = useState<string>('sc-1');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const scenario = VOICE_SCENARIOS.find(s => s.id === activeScenarioId) || VOICE_SCENARIOS[0];

  // Dynamic Audio Waveform Canvas Visualizer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let phase = 0;

    const render = () => {
      phase += isPlaying ? 0.05 : 0.005;
      const width = canvas.width;
      const height = canvas.height;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Draw multi-layer frequency waveform lines
      const layers = [
        { color: 'rgba(236, 72, 153, 0.4)', amp: 34, freq: 0.02, speedMult: 1.2 },
        { color: 'rgba(6, 182, 212, 0.7)', amp: 48, freq: 0.025, speedMult: 1.0 },
        { color: 'rgba(139, 92, 246, 0.5)', amp: 26, freq: 0.03, speedMult: 0.8 },
      ];

      layers.forEach(layer => {
        ctx.beginPath();
        ctx.moveTo(0, centerY);

        for (let x = 0; x < width; x += 3) {
          // Attenuate at the edges
          const envelope = Math.sin((x / width) * Math.PI);
          const y = centerY + Math.sin(x * layer.freq + phase * layer.speedMult) * layer.amp * envelope * (isPlaying ? 1 : 0.2);
          ctx.lineTo(x, y);
        }

        ctx.strokeStyle = layer.color;
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      // Draw acoustic sample bars in background
      const barCount = 42;
      const barWidth = width / barCount;
      for (let i = 0; i < barCount; i++) {
        const x = i * barWidth;
        const normalized = Math.sin((i / barCount) * Math.PI);
        const barHeight = (Math.sin(phase * 1.5 + i * 0.4) * 0.5 + 0.5) * 60 * normalized * (isPlaying ? 1 : 0.15);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.fillRect(x + 2, centerY - barHeight / 2, barWidth - 4, barHeight);
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [isPlaying]);

  return (
    <section className="py-24 bg-[#0A0D16] relative overflow-hidden border-t border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300 mb-4">
            <Radio className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
            <span>05. Acoustic Conversational Engine</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Voice AI that understands South Asian business.
          </h2>

          <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
            Not a toy bot. Infinotel Voice AI speaks colloquial English, Hindi, and Nepali with sub-300ms acoustic latency. 
            It answers inbound calls, executes table reservations directly on the POS floor plan, and verifies stock.
          </p>
        </div>

        {/* Scenario Selector Tabs */}
        <div className="flex items-center gap-3 mb-8 overflow-x-auto pb-2 no-scrollbar">
          {VOICE_SCENARIOS.map(sc => (
            <button
              key={sc.id}
              onClick={() => setActiveScenarioId(sc.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                activeScenarioId === sc.id
                  ? 'bg-slate-800 text-white border-pink-500/50 shadow-lg shadow-pink-950/30 ring-1 ring-pink-400'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border-white/5'
              }`}
            >
              <span>{sc.title}</span>
              <span className="text-[10px] text-slate-400 block font-mono font-normal">{sc.location}</span>
            </button>
          ))}
        </div>

        {/* Live Audio Acoustic Stage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Visual Waveform & Audio Player (7 cols) */}
          <div className="lg:col-span-7 min-w-0 bg-slate-900/80 border border-white/10 rounded-2xl p-4 sm:p-6 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2.5">
                <Volume2 className="w-4 h-4 text-pink-400" />
                <span className="text-xs font-mono uppercase text-slate-300">
                  Acoustic Pipeline · {scenario.language}
                </span>
              </div>
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-pink-950/40 border border-pink-500/30 text-pink-300 hover:bg-pink-900/40 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause Wave' : 'Stream Wave'}</span>
              </button>
            </div>

            {/* Canvas Waveform Display */}
            <div className="relative rounded-xl bg-black/60 border border-white/5 p-4 mb-6">
              <canvas 
                ref={canvasRef} 
                width={640} 
                height={160} 
                className="w-full h-36 rounded-lg pointer-events-none"
              />
              <div className="absolute bottom-2 right-3 font-mono text-[10px] text-pink-400">
                LATENCY: 280ms · BITRATE: 48kHz
              </div>
            </div>

            {/* Transcript & Intent Parser Output */}
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-800/60 border border-white/5">
                <span className="text-[10px] font-mono uppercase text-slate-400 block mb-1">
                  1. Human Speech Stream (Acoustic Input)
                </span>
                <p className="text-sm font-medium text-white italic">
                  {scenario.transcript}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-800/60 border border-pink-500/20">
                <span className="text-[10px] font-mono uppercase text-pink-400 block mb-1 flex items-center gap-1.5">
                  <Zap className="w-3 h-3 text-pink-400" />
                  <span>2. Autonomous Response & Ground Action</span>
                </span>
                <p className="text-sm font-medium text-cyan-200">
                  {scenario.response}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Structured Intent & Entity Breakdown (5 cols) */}
          <div className="lg:col-span-5 min-w-0 bg-slate-900/80 border border-white/10 rounded-2xl p-4 sm:p-6 backdrop-blur-md">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <h3 className="text-xs font-mono uppercase text-slate-300">
                Structured Intent Breakdown
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-pink-500/10 text-pink-300 border border-pink-500/20">
                {scenario.intent}
              </span>
            </div>

            {/* Entity extraction cards */}
            <div className="space-y-2.5 mb-6">
              <span className="text-[10px] font-mono uppercase text-slate-400 block">
                Extracted Parameters:
              </span>
              {scenario.entities.map(ent => (
                <div key={ent.key} className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono">{ent.key}</span>
                  <span className="font-semibold text-white">{ent.value}</span>
                </div>
              ))}
            </div>

            {/* Executed System Action */}
            <div className="p-4 rounded-xl bg-pink-950/20 border border-pink-500/30">
              <div className="flex items-center gap-2 text-pink-300 font-semibold text-xs mb-1">
                <CheckCircle2 className="w-4 h-4 text-pink-400" />
                <span>Autonomous Operation Dispatched:</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed font-mono">
                {scenario.systemAction}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
