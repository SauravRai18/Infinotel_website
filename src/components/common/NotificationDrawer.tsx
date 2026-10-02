import React from 'react';
import { X, Bell, CheckCheck, Trash2, ShieldCheck, UtensilsCrossed, Boxes, Mic, BookOpen } from 'lucide-react';
import { LiveNotification } from '../../types';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: LiveNotification[];
  onMarkAllRead: () => void;
  onClearAll: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead,
  onClearAll
}) => {
  if (!isOpen) return null;

  const iconForSource = (source: string) => {
    switch (source) {
      case 'Restaurant OS': return <UtensilsCrossed className="w-3.5 h-3.5 text-cyan-400" />;
      case 'Inventory': return <Boxes className="w-3.5 h-3.5 text-blue-400" />;
      case 'Voice AI': return <Mic className="w-3.5 h-3.5 text-pink-400" />;
      case 'ERP': return <BookOpen className="w-3.5 h-3.5 text-purple-400" />;
      default: return <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />;
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notif-drawer-title"
    >
      <div className="w-full max-w-md bg-[#0A0D16] border-l border-white/10 h-full flex flex-col justify-between shadow-2xl">
        {/* Top Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <Bell className="w-4 h-4 text-cyan-400" />
            <h2 id="notif-drawer-title" className="text-sm font-bold text-white font-mono uppercase">
              Real-Time System Events
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onMarkAllRead}
              className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
              title="Mark all as read"
            >
              <CheckCheck className="w-4 h-4" />
            </button>
            <button
              onClick={onClearAll}
              className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
              title="Clear all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded hover:bg-slate-800 transition-colors"
              aria-label="Close notification drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="p-4 flex-1 overflow-y-auto space-y-3">
          {notifications.length === 0 ? (
            <div className="text-center py-16 text-slate-500 font-mono text-xs">
              No new telemetry events
            </div>
          ) : (
            notifications.map(n => (
              <div 
                key={n.id}
                className={`p-3.5 rounded-xl border transition-all text-xs ${
                  n.read 
                    ? 'bg-slate-900/40 border-white/5 opacity-75' 
                    : 'bg-slate-900/80 border-cyan-500/30 shadow-md shadow-cyan-950/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    {iconForSource(n.source)}
                    <span className="font-bold text-white font-mono">{n.source}</span>
                    <span className="text-[10px] text-slate-400">· {n.region}</span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-400">{n.timestamp}</span>
                </div>
                <p className="text-slate-300 leading-relaxed font-sans">{n.message}</p>
              </div>
            ))
          )}
        </div>

        {/* Bottom Drawer Bar */}
        <div className="p-4 border-t border-white/10 bg-slate-950/60 text-[11px] font-mono text-slate-400 flex items-center justify-between">
          <span>EVENT STREAM: CONNECTED</span>
          <span className="text-emerald-400">P99: 11ms</span>
        </div>
      </div>
    </div>
  );
};
