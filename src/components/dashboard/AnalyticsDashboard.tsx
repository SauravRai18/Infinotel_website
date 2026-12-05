import React, { useState, useEffect, useMemo } from 'react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { SYSTEM_NODES } from '../../data/mockData';
import { SystemNode, SystemNodeId } from '../../types';
import { 
  BarChart3, 
  TrendingUp, 
  Activity, 
  ArrowUpRight, 
  RefreshCw, 
  Download, 
  Layers, 
  Zap, 
  ShieldCheck, 
  Globe,
  SlidersHorizontal,
  Clock
} from 'lucide-react';

interface AnalyticsDashboardProps {
  onSelectNode?: (node: SystemNode) => void;
  className?: string;
  isCompact?: boolean;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  onSelectNode,
  className = '',
  isCompact = false
}) => {
  const [selectedNodeFilter, setSelectedNodeFilter] = useState<string>('all');
  const [timeRange, setTimeRange] = useState<'today' | '7d' | '30d'>('today');
  const [isLiveStreaming, setIsLiveStreaming] = useState(true);
  const [liveTick, setLiveTick] = useState(0);

  // Periodic heartbeat tick to simulate streaming real-time telemetry
  useEffect(() => {
    if (!isLiveStreaming) return;
    const interval = setInterval(() => {
      setLiveTick(prev => (prev + 1) % 100);
    }, 4000);
    return () => clearInterval(interval);
  }, [isLiveStreaming]);

  // Simulated Hourly Transaction & GMV data for Recharts AreaChart
  const hourlyData = useMemo(() => {
    const jitter = isLiveStreaming ? (liveTick % 5) * 1200 : 0;
    return [
      { time: '08:00', actualGMV: 42000, projectedGMV: 38000, posTickets: 68, voiceBookings: 12 },
      { time: '10:00', actualGMV: 118000, projectedGMV: 110000, posTickets: 184, voiceBookings: 34 },
      { time: '12:00', actualGMV: 390000, projectedGMV: 375000, posTickets: 512, voiceBookings: 88 },
      { time: '14:00', actualGMV: 620000, projectedGMV: 640000, posTickets: 780, voiceBookings: 120 },
      { time: '16:00', actualGMV: 480000, projectedGMV: 460000, posTickets: 620, voiceBookings: 76 },
      { time: '18:00', actualGMV: 920000, projectedGMV: 890000, posTickets: 1140, voiceBookings: 182 },
      { time: '20:00', actualGMV: 1420000 + jitter, projectedGMV: 1380000, posTickets: 1690, voiceBookings: 240 },
      { time: '22:00', actualGMV: 780000, projectedGMV: 790000, posTickets: 980, voiceBookings: 110 },
      { time: '00:00', actualGMV: 180000, projectedGMV: 170000, posTickets: 240, voiceBookings: 28 },
    ];
  }, [isLiveStreaming, liveTick]);

  // System Node throughput data for Recharts BarChart
  const nodeThroughputData = useMemo(() => {
    return [
      { name: 'Restaurant OS', opsPerSec: 1420, activeTerminals: 2400, color: '#06B6D4' },
      { name: 'Inventory Intel', opsPerSec: 890, activeTerminals: 1120, color: '#3B82F6' },
      { name: 'Enterprise ERP', opsPerSec: 640, activeTerminals: 820, color: '#8B5CF6' },
      { name: 'Voice AI', opsPerSec: 480, activeTerminals: 540, color: '#EC4899' },
      { name: 'Predictive ML', opsPerSec: 320, activeTerminals: 380, color: '#10B981' },
      { name: 'Digital Apps', opsPerSec: 1100, activeTerminals: 1890, color: '#6366F1' },
      { name: 'Omni-Automation', opsPerSec: 940, activeTerminals: 1450, color: '#F59E0B' }
    ];
  }, []);

  // Latency telemetry comparison data for Recharts LineChart
  const latencyData = useMemo(() => {
    return [
      { timestamp: '14:20', delhiToKathmandu: 12.2, intraCityMesh: 4.1, edgeGateway: 2.3 },
      { timestamp: '14:21', delhiToKathmandu: 11.8, intraCityMesh: 3.9, edgeGateway: 2.1 },
      { timestamp: '14:22', delhiToKathmandu: 13.4, intraCityMesh: 4.4, edgeGateway: 2.5 },
      { timestamp: '14:23', delhiToKathmandu: 11.2, intraCityMesh: 3.8, edgeGateway: 2.0 },
      { timestamp: '14:24', delhiToKathmandu: 12.0, intraCityMesh: 4.0, edgeGateway: 2.2 },
      { timestamp: '14:25', delhiToKathmandu: 11.6, intraCityMesh: 3.7, edgeGateway: 2.1 },
      { timestamp: '14:26', delhiToKathmandu: 12.4, intraCityMesh: 4.2, edgeGateway: 2.4 },
    ];
  }, [liveTick]);

  // Operational Load distribution for PieChart
  const distributionData = [
    { name: 'Hospitality & POS', value: 38, color: '#06B6D4' },
    { name: 'Supply Chain & Stock', value: 24, color: '#3B82F6' },
    { name: 'Voice & Agents', value: 16, color: '#EC4899' },
    { name: 'Core Ledger & ERP', value: 14, color: '#8B5CF6' },
    { name: 'Machine Learning', value: 8, color: '#10B981' }
  ];

  // Custom Dark Futuristic Tooltip Component
  const CustomDarkTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="p-3 rounded-xl bg-[#090C15]/95 border border-white/10 shadow-2xl backdrop-blur-md text-xs font-mono">
          <div className="text-slate-400 text-[10px] uppercase mb-1.5 border-b border-white/5 pb-1">
            Timestamp: <span className="text-white font-bold">{label}</span>
          </div>
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center justify-between gap-4 py-0.5">
              <span className="text-slate-300 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                <span>{entry.name}:</span>
              </span>
              <span className="font-bold text-white tabular-nums">
                {typeof entry.value === 'number' && entry.name.toLowerCase().includes('gmv')
                  ? `₹${entry.value.toLocaleString()}`
                  : `${entry.value.toLocaleString()}${entry.unit || ''}`}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      ["Timestamp,Actual_GMV_INR,Projected_GMV_INR,POS_Tickets,Voice_Bookings"]
        .concat(hourlyData.map(d => `${d.time},${d.actualGMV},${d.projectedGMV},${d.posTickets},${d.voiceBookings}`))
        .join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `infinotel_analytics_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="analytics" className={`relative overflow-hidden bg-[#090B10] text-slate-100 ${isCompact ? 'py-4' : 'py-24'} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        {!isCompact && (
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300 mb-4">
                <BarChart3 className="w-3.5 h-3.5 text-cyan-400" />
                <span>Telemetry & Executive Cockpit</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Enterprise Analytics Dashboard
              </h2>

              <p className="mt-3 text-base text-slate-400 max-w-2xl leading-relaxed">
                Sub-millisecond performance telemetry synthesized across our 7 interconnected system nodes, 
                monitoring transactions across India and Nepal.
              </p>
            </div>

            {/* Dashboard Action Controls */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Live Streaming Toggle */}
              <button
                onClick={() => setIsLiveStreaming(!isLiveStreaming)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono transition-all flex items-center gap-2 cursor-pointer border ${
                  isLiveStreaming
                    ? 'bg-cyan-950/40 border-cyan-500/40 text-cyan-300 shadow-sm shadow-cyan-950/40'
                    : 'bg-slate-900/60 border-white/10 text-slate-400'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isLiveStreaming ? 'bg-cyan-400 animate-ping' : 'bg-slate-500'}`} />
                <span>{isLiveStreaming ? 'Live Bus Connected' : 'Stream Paused'}</span>
              </button>

              {/* Time Range Filter */}
              <div className="flex items-center p-1 rounded-xl bg-slate-900/80 border border-white/10 text-xs font-medium">
                {(['today', '7d', '30d'] as const).map(range => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1 rounded-lg uppercase font-mono text-[11px] transition-colors cursor-pointer ${
                      timeRange === range
                        ? 'bg-slate-800 text-white font-bold shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {range === 'today' ? 'Live Today' : range}
                  </button>
                ))}
              </div>

              {/* CSV Export */}
              <button
                onClick={handleExportCSV}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-white/10 transition-colors flex items-center gap-1.5 cursor-pointer"
                title="Export metrics to CSV"
              >
                <Download className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline">Export CSV</span>
              </button>
            </div>
          </div>
        )}

        {/* Top Summary Stat Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 hover:border-cyan-500/30 transition-all shadow-lg shadow-black/40">
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
              <span>GROSS VOLUME (GMV)</span>
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white tabular-nums">
              ₹4,820,400
            </div>
            <div className="flex items-center justify-between mt-2 text-[11px] font-mono">
              <span className="text-emerald-400 font-semibold">+14.2% vs yesterday</span>
              <span className="text-slate-400">NPR रू 7.71M eq</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 hover:border-blue-500/30 transition-all shadow-lg shadow-black/40">
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
              <span>CONNECTED TERMINALS</span>
              <Activity className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-cyan-400 tabular-nums">
              4,890
            </div>
            <div className="flex items-center justify-between mt-2 text-[11px] font-mono">
              <span className="text-slate-300">99.99% Online Uptime</span>
              <span className="text-emerald-400">Zero Drop</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 hover:border-pink-500/30 transition-all shadow-lg shadow-black/40">
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
              <span>VOICE AI RESOLUTION</span>
              <Zap className="w-3.5 h-3.5 text-pink-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-pink-400 tabular-nums">
              94.1%
            </div>
            <div className="flex items-center justify-between mt-2 text-[11px] font-mono">
              <span className="text-slate-300">1,842 calls resolved</span>
              <span className="text-pink-300">280ms P99</span>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/70 border border-white/10 hover:border-purple-500/30 transition-all shadow-lg shadow-black/40">
            <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
              <span>CROSS-BORDER SYNC</span>
              <Globe className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-400 tabular-nums">
              11.8ms
            </div>
            <div className="flex items-center justify-between mt-2 text-[11px] font-mono">
              <span className="text-slate-300">Delhi ↔ Kathmandu</span>
              <span className="text-purple-300">0.00% audit var</span>
            </div>
          </div>
        </div>

        {/* System Node Selector Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          <span className="text-xs font-mono text-slate-400 uppercase tracking-wider mr-2 shrink-0">
            Node Filter:
          </span>
          <button
            onClick={() => setSelectedNodeFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border ${
              selectedNodeFilter === 'all'
                ? 'bg-slate-800 text-white border-cyan-400 shadow-sm shadow-cyan-950/40 ring-1 ring-cyan-400'
                : 'bg-slate-900/60 text-slate-400 hover:text-white border-white/5'
            }`}
          >
            All Systems (Unified Bus)
          </button>

          {SYSTEM_NODES.map(node => (
            <button
              key={node.id}
              onClick={() => {
                setSelectedNodeFilter(node.id);
                if (onSelectNode) onSelectNode(node);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer border flex items-center gap-1.5 ${
                selectedNodeFilter === node.id
                  ? 'bg-slate-800 text-white border-cyan-400 shadow-sm ring-1 ring-cyan-400'
                  : 'bg-slate-900/60 text-slate-400 hover:text-white border-white/5'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: node.color }} />
              <span>{node.name}</span>
            </button>
          ))}
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          {/* Main AreaChart: Volume & Projection (8 cols) */}
          <div className="lg:col-span-8 min-w-0 p-4 sm:p-6 rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-md shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-white/10 mb-6 gap-2">
              <div>
                <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                  Hourly Gross Volume Velocity (INR ₹)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Actual settled transactions vs AI predictive demand curve
                </p>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  <span className="text-slate-300">Actual Revenue</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                  <span className="text-slate-300">Predictive Model</span>
                </span>
              </div>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="actualGmvGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#06B6D4" stopOpacity={0.0} />
                    </linearGradient>
                    <linearGradient id="projectedGmvGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#64748B" 
                    fontSize={11} 
                    tickLine={false} 
                    axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                  />
                  <YAxis 
                    stroke="#64748B" 
                    fontSize={11} 
                    tickLine={false} 
                    axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                    tickFormatter={(val) => `₹${(val / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomDarkTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="actualGMV" 
                    name="Actual GMV" 
                    stroke="#06B6D4" 
                    strokeWidth={2.5} 
                    fillOpacity={1} 
                    fill="url(#actualGmvGrad)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="projectedGMV" 
                    name="Projected Demand" 
                    stroke="#3B82F6" 
                    strokeWidth={1.5} 
                    strokeDasharray="4 4" 
                    fillOpacity={1} 
                    fill="url(#projectedGmvGrad)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-between pt-4 mt-2 border-t border-white/5 text-[11px] font-mono text-slate-400">
              <span>Peak Hour Rush: 20:00 (Kathmandu Valley + Delhi NCR)</span>
              <span className="text-cyan-400 font-semibold">Forecast Variance: ±1.8%</span>
            </div>
          </div>

          {/* Operational Load Breakdown: Donut Chart (4 cols) */}
          <div className="lg:col-span-4 min-w-0 p-4 sm:p-6 rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-md shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                  Load by Subsystem
                </h3>
                <span className="text-[10px] font-mono text-cyan-300 px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-500/20">
                  BALANCED
                </span>
              </div>

              <div className="h-48 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={distributionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={75}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {distributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#090B10" strokeWidth={2} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomDarkTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Legend List */}
              <div className="space-y-2 text-xs font-mono mt-2">
                {distributionData.map(item => (
                  <div key={item.name} className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-300">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span>{item.name}</span>
                    </span>
                    <span className="font-bold text-white tabular-nums">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/5 mt-4 text-[11px] text-slate-400">
              Automatic load balancing across edge gateway nodes.
            </div>
          </div>
        </div>

        {/* Secondary Charts: Throughput BarChart & Cross-Border Latency LineChart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* BarChart: Operations / sec by Node (6 cols) */}
          <div className="lg:col-span-6 min-w-0 p-4 sm:p-6 rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-md shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div>
                <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                  System Node Throughput (Ops / sec)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Real-time load distributed across mesh layers</p>
              </div>
              <span className="text-xs font-mono text-emerald-400 font-semibold">5,870 Total Ops/s</span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={nodeThroughputData} margin={{ top: 10, right: 10, left: -10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                  <XAxis 
                    dataKey="name" 
                    stroke="#64748B" 
                    fontSize={10} 
                    interval={0} 
                    angle={-20} 
                    textAnchor="end"
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="#64748B" 
                    fontSize={11} 
                    tickLine={false} 
                    axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                  />
                  <Tooltip content={<CustomDarkTooltip />} />
                  <Bar dataKey="opsPerSec" name="Ops/sec" radius={[4, 4, 0, 0]}>
                    {nodeThroughputData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* LineChart: P99 Mesh Latency Telemetry (6 cols) */}
          <div className="lg:col-span-6 min-w-0 p-4 sm:p-6 rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-md shadow-xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <div>
                <h3 className="text-sm font-bold text-white font-mono uppercase tracking-wider">
                  Cross-Border Latency (ms)
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">Sub-second synchronization between regional nodes</p>
              </div>
              <span className="text-xs font-mono text-cyan-400 font-semibold">&lt;14ms SLA Guarantee</span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={latencyData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
                  <XAxis 
                    dataKey="timestamp" 
                    stroke="#64748B" 
                    fontSize={11} 
                    tickLine={false} 
                    axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                  />
                  <YAxis 
                    stroke="#64748B" 
                    fontSize={11} 
                    tickLine={false} 
                    domain={[0, 20]} 
                    unit="ms" 
                    axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                  />
                  <Tooltip content={<CustomDarkTooltip />} />
                  <Line 
                    type="monotone" 
                    dataKey="delhiToKathmandu" 
                    name="Delhi ↔ Kathmandu" 
                    unit="ms" 
                    stroke="#06B6D4" 
                    strokeWidth={2} 
                    dot={{ fill: '#06B6D4', r: 3 }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="intraCityMesh" 
                    name="Intra-City Cluster" 
                    unit="ms" 
                    stroke="#3B82F6" 
                    strokeWidth={1.5} 
                    dot={{ fill: '#3B82F6', r: 2 }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="edgeGateway" 
                    name="Edge Device Gateway" 
                    unit="ms" 
                    stroke="#10B981" 
                    strokeWidth={1.5} 
                    strokeDasharray="3 3" 
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
