import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  CreditCard, 
  BarChart3, 
  Key, 
  UserCheck, 
  LogOut, 
  CheckCircle2, 
  ArrowUpRight, 
  Lock, 
  QrCode, 
  Zap,
  TrendingUp,
  Activity,
  Layers,
  Copy,
  Check,
  LogIn
} from 'lucide-react';
import { LiveNotification } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { AnalyticsDashboard } from './AnalyticsDashboard';

interface ConsoleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddNotification: (notification: LiveNotification) => void;
}

export const ConsoleModal: React.FC<ConsoleModalProps> = ({
  isOpen,
  onClose,
  onAddNotification
}) => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'billing' | 'api' | 'auth'>('analytics');
  const { currentUser, userProfile, logout, setDemoPersona, openAuthModal } = useAuth();

  // Payment Processing State
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'esewa'>('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('992');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // API Key State
  const [copiedKey, setCopiedKey] = useState(false);
  const apiKey = 'srv_live_9a8f27c3d1e0b54e7f82';

  if (!isOpen) return null;

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessingPayment(true);
    setPaymentSuccess(false);

    setTimeout(() => {
      setIsProcessingPayment(false);
      setPaymentSuccess(true);

      const notif: LiveNotification = {
        id: `notif-pay-${Date.now()}`,
        timestamp: 'Just now',
        source: 'Security',
        message: `Enterprise subscription renewed successfully (₹49,000 via ${paymentMethod.toUpperCase()}). Payment token settled.`,
        region: 'Global',
        type: 'success',
        read: false
      };
      onAddNotification(notif);
    }, 1200);
  };

  const handleCopyApiKey = () => {
    navigator.clipboard?.writeText(apiKey);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const currentDisplayName = currentUser?.displayName || userProfile?.displayName || 'Infinotel Executive';
  const currentEmail = currentUser?.email || userProfile?.email || 'saurav.suman.adtu@gmail.com';
  const currentRole = userProfile?.role ? userProfile.role.toUpperCase() : 'FOUNDER';
  const currentOrg = userProfile?.organization || 'Infinotel Private Limited (India & Nepal Operations)';

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="console-title"
    >
      <div className="relative w-full max-w-4xl bg-[#090C14] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/60">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 id="console-title" className="text-sm font-bold text-white flex items-center gap-2">
                <span>Infinotel Cloud Console</span>
                <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-500/20">
                  {currentRole}
                </span>
              </h2>
              <span className="text-xs text-slate-400 font-mono">
                {currentOrg}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-slate-300 bg-black/40 px-3 py-1 rounded-lg border border-white/5">
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="truncate max-w-[140px]">{currentDisplayName}</span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close console"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-white/10 bg-slate-950/40 text-xs font-medium">
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-4 py-2.5 border-b-2 font-semibold transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'analytics'
                ? 'border-cyan-400 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Intuitive Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab('billing')}
            className={`px-4 py-2.5 border-b-2 font-semibold transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'billing'
                ? 'border-cyan-400 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Subscription & Payments</span>
          </button>

          <button
            onClick={() => setActiveTab('api')}
            className={`px-4 py-2.5 border-b-2 font-semibold transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'api'
                ? 'border-cyan-400 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Key className="w-3.5 h-3.5" />
            <span>API & Webhooks</span>
          </button>

          <button
            onClick={() => setActiveTab('auth')}
            className={`px-4 py-2.5 border-b-2 font-semibold transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'auth'
                ? 'border-cyan-400 text-white'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>User Persona</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: INTUITIVE ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-4 animate-in fade-in">
              <AnalyticsDashboard isCompact={true} />
            </div>
          )}

          {/* TAB 2: SUBSCRIPTION & SECURE PAYMENT PROCESSING */}
          {activeTab === 'billing' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="p-5 rounded-xl bg-slate-900/60 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono uppercase text-cyan-400 block mb-1">Active Plan</span>
                  <h3 className="text-lg font-bold text-white">Infinotel Enterprise Mesh (Full Ecosystem)</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Includes Restaurant OS, Inventory Intelligence, Voice AI, and ERP Ledger</p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold font-mono text-white">₹49,000 <span className="text-xs font-normal text-slate-400">/mo</span></div>
                  <span className="text-[10px] text-emerald-400 font-mono">Next cycle: Oct 15, 2026</span>
                </div>
              </div>

              {/* Secure Payment Processing Form */}
              <div className="p-6 rounded-xl bg-black/40 border border-white/10">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-emerald-400" />
                    <h4 className="text-sm font-bold text-white">Secure Payment Processing Checkout</h4>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">256-BIT ENCRYPTION</span>
                </div>

                {paymentSuccess ? (
                  <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs space-y-2">
                    <div className="font-bold flex items-center gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Payment Verified & Account Settled</span>
                    </div>
                    <p className="text-slate-300">
                      Payment ID: <span className="font-mono text-emerald-200">pay_srv_8829147</span>. Automatic tax invoice issued (GST/VAT compliant).
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleProcessPayment} className="space-y-4">
                    {/* Method Selector */}
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`p-3 rounded-lg border text-left cursor-pointer ${
                          paymentMethod === 'card'
                            ? 'bg-slate-800 border-cyan-400 text-white font-semibold'
                            : 'bg-slate-900 border-white/5 text-slate-400'
                        }`}
                      >
                        <CreditCard className="w-4 h-4 mb-1 text-cyan-400" />
                        <div>Card (Global)</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('upi')}
                        className={`p-3 rounded-lg border text-left cursor-pointer ${
                          paymentMethod === 'upi'
                            ? 'bg-slate-800 border-cyan-400 text-white font-semibold'
                            : 'bg-slate-900 border-white/5 text-slate-400'
                        }`}
                      >
                        <QrCode className="w-4 h-4 mb-1 text-emerald-400" />
                        <div>UPI / QR (India)</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('esewa')}
                        className={`p-3 rounded-lg border text-left cursor-pointer ${
                          paymentMethod === 'esewa'
                            ? 'bg-slate-800 border-cyan-400 text-white font-semibold'
                            : 'bg-slate-900 border-white/5 text-slate-400'
                        }`}
                      >
                        <Zap className="w-4 h-4 mb-1 text-pink-400" />
                        <div>eSewa/Khalti (Nepal)</div>
                      </button>
                    </div>

                    {paymentMethod === 'card' && (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="sm:col-span-2">
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">Card Number</label>
                          <input
                            type="text"
                            value={cardNumber}
                            onChange={e => setCardNumber(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/10 text-white text-xs font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-mono text-slate-400 mb-1">Expiry & CVC</label>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={e => setCardExpiry(e.target.value)}
                              className="w-1/2 px-2 py-2 rounded-lg bg-black/60 border border-white/10 text-white text-xs font-mono text-center"
                            />
                            <input
                              type="text"
                              value={cardCvc}
                              onChange={e => setCardCvc(e.target.value)}
                              className="w-1/2 px-2 py-2 rounded-lg bg-black/60 border border-white/10 text-white text-xs font-mono text-center"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'upi' && (
                      <div className="p-3 rounded-lg bg-slate-900 border border-white/5 text-xs text-slate-300">
                        <label className="block text-[11px] font-mono text-slate-400 mb-1">Virtual Payment Address (VPA)</label>
                        <input
                          type="text"
                          defaultValue="infinotel.enterprise@icici"
                          className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/10 text-white text-xs font-mono"
                        />
                      </div>
                    )}

                    {paymentMethod === 'esewa' && (
                      <div className="p-3 rounded-lg bg-slate-900 border border-white/5 text-xs text-slate-300">
                        <label className="block text-[11px] font-mono text-slate-400 mb-1">eSewa / Khalti Mobile Number (Nepal)</label>
                        <input
                          type="text"
                          defaultValue="+977 9801234567"
                          className="w-full px-3 py-2 rounded-lg bg-black/60 border border-white/10 text-white text-xs font-mono"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isProcessingPayment}
                      className="w-full py-2.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/20 active:scale-98"
                    >
                      {isProcessingPayment ? (
                        <span>Simulating Cryptographic Settlement...</span>
                      ) : (
                        <>
                          <Lock className="w-3.5 h-3.5" />
                          <span>Process Secure Payment (₹49,000)</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: API & WEBHOOKS */}
          {activeTab === 'api' && (
            <div className="space-y-4 animate-in fade-in">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-2">
                <span className="text-xs font-mono uppercase text-slate-400 block">Production API Secret Token</span>
                <div className="flex items-center gap-2">
                  <div className="flex-1 p-2.5 rounded-lg bg-black/60 border border-white/10 font-mono text-xs text-cyan-300 select-all">
                    {apiKey}
                  </div>
                  <button
                    onClick={handleCopyApiKey}
                    className="p-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    title="Copy API Key"
                  >
                    {copiedKey ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/5 space-y-2 text-xs">
                <span className="font-mono uppercase text-slate-400 block">Subscribed Webhook Endpoints</span>
                <div className="p-2 rounded bg-black/40 border border-white/5 font-mono text-slate-300 flex items-center justify-between">
                  <span>POST https://api.yourdomain.com/v1/infinotel/pos-events</span>
                  <span className="text-emerald-400">ACTIVE</span>
                </div>
                <div className="p-2 rounded bg-black/40 border border-white/5 font-mono text-slate-300 flex items-center justify-between">
                  <span>POST https://api.yourdomain.com/v1/infinotel/inventory-deplete</span>
                  <span className="text-emerald-400">ACTIVE</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: USER PERSONA / AUTH SWITCHER */}
          {activeTab === 'auth' && (
            <div className="space-y-6 animate-in fade-in">
              {/* Active Session Overview */}
              <div className="p-4 rounded-xl bg-slate-900/60 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-mono uppercase text-slate-400 block mb-0.5">
                    {currentUser ? 'Firebase Authenticated Session' : 'Active Workspace Profile'}
                  </span>
                  <div className="font-bold text-white text-base flex items-center gap-2">
                    <span>{currentDisplayName}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-500/20 text-cyan-300 font-mono font-normal">
                      {currentRole}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 font-mono mt-0.5">
                    {currentEmail} · {currentOrg}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {currentUser ? (
                    <button
                      onClick={logout}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-rose-300 bg-rose-950/40 hover:bg-rose-900/40 border border-rose-500/30 transition-colors flex items-center gap-1.5 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => openAuthModal('signin')}
                      className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-cyan-500 hover:bg-cyan-400 transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm shadow-cyan-500/20"
                    >
                      <LogIn className="w-3.5 h-3.5" />
                      <span>Sign In with Firebase</span>
                    </button>
                  )}
                </div>
              </div>

              <div>
                <span className="text-xs font-mono uppercase text-slate-400 block mb-3">
                  Or Test Alternate Operational Roles:
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => setDemoPersona('founder')}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      currentRole === 'FOUNDER'
                        ? 'bg-slate-800 border-cyan-400 ring-1 ring-cyan-400'
                        : 'bg-slate-900/60 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className="font-bold text-sm text-white">Founder / Executive</div>
                    <div className="text-xs text-cyan-300 mt-1">Infinotel Leadership</div>
                    <div className="text-[10px] text-slate-400 font-mono mt-1">Full cross-border root access</div>
                  </button>

                  <button
                    onClick={() => setDemoPersona('manager')}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      currentRole === 'MANAGER'
                        ? 'bg-slate-800 border-cyan-400 ring-1 ring-cyan-400'
                        : 'bg-slate-900/60 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className="font-bold text-sm text-white">Restaurant GM (Kathmandu)</div>
                    <div className="text-xs text-pink-300 mt-1">Aarav Thapa</div>
                    <div className="text-[10px] text-slate-400 font-mono mt-1">Floor POS, Voice AI, Nepal VAT</div>
                  </button>

                  <button
                    onClick={() => setDemoPersona('operator')}
                    className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      currentRole === 'OPERATOR'
                        ? 'bg-slate-800 border-cyan-400 ring-1 ring-cyan-400'
                        : 'bg-slate-900/60 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className="font-bold text-sm text-white">Inventory Director (Delhi)</div>
                    <div className="text-xs text-blue-300 mt-1">Pooja Deshmukh</div>
                    <div className="text-[10px] text-slate-400 font-mono mt-1">Warehouse POs & Supplier Ledger</div>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
