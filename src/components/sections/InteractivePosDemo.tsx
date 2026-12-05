import React, { useState } from 'react';
import { PosTable, InventoryItem, LiveNotification } from '../../types';
import { 
  UtensilsCrossed, 
  CreditCard, 
  CheckCircle2, 
  RefreshCw, 
  Plus, 
  Minus, 
  TrendingDown, 
  Boxes, 
  Receipt,
  QrCode,
  Zap,
  Sparkles
} from 'lucide-react';

interface InteractivePosDemoProps {
  tables: PosTable[];
  inventory: InventoryItem[];
  onTableUpdate: (updatedTables: PosTable[], updatedInventory: InventoryItem[], newNotification?: LiveNotification) => void;
}

export const InteractivePosDemo: React.FC<InteractivePosDemoProps> = ({
  tables,
  inventory,
  onTableUpdate
}) => {
  const [selectedTableId, setSelectedTableId] = useState<string>('T-01');
  const [paymentMethod, setPaymentMethod] = useState<'eSewa' | 'Khalti' | 'UPI' | 'Cash'>('eSewa');
  const [lastSettlement, setLastSettlement] = useState<{ table: string; amount: number; time: string } | null>(null);
  const [deductionFeedback, setDeductionFeedback] = useState<string | null>(null);

  const selectedTable = tables.find(t => t.id === selectedTableId) || tables[0];

  // Menu items available to add to table order
  const quickMenuItems = [
    {
      name: 'Himalayan Truffle Momo',
      price: 420,
      ingredients: [
        { name: 'Momo Wrappers', deduct: 6, unit: 'pcs' },
        { name: 'Himalayan Truffle Sauce', deduct: 30, unit: 'g' }
      ]
    },
    {
      name: 'Artisan Basmati Biryani',
      price: 500,
      ingredients: [
        { name: 'Aged Basmati Rice', deduct: 200, unit: 'g' },
        { name: 'Saffron & Spices', deduct: 5, unit: 'g' }
      ]
    },
    {
      name: 'Organic Darjeeling Tea',
      price: 180,
      ingredients: [
        { name: 'Organic Darjeeling Tea', deduct: 15, unit: 'g' }
      ]
    },
    {
      name: 'Cold Brew Reserve',
      price: 240,
      ingredients: [
        { name: 'Robusta Espresso Beans', deduct: 25, unit: 'g' }
      ]
    }
  ];

  // Add item to active table
  const handleAddItem = (item: typeof quickMenuItems[0]) => {
    const updatedTables = tables.map(t => {
      if (t.id !== selectedTable.id) return t;

      const existingOrderIndex = t.currentOrders.findIndex(o => o.name === item.name);
      let updatedOrders = [...t.currentOrders];

      if (existingOrderIndex >= 0) {
        updatedOrders[existingOrderIndex] = {
          ...updatedOrders[existingOrderIndex],
          quantity: updatedOrders[existingOrderIndex].quantity + 1
        };
      } else {
        updatedOrders.push({
          id: `ord-${Date.now()}`,
          name: item.name,
          quantity: 1,
          price: item.price,
          ingredients: item.ingredients
        });
      }

      return {
        ...t,
        status: 'occupied' as const,
        activeBill: t.activeBill + item.price,
        currentOrders: updatedOrders
      };
    });

    onTableUpdate(updatedTables, inventory);
  };

  // Process settlement & deduct inventory
  const handleSettleBill = () => {
    if (selectedTable.activeBill === 0 || selectedTable.currentOrders.length === 0) return;

    // 1. Calculate required inventory deductions from orders
    const deductions: Record<string, number> = {};
    selectedTable.currentOrders.forEach(order => {
      order.ingredients.forEach(ing => {
        const totalDeduct = ing.deduct * order.quantity;
        deductions[ing.name] = (deductions[ing.name] || 0) + totalDeduct;
      });
    });

    // 2. Deduct from inventory
    const updatedInventory = inventory.map(invItem => {
      if (deductions[invItem.name]) {
        const newStock = Math.max(0, Number((invItem.currentStock - deductions[invItem.name]).toFixed(1)));
        return {
          ...invItem,
          currentStock: newStock,
          status: newStock <= invItem.threshold ? ('low' as const) : ('optimal' as const)
        };
      }
      return invItem;
    });

    // 3. Mark table available & reset bill
    const settledAmount = selectedTable.activeBill;
    const settledTableName = selectedTable.name;

    const updatedTables = tables.map(t => {
      if (t.id === selectedTable.id) {
        return {
          ...t,
          status: 'available' as const,
          activeBill: 0,
          currentOrders: []
        };
      }
      return t;
    });

    const newNotification: LiveNotification = {
      id: `notif-${Date.now()}`,
      timestamp: 'Just now',
      source: 'Restaurant OS',
      message: `${settledTableName} billed ₹${settledAmount.toLocaleString()} via ${paymentMethod}. Real-time inventory deducted.`,
      region: 'India',
      type: 'success',
      read: false
    };

    setLastSettlement({
      table: settledTableName,
      amount: settledAmount,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    });

    const summaryItems = Object.entries(deductions).map(([name, amt]) => `${name} (-${amt})`).join(', ');
    setDeductionFeedback(`Automated Ledger: Deducted ${summaryItems}`);

    setTimeout(() => {
      setDeductionFeedback(null);
    }, 4500);

    onTableUpdate(updatedTables, updatedInventory, newNotification);
  };

  // Reset table with demo orders if empty
  const handleResetDemoTable = () => {
    const updatedTables = tables.map(t => {
      if (t.id === selectedTable.id) {
        return {
          ...t,
          status: 'occupied' as const,
          activeBill: 1340,
          guests: 3,
          currentOrders: [
            {
              id: `ord-demo-1`,
              name: 'Himalayan Truffle Momo',
              quantity: 2,
              price: 420,
              ingredients: [
                { name: 'Momo Wrappers', deduct: 12, unit: 'pcs' },
                { name: 'Himalayan Truffle Sauce', deduct: 60, unit: 'g' }
              ]
            },
            {
              id: `ord-demo-2`,
              name: 'Artisan Basmati Biryani',
              quantity: 1,
              price: 500,
              ingredients: [
                { name: 'Aged Basmati Rice', deduct: 200, unit: 'g' },
                { name: 'Saffron & Spices', deduct: 5, unit: 'g' }
              ]
            }
          ]
        };
      }
      return t;
    });

    onTableUpdate(updatedTables, inventory);
  };

  return (
    <section id="restaurant-pos" className="py-24 bg-[#090B10] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs text-slate-300 mb-4">
            <UtensilsCrossed className="w-3.5 h-3.5 text-cyan-400" />
            <span>02. Ground-Truth Operational Link</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            Interactive POS & Live Inventory Telemetry
          </h2>

          <p className="mt-3 text-base text-slate-300 leading-relaxed">
            Click any dining table below, add kitchen items, and press 
            <span className="text-cyan-300 font-semibold"> Settle & Bill</span>. 
            Watch the linked inventory ledger automatically deduct ingredients in real-time.
          </p>
        </div>

        {/* Live POS Interface Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: Floor Plan Table Grid (4 cols) */}
          <div className="lg:col-span-4 min-w-0 bg-slate-900/80 border border-white/10 rounded-2xl p-4 sm:p-5 backdrop-blur-md">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Dining Floor Plan</h3>
                <span className="text-xs text-slate-400">Live Table States</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                5 Tables Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {tables.map(table => {
                const isSelected = table.id === selectedTableId;
                const statusStyles = {
                  occupied: 'border-cyan-500/40 bg-cyan-950/20 text-cyan-300',
                  billing: 'border-amber-500/40 bg-amber-950/20 text-amber-300',
                  available: 'border-slate-800 bg-slate-900/40 text-slate-400',
                  reserved: 'border-purple-500/40 bg-purple-950/20 text-purple-300'
                };

                return (
                  <button
                    key={table.id}
                    onClick={() => setSelectedTableId(table.id)}
                    className={`p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer relative group ${
                      statusStyles[table.status]
                    } ${isSelected ? 'ring-2 ring-cyan-400 bg-slate-800/90 shadow-lg shadow-cyan-950/40' : 'hover:border-slate-600'}`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-sm text-white">{table.name}</span>
                      <span className="text-[10px] font-mono capitalize px-1.5 py-0.5 rounded bg-black/40">
                        {table.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs mt-2 text-slate-300 font-mono">
                      <span>{table.capacity} Seats</span>
                      <span className="font-semibold text-white tabular-nums">
                        {table.activeBill > 0 ? `₹${table.activeBill.toLocaleString()}` : 'Vacant'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Menu Injector */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <span className="text-xs font-mono uppercase text-slate-400 block mb-2.5">
                Quick Kitchen Inject (Tap to order)
              </span>
              <div className="grid grid-cols-2 gap-2">
                {quickMenuItems.map(item => (
                  <button
                    key={item.name}
                    onClick={() => handleAddItem(item)}
                    className="p-2 text-left rounded-lg bg-slate-800/60 hover:bg-slate-800 border border-white/5 hover:border-cyan-500/30 transition-all text-xs cursor-pointer active:scale-95 group"
                  >
                    <div className="font-medium text-slate-200 group-hover:text-cyan-300 truncate">
                      {item.name}
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mt-1">
                      <span>₹{item.price}</span>
                      <Plus className="w-3 h-3 text-cyan-400" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* MIDDLE: Active Table Digital Ticket & Payment (4 cols) */}
          <div className="lg:col-span-4 min-w-0 bg-slate-900/90 border border-white/10 rounded-2xl p-4 sm:p-5 backdrop-blur-md flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                <div className="flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-sm font-bold text-white font-mono uppercase">
                    Order Ticket · {selectedTable.name}
                  </h3>
                </div>
                <span className="text-xs text-slate-400 font-mono">
                  {selectedTable.status.toUpperCase()}
                </span>
              </div>

              {/* Order Items List */}
              {selectedTable.currentOrders.length > 0 ? (
                <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                  {selectedTable.currentOrders.map((order, idx) => (
                    <div 
                      key={order.id || idx} 
                      className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="font-medium text-white flex items-center gap-1.5">
                          <span className="text-cyan-400 font-mono">{order.quantity}x</span>
                          <span>{order.name}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                          Depletes: {order.ingredients.map(i => `${i.name} (${i.deduct * order.quantity}${i.unit})`).join(', ')}
                        </div>
                      </div>
                      <span className="font-mono font-semibold text-slate-200 tabular-nums">
                        ₹{(order.price * order.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-slate-400">
                  <UtensilsCrossed className="w-8 h-8 mx-auto mb-2 opacity-30" />
                  <p className="text-xs font-mono">No active orders on this table</p>
                  <button
                    onClick={handleResetDemoTable}
                    className="mt-3 px-3 py-1.5 text-xs text-cyan-300 hover:text-cyan-200 bg-cyan-950/40 border border-cyan-800/40 rounded-lg cursor-pointer"
                  >
                    Load Sample Order Ticket
                  </button>
                </div>
              )}
            </div>

            {/* Billing Summary & Settlement Actions */}
            <div className="pt-4 border-t border-white/10 mt-4 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Total Due (Inc. GST/VAT)</span>
                <span className="text-lg font-bold text-white font-mono tabular-nums">
                  ₹{selectedTable.activeBill.toLocaleString()}
                </span>
              </div>

              {/* Payment Method Selector */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-black/50 rounded-lg border border-white/5 text-[11px]">
                {(['eSewa', 'Khalti', 'UPI', 'Cash'] as const).map(method => (
                  <button
                    key={method}
                    onClick={() => setPaymentMethod(method as any)}
                    className={`py-1.5 rounded font-medium transition-colors cursor-pointer text-center ${
                      paymentMethod === method 
                        ? 'bg-cyan-500 text-[#07080D] font-bold shadow' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>

              {/* Settle Bill Button */}
              <button
                onClick={handleSettleBill}
                disabled={selectedTable.activeBill === 0}
                className={`w-full py-2.5 rounded-lg text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg ${
                  selectedTable.activeBill > 0
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-cyan-500/20 active:scale-98'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Process Billing & Settle {selectedTable.name}</span>
              </button>

              {lastSettlement && (
                <div className="p-2 rounded bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono flex items-center justify-between">
                  <span>Settled {lastSettlement.table}: ₹{lastSettlement.amount.toLocaleString()}</span>
                  <span>{lastSettlement.time}</span>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT: Live Connected Inventory Ledger (4 cols) */}
          <div className="lg:col-span-4 min-w-0 bg-slate-900/80 border border-white/10 rounded-2xl p-4 sm:p-5 backdrop-blur-md">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <Boxes className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-bold text-white font-mono uppercase">
                  Connected Inventory Ledger
                </h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20">
                LIVE SYNC
              </span>
            </div>

            {deductionFeedback && (
              <div className="mb-3 p-2.5 rounded-lg bg-cyan-950/60 border border-cyan-400/40 text-cyan-200 text-xs font-mono flex items-center gap-2 animate-in fade-in">
                <Sparkles className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                <span className="truncate">{deductionFeedback}</span>
              </div>
            )}

            <div className="space-y-2.5">
              {inventory.map(item => {
                const isOptimal = item.status === 'optimal';
                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-center justify-between text-xs transition-colors hover:border-white/10"
                  >
                    <div>
                      <div className="font-semibold text-slate-200">{item.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                        Category: {item.category} · Threshold: {item.threshold} {item.unit}
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-mono text-sm font-bold text-white tabular-nums">
                        {item.currentStock} <span className="text-xs font-normal text-slate-400">{item.unit}</span>
                      </div>
                      <span className={`inline-block text-[10px] font-mono px-1.5 py-0.2 rounded ${
                        isOptimal ? 'text-emerald-400 bg-emerald-950/40' : 'text-amber-400 bg-amber-950/40'
                      }`}>
                        {item.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 p-3 rounded-lg bg-blue-950/20 border border-blue-500/20 text-xs text-slate-300 leading-relaxed">
              <span className="text-blue-300 font-semibold block mb-0.5">Automated Rule Engine</span>
              When stock crosses threshold limits, Infinotel automatically raises a draft purchase order in the Enterprise ERP ledger.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
