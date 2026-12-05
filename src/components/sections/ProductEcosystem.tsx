import React, { useState } from 'react';
import { SYSTEM_NODES } from '../../data/mockData';
import { SystemNode } from '../../types';
import { 
  ArrowRight, 
  UtensilsCrossed, 
  Boxes, 
  BookOpen, 
  Mic, 
  BrainCircuit, 
  Smartphone, 
  Workflow, 
  CheckCircle2, 
  Layers, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface ProductEcosystemProps {
  onSelectNode: (node: SystemNode) => void;
  onOpenPosDemo: () => void;
}

export const ProductEcosystem: React.FC<ProductEcosystemProps> = ({
  onSelectNode,
  onOpenPosDemo
}) => {
  const [selectedProductId, setSelectedProductId] = useState<string>('restaurant-os');

  const selectedNode = SYSTEM_NODES.find(n => n.id === selectedProductId) || SYSTEM_NODES[0];

  const iconMap: Record<string, React.ReactNode> = {
    'restaurant-os': <UtensilsCrossed className="w-5 h-5 text-cyan-400" />,
    'inventory-intel': <Boxes className="w-5 h-5 text-blue-400" />,
    'enterprise-erp': <BookOpen className="w-5 h-5 text-purple-400" />,
    'voice-ai': <Mic className="w-5 h-5 text-pink-400" />,
    'predictive-ml': <BrainCircuit className="w-5 h-5 text-emerald-400" />,
    'digital-platforms': <Smartphone className="w-5 h-5 text-indigo-400" />,
    'omni-automation': <Workflow className="w-5 h-5 text-amber-400" />
  };

  // Detailed operational modules per product
  const subModulesMap: Record<string, Array<{ name: string; detail: string; metric: string }>> = {
    'restaurant-os': [
      { name: 'Table & Floor Plan Mesh', detail: 'Sub-millisecond status synchronization between waitstaff, host & billing', metric: '<12ms sync' },
      { name: 'Kitchen Display (KDS)', detail: 'Direct dish ingredient routing, prep timing, and rush prioritization', metric: 'Instant' },
      { name: 'Split-Bill & Multi-Currency', detail: 'Automatic split by item or guest; INR, NPR & international cards', metric: '100% accurate' },
      { name: 'Live Inventory Depletion', detail: 'Direct item recipe breakdown deducting raw stocks on settlement', metric: 'Real-time' },
      { name: 'Staff Performance Telemetry', detail: 'Server speed, turn times, average ticket value, tip allocation', metric: 'Live tracking' }
    ],
    'inventory-intel': [
      { name: 'Batch & Expiry Monitoring', detail: 'Automated FIFO tracking, shelf-life deterioration alerts, and waste audits', metric: '-28% waste' },
      { name: 'Predictive Reorder Triggers', detail: 'Machine-learned consumption curves generate vendor POs before stockouts', metric: 'Zero stockouts' },
      { name: 'Multi-Outlet Central Kitchen', detail: 'Transfer slips, transit tracking, and warehouse dispatch orchestration', metric: 'Cross-branch' },
      { name: 'Vendor Ledger & Yield Analysis', detail: 'Supplier price tracking, invoice matching, raw ingredient yield logs', metric: 'Full audit' }
    ],
    'enterprise-erp': [
      { name: 'Dual-Region Tax Ledger', detail: 'Simultaneous Indian GST & Nepali VAT compliance with automatic filing export', metric: 'Full compliance' },
      { name: 'Real-time General Ledger', detail: 'Every POS transaction, vendor payout, and payroll debit posts instantly', metric: 'Zero batch delay' },
      { name: 'Integrated HR & Biometric', detail: 'Cross-branch attendance, shift wages, overtime & statutory deductions', metric: 'Automated' },
      { name: 'Multi-Entity Consolidated P&L', detail: 'View unified group balance sheets or drill down to a single cafe kiosk', metric: '1-click drilldown' }
    ],
    'voice-ai': [
      { name: 'Inbound Reservation Agents', detail: 'Autonomous phone booking in English, Hindi, and Nepali with dialect understanding', metric: '280ms acoustic' },
      { name: 'Supplier Call Bot', detail: 'Outbound voice calls to raw material suppliers verifying price and delivery ETA', metric: 'Autonomous' },
      { name: 'Interactive Order Placement', detail: 'Phone ordering with dynamic address disambiguation and menu upselling', metric: '92% resolution' },
      { name: 'Staff Voice Assistant', detail: 'Floor staff voice commands to check inventory, split tables, or print bills', metric: 'Hands-free' }
    ],
    'predictive-ml': [
      { name: 'Rush & Weather Demand Predictor', detail: 'Correlates local festivals, rainfall, and holidays with ingredient requirements', metric: '96.4% precision' },
      { name: 'Dynamic Margin Optimization', detail: 'Identifies high-margin menu combos and highlights underperforming items', metric: '+14% margin' },
      { name: 'Predictive Maintenance Engine', detail: 'Tracks espresso machine shot counts and refrigeration thermal anomalies', metric: 'Early warning' }
    ],
    'digital-platforms': [
      { name: 'Ultra-Fast QR Ordering Web App', detail: 'Sub-400ms mobile browser ordering without app downloads', metric: '380ms P99' },
      { name: 'Native iOS & Android POS', detail: 'Offline-resilient handheld order taker that functions even when Wi-Fi drops', metric: 'Offline first' },
      { name: 'Custom Enterprise Portal', detail: 'Tailor-engineered client and franchise management control planes', metric: 'SOC 2 Grade' }
    ],
    'omni-automation': [
      { name: 'End-of-Day Auto Reconciliation', detail: 'Closes registers, matches payment gateway payouts, and alerts on variances', metric: '100% automated' },
      { name: 'WhatsApp & SMS Transaction Alerts', detail: 'E-bills, customer feedback triggers, and supplier PO confirmations', metric: 'Sub-second' },
      { name: 'Emergency Stock Dispatch Rule', detail: 'Auto-allocates inventory from sister branches during unexpected surges', metric: 'Self-healing' }
    ]
  };

  const currentModules = subModulesMap[selectedProductId] || [];

  return (
    <section id="ecosystem" className="py-24 bg-[#090B10] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300 mb-4">
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            <span>04. Integrated Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            The Infinotel Product Ecosystem
          </h2>

          <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
            Select any engine below. Notice how each tool is not an isolated SaaS silo, 
            but an integrated module of a single continuous digital nervous system.
          </p>
        </div>

        {/* Product Navigation Pills/Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar" role="tablist">
          {SYSTEM_NODES.map((node) => {
            const isSelected = node.id === selectedProductId;
            return (
              <button
                key={node.id}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedProductId(node.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                  isSelected
                    ? 'bg-slate-800 text-white border-cyan-500/50 shadow-lg shadow-cyan-950/40 ring-1 ring-cyan-400'
                    : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border-white/5 hover:border-white/10'
                }`}
              >
                <span>{iconMap[node.id]}</span>
                <span>{node.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Product Detailed Architecture Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Product Profile & Core Metrics (5 cols) */}
          <div className="lg:col-span-5 min-w-0 bg-slate-900/80 border border-white/10 rounded-2xl p-5 sm:p-8 backdrop-blur-md">
            <div className="flex items-center gap-3 mb-4">
              <div 
                className="w-10 h-10 rounded-xl flex items-center justify-center bg-black/40 border border-white/10"
                style={{ borderColor: `${selectedNode.color}40` }}
              >
                {iconMap[selectedNode.id]}
              </div>
              <div className="min-w-0">
                <span className="text-xs font-mono uppercase text-slate-400 block">{selectedNode.category}</span>
                <h3 className="text-xl font-bold text-white">{selectedNode.name}</h3>
              </div>
            </div>

            <p className="text-sm text-cyan-300 font-medium mb-3">{selectedNode.tagline}</p>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">{selectedNode.description}</p>

            {/* Sub-system Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-black/40 border border-white/5 mb-6">
              {selectedNode.metrics.map(m => (
                <div key={m.label}>
                  <div className="text-[10px] font-mono uppercase text-slate-400">{m.label}</div>
                  <div className="text-base font-bold text-white font-mono mt-0.5 tabular-nums">{m.value}</div>
                </div>
              ))}
            </div>

            {/* Interconnected System Nodes */}
            <div className="mb-6">
              <span className="text-xs font-mono uppercase text-slate-400 block mb-2">
                Real-Time Synchronized With:
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedNode.connectedTo.map(connId => {
                  const target = SYSTEM_NODES.find(n => n.id === connId);
                  return (
                    <span 
                      key={connId} 
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-800/80 border border-white/10 text-slate-300 flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{target?.name || connId}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Action CTA */}
            {selectedNode.id === 'restaurant-os' ? (
              <button
                onClick={onOpenPosDemo}
                className="w-full py-3 text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <span>Launch Interactive POS Demo Below</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => onSelectNode(selectedNode)}
                className="w-full py-3 text-xs font-bold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 border border-white/10 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <span>Inspect Technical Specification</span>
                <ChevronRight className="w-4 h-4 text-cyan-400" />
              </button>
            )}
          </div>

          {/* RIGHT: Operational Sub-Modules Pipeline (7 cols) */}
          <div className="lg:col-span-7 min-w-0 space-y-3">
            <div className="flex items-center justify-between pb-2 mb-2 text-xs font-mono text-slate-400 uppercase">
              <span>Internal Sub-Systems ({currentModules.length})</span>
              <span>Ground Truth Performance</span>
            </div>

            {currentModules.map((mod, idx) => (
              <div 
                key={mod.name}
                className="p-4 rounded-xl bg-slate-900/60 hover:bg-slate-900/90 border border-white/5 hover:border-cyan-500/30 transition-all duration-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-xs font-mono text-slate-400 mt-0.5">0{idx + 1}.</span>
                  <div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {mod.name}
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5 max-w-md">{mod.detail}</p>
                  </div>
                </div>

                <div className="shrink-0 sm:text-right">
                  <span className="px-2.5 py-1 rounded text-xs font-mono bg-cyan-950/40 border border-cyan-800/40 text-cyan-300 font-semibold tabular-nums">
                    {mod.metric}
                  </span>
                </div>
              </div>
            ))}

            {/* Ground Reality Notice */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-slate-900 to-black border border-white/10 text-xs text-slate-300 flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>
                Engineered for continuous operation with offline fallback caches. If the Internet fails in your restaurant or warehouse, Infinotel retains all transactions and synchronizes automatically upon reconnect.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
