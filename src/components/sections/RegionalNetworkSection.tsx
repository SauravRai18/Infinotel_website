import React, { useState } from 'react';
import { REGIONAL_CITIES } from '../../data/mockData';
import { CityNode } from '../../types';
import { Globe, MapPin, Zap, Shield, ArrowRight, Activity } from 'lucide-react';

export const RegionalNetworkSection: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<CityNode>(REGIONAL_CITIES[0]);

  return (
    <section id="regional" className="py-24 bg-[#0A0D15] relative overflow-hidden border-t border-b border-white/[0.06]">
      {/* Background subtle radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(6,182,212,0.06)_0%,_transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300 mb-4">
            <Globe className="w-3.5 h-3.5 text-cyan-400" />
            <span>07. Regional Infrastructure</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Built here. Designed for everywhere.
          </h2>

          <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
            Starting across India 🇮🇳 and Nepal 🇳🇵, Infinotel engineers software built for local 
            tax structures, multi-currency compliance (INR ₹ & NPR रू), and real-world network variations.
          </p>
        </div>

        {/* Regional Topology Visualizer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Visual Topology Map (7 cols) */}
          <div className="lg:col-span-7 min-w-0 bg-slate-900/80 border border-white/10 rounded-2xl p-4 sm:p-6 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10 mb-4">
              <span className="text-xs font-mono uppercase text-slate-400">
                Cross-Border Synchronized Grid
              </span>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-[11px] font-mono text-cyan-400">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  <span>Cross-Border Latency: 12ms</span>
                </span>
              </div>
            </div>

            {/* Interactive SVG Geographic Topology Canvas */}
            <div className="relative rounded-xl bg-black/60 border border-white/5 p-4 min-h-[380px] flex items-center justify-center overflow-hidden">
              <svg 
                viewBox="0 0 100 100" 
                className="w-full h-80 select-none"
              >
                {/* Connection lines between major nodes */}
                <line x1="38" y1="35" x2="60" y2="32" stroke="rgba(6, 182, 212, 0.4)" strokeWidth="0.8" strokeDasharray="2,2" />
                <line x1="60" y1="32" x2="55" y2="30" stroke="rgba(6, 182, 212, 0.6)" strokeWidth="0.8" />
                <line x1="60" y1="32" x2="66" y2="38" stroke="rgba(6, 182, 212, 0.6)" strokeWidth="0.8" />
                <line x1="38" y1="35" x2="25" y2="62" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.6" />
                <line x1="38" y1="35" x2="68" y2="50" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.6" />
                <line x1="25" y1="62" x2="39" y2="68" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.6" />
                <line x1="39" y1="68" x2="36" y2="84" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="0.6" />
                <line x1="68" y1="50" x2="66" y2="38" stroke="rgba(6, 182, 212, 0.4)" strokeWidth="0.8" strokeDasharray="2,2" />

                {/* Country Boundary Outlines (Abstract Stylized) */}
                <path 
                  d="M50 26 L68 28 L72 38 L58 40 Z" 
                  fill="rgba(236, 72, 153, 0.05)" 
                  stroke="rgba(236, 72, 153, 0.25)" 
                  strokeWidth="0.5" 
                />

                {/* City Nodes */}
                {REGIONAL_CITIES.map(city => {
                  const isSelected = selectedCity.id === city.id;
                  const isNepal = city.country === 'Nepal';
                  return (
                    <g 
                      key={city.id} 
                      className="cursor-pointer"
                      onClick={() => setSelectedCity(city)}
                    >
                      {/* Pulse ring on active */}
                      {isSelected && (
                        <circle 
                          cx={city.x} 
                          cy={city.y} 
                          r="5" 
                          fill="none" 
                          stroke={isNepal ? '#EC4899' : '#06B6D4'} 
                          strokeWidth="0.5" 
                          className="animate-ping" 
                        />
                      )}

                      {/* City Marker */}
                      <circle 
                        cx={city.x} 
                        cy={city.y} 
                        r={isSelected ? "3" : "2"} 
                        fill={isNepal ? '#EC4899' : '#06B6D4'} 
                      />

                      {/* City Name Label */}
                      <text 
                        x={city.x} 
                        y={city.y - 3.5} 
                        textAnchor="middle" 
                        fontSize="3.2" 
                        fill={isSelected ? '#FFFFFF' : '#94A3B8'} 
                        fontWeight={isSelected ? 'bold' : 'normal'}
                        fontFamily="sans-serif"
                      >
                        {city.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="absolute bottom-3 left-4 flex items-center gap-4 text-[10px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>India Grid (INR)</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-pink-400" />
                  <span>Nepal Grid (NPR)</span>
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: Hub Details & Cross-Border Specifications (5 cols) */}
          <div className="lg:col-span-5 min-w-0 bg-slate-900/80 border border-white/10 rounded-2xl p-4 sm:p-6 backdrop-blur-md space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div>
                <span className="text-[10px] font-mono uppercase text-slate-400 block">Active Regional Hub</span>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>{selectedCity.name}</span>
                  <span className="text-sm font-normal text-slate-400">({selectedCity.country})</span>
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded text-xs font-mono bg-cyan-950/40 border border-cyan-800/40 text-cyan-300">
                {selectedCity.currency}
              </span>
            </div>

            {/* City Metrics */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                <span className="text-[10px] font-mono uppercase text-slate-400 block">Active Terminals</span>
                <span className="text-base font-bold text-white font-mono mt-0.5 block tabular-nums">
                  {selectedCity.activeTerminals.toLocaleString()}+
                </span>
              </div>
              <div className="p-3 rounded-xl bg-black/40 border border-white/5">
                <span className="text-[10px] font-mono uppercase text-slate-400 block">Mesh Latency</span>
                <span className="text-base font-bold text-cyan-400 font-mono mt-0.5 block tabular-nums">
                  {selectedCity.latencyMs}ms P99
                </span>
              </div>
            </div>

            {/* Regulatory and Financial Integration Readiness */}
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="p-3 rounded-xl bg-slate-800/60 border border-white/5 flex items-start gap-3">
                <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Statutory Compliance Ready</span>
                  <span>Indian GST with e-invoicing & Nepali Inland Revenue Department (IRD) certified billing logs.</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-800/60 border border-white/5 flex items-start gap-3">
                <Zap className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Multi-Currency Settlements</span>
                  <span>Automated currency translation across INR ₹ & NPR रू for cross-border hospitality and supply chains.</span>
                </div>
              </div>
            </div>

            {/* City Quick Switcher */}
            <div className="pt-2">
              <span className="text-[10px] font-mono uppercase text-slate-400 block mb-2">Switch Monitored Hub</span>
              <div className="flex flex-wrap gap-1.5">
                {REGIONAL_CITIES.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCity(c)}
                    className={`px-2.5 py-1 rounded text-xs font-mono transition-colors cursor-pointer ${
                      selectedCity.id === c.id
                        ? 'bg-cyan-500 text-[#07080D] font-bold'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
