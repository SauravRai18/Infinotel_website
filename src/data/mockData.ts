import { SystemNode, PosTable, InventoryItem, VoiceScenario, CityNode, LiveNotification } from '../types';

export const SYSTEM_NODES: SystemNode[] = [
  {
    id: 'restaurant-os',
    name: 'Restaurant OS',
    category: 'Hospitality Operations',
    tagline: 'Floor-to-kitchen operating system',
    description: 'Unified point of sale, floor plan orchestration, KDS synchronization, and real-time inventory ledger integration.',
    capabilities: [
      'Sub-millisecond table sync',
      'Dynamic kitchen routing & KDS',
      'Split-billing & multi-currency settlements',
      'Direct recipe ingredient depletion',
      'Offline-resilient mesh architecture'
    ],
    metrics: [
      { label: 'Avg Ticket Settle', value: '1.2s' },
      { label: 'Uptime Reliability', value: '99.99%' },
      { label: 'Daily Tables Served', value: '48.2k' }
    ],
    connectedTo: ['inventory-intel', 'enterprise-erp', 'predictive-ml', 'omni-automation'],
    color: '#06B6D4', // Cyan
    status: 'nominal'
  },
  {
    id: 'inventory-intel',
    name: 'Inventory Intelligence',
    category: 'Supply Chain & Stock',
    tagline: 'Autonomous stock orchestration',
    description: 'Precision stock telemetry with real-time depletion from POS transactions, automated supplier PO triggers, and waste minimization.',
    capabilities: [
      'Item-level recipe batch tracking',
      'Automated purchase order dispatch',
      'Shelf-life & perishability alerts',
      'Vendor price fluctuation analysis',
      'Cross-outlet stock transfers'
    ],
    metrics: [
      { label: 'Waste Reduction', value: '28.4%' },
      { label: 'Stockout Frequency', value: '<0.3%' },
      { label: 'SKUs Monitored', value: '240k+' }
    ],
    connectedTo: ['restaurant-os', 'enterprise-erp', 'predictive-ml'],
    color: '#3B82F6', // Cobalt Blue
    status: 'active'
  },
  {
    id: 'enterprise-erp',
    name: 'Enterprise ERP',
    category: 'Core Business Ledger',
    tagline: 'Multi-entity financial & operational spine',
    description: 'Unified cross-border accounting (GST India & VAT Nepal compliant), automated payroll, compliance auditing, and multi-branch consolidation.',
    capabilities: [
      'Dual-currency tax compliance (INR & NPR)',
      'Automated general ledger posting',
      'Multi-branch consolidated balance sheets',
      'Integrated payroll & biometric attendance',
      'Audit-ready electronic trail'
    ],
    metrics: [
      { label: 'Reconciliation Time', value: 'Instant' },
      { label: 'Entities Handled', value: '1,200+' },
      { label: 'Audit Variance', value: '0.00%' }
    ],
    connectedTo: ['restaurant-os', 'inventory-intel', 'omni-automation', 'predictive-ml'],
    color: '#8B5CF6', // Violet
    status: 'nominal'
  },
  {
    id: 'voice-ai',
    name: 'Voice AI Agents',
    category: 'Conversational Intelligence',
    tagline: 'Sub-second acoustic conversational bots',
    description: 'Natural bilingual (Hindi, Nepali, English) voice agents for phone reservations, order placement, customer inquiry handling, and supplier dispatches.',
    capabilities: [
      'Ultra-low 280ms acoustic latency',
      'Multilingual dialect & accent adaptation',
      'Direct POS & reservation table locking',
      'Intelligent human-agent handover',
      'Contextual intent synthesis'
    ],
    metrics: [
      { label: 'First-Call Resolution', value: '92.6%' },
      { label: 'Speech Latency', value: '280ms' },
      { label: 'Calls Concurrently', value: '4,500+' }
    ],
    connectedTo: ['restaurant-os', 'enterprise-erp', 'predictive-ml'],
    color: '#EC4899', // Pink/Magenta
    status: 'active'
  },
  {
    id: 'predictive-ml',
    name: 'Predictive Intelligence',
    category: 'Decision Science',
    tagline: 'Proactive forecasting and demand modeling',
    description: 'Machine learning pipelines that transform raw operational noise into granular purchase forecasts, staff scheduling recommendations, and menu yield optimization.',
    capabilities: [
      'Weather & holiday demand models',
      'Dynamic ingredient pricing predictors',
      'Customer lifetime propensity scoring',
      'Peak rush staffing optimization',
      'Anomaly & fraud detection'
    ],
    metrics: [
      { label: 'Forecast Accuracy', value: '96.4%' },
      { label: 'Peak Hour Savings', value: '18.7%' },
      { label: 'Models Evaluated', value: '64/min' }
    ],
    connectedTo: ['restaurant-os', 'inventory-intel', 'enterprise-erp', 'voice-ai'],
    color: '#10B981', // Emerald
    status: 'syncing'
  },
  {
    id: 'digital-platforms',
    name: 'Digital Platforms & Apps',
    category: 'Customer Touchpoints',
    tagline: 'Bespoke web, mobile & hardware software',
    description: 'Production-grade iOS, Android, and Web platforms engineered with zero-compromise speed, native offline caches, and hardware peripheral integration.',
    capabilities: [
      'Native QR ordering & instant payment',
      'Offline-first mobile PWA & apps',
      'Thermal printer & cash drawer protocols',
      'Staff handheld table management',
      'Custom enterprise client portals'
    ],
    metrics: [
      { label: 'P99 Load Time', value: '380ms' },
      { label: 'Crash-free Rate', value: '99.98%' },
      { label: 'App Store Rating', value: '4.9/5' }
    ],
    connectedTo: ['restaurant-os', 'omni-automation'],
    color: '#6366F1', // Indigo
    status: 'nominal'
  },
  {
    id: 'omni-automation',
    name: 'Omni-Automation',
    category: 'System Orchestration',
    tagline: 'Event-driven business automations',
    description: 'Deterministic rule engines and cross-system triggers that execute the routine workflows of a business without human intervention.',
    capabilities: [
      'Real-time webhook & event mesh',
      'Automated end-of-day reconciliation',
      'Smart supplier purchase approvals',
      'WhatsApp/SMS invoice dispatch',
      'Staff shift alert broadcasts'
    ],
    metrics: [
      { label: 'Tasks Automated/mo', value: '3.4M' },
      { label: 'Execution Lag', value: '<18ms' },
      { label: 'System Errors', value: 'Zero' }
    ],
    connectedTo: ['restaurant-os', 'inventory-intel', 'enterprise-erp', 'digital-platforms'],
    color: '#F59E0B', // Amber
    status: 'active'
  }
];

export const INITIAL_TABLES: PosTable[] = [
  {
    id: 'T-01',
    name: 'Table 01',
    capacity: 4,
    status: 'occupied',
    guests: 3,
    activeBill: 1840,
    currentOrders: [
      { 
        id: 'ord-101', 
        name: 'Himalayan Truffle Momo', 
        quantity: 2, 
        price: 420,
        ingredients: [
          { name: 'Momo Wrappers', deduct: 12, unit: 'pcs' },
          { name: 'Himalayan Truffle Sauce', deduct: 60, unit: 'g' }
        ]
      },
      { 
        id: 'ord-102', 
        name: 'Artisan Basmati Biryani', 
        quantity: 2, 
        price: 500,
        ingredients: [
          { name: 'Aged Basmati Rice', deduct: 350, unit: 'g' },
          { name: 'Saffron & Spices', deduct: 10, unit: 'g' }
        ]
      }
    ]
  },
  {
    id: 'T-02',
    name: 'Table 02',
    capacity: 2,
    status: 'billing',
    guests: 2,
    activeBill: 980,
    currentOrders: [
      { 
        id: 'ord-201', 
        name: 'Darjeeling First Flush Tea', 
        quantity: 2, 
        price: 240,
        ingredients: [
          { name: 'Organic Darjeeling Tea', deduct: 20, unit: 'g' }
        ]
      },
      { 
        id: 'ord-202', 
        name: 'Wild Mushroom Flatbread', 
        quantity: 1, 
        price: 500,
        ingredients: [
          { name: 'Artisan Dough', deduct: 1, unit: 'unit' },
          { name: 'Wild Mushrooms', deduct: 120, unit: 'g' }
        ]
      }
    ]
  },
  {
    id: 'T-03',
    name: 'Table 03',
    capacity: 6,
    status: 'available',
    guests: 0,
    activeBill: 0,
    currentOrders: []
  },
  {
    id: 'T-04',
    name: 'Table 04',
    capacity: 4,
    status: 'occupied',
    guests: 4,
    activeBill: 2650,
    currentOrders: [
      { 
        id: 'ord-401', 
        name: 'Smoked Saffron Paneer Tikka', 
        quantity: 2, 
        price: 480,
        ingredients: [
          { name: 'Fresh Paneer Block', deduct: 400, unit: 'g' },
          { name: 'Saffron & Spices', deduct: 8, unit: 'g' }
        ]
      },
      { 
        id: 'ord-402', 
        name: 'Kathmandu Spiced Thukpa', 
        quantity: 3, 
        price: 390,
        ingredients: [
          { name: 'Handmade Noodles', deduct: 300, unit: 'g' }
        ]
      },
      { 
        id: 'ord-403', 
        name: 'Cold Brew Reserve', 
        quantity: 2, 
        price: 260,
        ingredients: [
          { name: 'Robusta Espresso Beans', deduct: 40, unit: 'g' }
        ]
      }
    ]
  },
  {
    id: 'VIP-01',
    name: 'Private Suite',
    capacity: 8,
    status: 'reserved',
    guests: 6,
    activeBill: 4120,
    currentOrders: [
      { 
        id: 'ord-501', 
        name: 'Royal Feast Tasting Platter', 
        quantity: 2, 
        price: 1600,
        ingredients: [
          { name: 'Aged Basmati Rice', deduct: 400, unit: 'g' },
          { name: 'Momo Wrappers', deduct: 16, unit: 'pcs' },
          { name: 'Himalayan Truffle Sauce', deduct: 80, unit: 'g' }
        ]
      },
      { 
        id: 'ord-502', 
        name: 'Kashmiri Kahwa Samovar', 
        quantity: 1, 
        price: 920,
        ingredients: [
          { name: 'Saffron & Spices', deduct: 15, unit: 'g' },
          { name: 'Organic Darjeeling Tea', deduct: 30, unit: 'g' }
        ]
      }
    ]
  }
];

export const INITIAL_INVENTORY: InventoryItem[] = [
  {
    id: 'inv-1',
    name: 'Momo Wrappers',
    category: 'Fresh Prep',
    currentStock: 142,
    unit: 'pcs',
    threshold: 50,
    status: 'optimal'
  },
  {
    id: 'inv-2',
    name: 'Himalayan Truffle Sauce',
    category: 'Gourmet Condiments',
    currentStock: 920,
    unit: 'g',
    threshold: 300,
    status: 'optimal'
  },
  {
    id: 'inv-3',
    name: 'Aged Basmati Rice',
    category: 'Dry Grains',
    currentStock: 34.5,
    unit: 'kg',
    threshold: 15.0,
    status: 'optimal'
  },
  {
    id: 'inv-4',
    name: 'Saffron & Spices',
    category: 'High Value Pantry',
    currentStock: 98,
    unit: 'g',
    threshold: 50,
    status: 'optimal'
  },
  {
    id: 'inv-5',
    name: 'Organic Darjeeling Tea',
    category: 'Beverage Bar',
    currentStock: 480,
    unit: 'g',
    threshold: 200,
    status: 'optimal'
  },
  {
    id: 'inv-6',
    name: 'Fresh Paneer Block',
    category: 'Dairy',
    currentStock: 2400,
    unit: 'g',
    threshold: 1500,
    status: 'optimal'
  },
  {
    id: 'inv-7',
    name: 'Robusta Espresso Beans',
    category: 'Beverage Bar',
    currentStock: 680,
    unit: 'g',
    threshold: 500,
    status: 'optimal'
  }
];

export const VOICE_SCENARIOS: VoiceScenario[] = [
  {
    id: 'sc-1',
    title: 'Dinner Reservation & Seating Lock',
    location: 'Kathmandu, Thamel Outlet',
    language: 'English / Nepali Mix',
    audioDuration: '0:14',
    transcript: '"Namaste, can I get a table for four tonight at 7:30 PM under Dr. Koirala?"',
    intent: 'RESTAURANT_RESERVATION_CREATE',
    entities: [
      { key: 'Party Size', value: '4 guests' },
      { key: 'Time', value: '19:30 NPT' },
      { key: 'Customer', value: 'Dr. Koirala' },
      { key: 'Seating Preference', value: 'Main Dining Floor' }
    ],
    systemAction: 'Locked Table 04, scheduled automated SMS confirmation via Nepal Telecom gateway, synced with Kitchen pacing engine.',
    response: '"Namaste Dr. Koirala! Table 04 is confirmed for four at 7:30 PM. We have sent the booking token to your mobile. See you tonight."'
  },
  {
    id: 'sc-2',
    title: 'Supplier Inventory Stock Check',
    location: 'New Delhi, Connaught Place Hub',
    language: 'Hindi / English Business',
    audioDuration: '0:11',
    transcript: '"Are we low on aged Basmati rice and what is the current auto-procure threshold?"',
    intent: 'INVENTORY_STOCK_INQUIRY',
    entities: [
      { key: 'Target SKU', value: 'Aged Basmati Rice' },
      { key: 'Current Stock', value: '34.5 kg' },
      { key: 'Threshold', value: '15.0 kg' },
      { key: 'Vendor PO', value: 'PO-8829 (Vendor: Karnal Grains)' }
    ],
    systemAction: 'Queried Inventory Intelligence node, cross-verified tonight dinner rush forecast (+8.2kg projected depletion).',
    response: '"Aged Basmati rice is currently at 34.5 kg, well above your 15 kg minimum. At tonight forecast run rate, reorder trigger will fire on Thursday morning."'
  },
  {
    id: 'sc-3',
    title: 'Multi-Branch End-of-Day Ledger Audit',
    location: 'Bengaluru Operations Office',
    language: 'English Tech / Finance',
    audioDuration: '0:12',
    transcript: '"Summarize today reconciled revenue across Delhi and Kathmandu and flag any VAT/GST variance."',
    intent: 'ERP_FINANCIAL_RECON_SUMMARY',
    entities: [
      { key: 'Timeframe', value: 'Current Operating Day' },
      { key: 'Entities', value: 'Delhi NCR, Kathmandu Valley' },
      { key: 'Currencies', value: 'INR ₹ / NPR रू' },
      { key: 'Audit Status', value: '100% Balanced' }
    ],
    systemAction: 'Consolidated POS billing logs against bank settlement gateways (Razorpay India & Khalti Nepal); balanced GL accounts.',
    response: '"All branches balanced. Delhi closed at ₹3.84 Lakhs GST compliant; Kathmandu reached रू 4.92 Lakhs with zero VAT discrepancies."'
  }
];

export const REGIONAL_CITIES: CityNode[] = [
  { id: 'delhi', name: 'New Delhi', country: 'India', lat: 28.6139, lng: 77.2090, x: 38, y: 35, activeTerminals: 840, latencyMs: 8, currency: 'INR (₹)' },
  { id: 'mumbai', name: 'Mumbai', country: 'India', lat: 19.0760, lng: 72.8777, x: 25, y: 62, activeTerminals: 1120, latencyMs: 11, currency: 'INR (₹)' },
  { id: 'bengaluru', name: 'Bengaluru', country: 'India', lat: 12.9716, lng: 77.5946, x: 36, y: 84, activeTerminals: 960, latencyMs: 9, currency: 'INR (₹)' },
  { id: 'kolkata', name: 'Kolkata', country: 'India', lat: 22.5726, lng: 88.3639, x: 68, y: 50, activeTerminals: 540, latencyMs: 14, currency: 'INR (₹)' },
  { id: 'hyderabad', name: 'Hyderabad', country: 'India', lat: 17.3850, lng: 78.4867, x: 39, y: 68, activeTerminals: 680, latencyMs: 10, currency: 'INR (₹)' },
  { id: 'kathmandu', name: 'Kathmandu', country: 'Nepal', lat: 27.7172, lng: 85.3240, x: 60, y: 32, activeTerminals: 420, latencyMs: 12, currency: 'NPR (रू)' },
  { id: 'pokhara', name: 'Pokhara', country: 'Nepal', lat: 28.2096, lng: 83.9856, x: 55, y: 30, activeTerminals: 190, latencyMs: 16, currency: 'NPR (रू)' },
  { id: 'biratnagar', name: 'Biratnagar', country: 'Nepal', lat: 26.4525, lng: 87.2718, x: 66, y: 38, activeTerminals: 150, latencyMs: 15, currency: 'NPR (रू)' }
];

export const INITIAL_NOTIFICATIONS: LiveNotification[] = [
  {
    id: 'notif-1',
    timestamp: 'Just now',
    source: 'Restaurant OS',
    message: 'Table 01 processed billing ₹1,840 via UPI. Inventory stock deducted.',
    region: 'India',
    type: 'success',
    read: false
  },
  {
    id: 'notif-2',
    timestamp: '2m ago',
    source: 'Voice AI',
    message: 'Kathmandu voice bot locked Table 04 booking for 7:30 PM (Nepali dialect).',
    region: 'Nepal',
    type: 'info',
    read: false
  },
  {
    id: 'notif-3',
    timestamp: '5m ago',
    source: 'Inventory',
    message: 'Auto-procure trigger scheduled for Robusta Espresso Beans (Stock: 680g).',
    region: 'India',
    type: 'warning',
    read: false
  },
  {
    id: 'notif-4',
    timestamp: '11m ago',
    source: 'ERP',
    message: 'Dual-currency ledger balanced: INR ₹14.8M / NPR रू 19.2M daily aggregate.',
    region: 'Global',
    type: 'info',
    read: true
  }
];

export const DATA_BUS_PACKETS = [
  {
    id: 'pkt-1',
    from: 'Restaurant POS',
    to: 'Inventory Intelligence',
    channel: 'Mesh Pub/Sub',
    payload: 'order.completed { items: ["Truffle Momo", "Biryani"], table: "T-01" }',
    action: 'Deducted 12 wrappers, 60g truffle, 350g basmati',
    latency: '4ms'
  },
  {
    id: 'pkt-2',
    from: 'Inventory Intelligence',
    to: 'Enterprise ERP',
    channel: 'gRPC Secure Bus',
    payload: 'inventory.cogs.post { batchId: "B-991", cogsDebit: 340.50 }',
    action: 'Real-time Cost-of-Goods posted to ledger',
    latency: '8ms'
  },
  {
    id: 'pkt-3',
    from: 'Voice AI Bot',
    to: 'Restaurant POS',
    channel: 'WebSocket Socket.io',
    payload: 'reservation.lock { table: "T-04", guests: 4, eta: "19:30" }',
    action: 'Table locked on floor map with guest tag',
    latency: '12ms'
  },
  {
    id: 'pkt-4',
    from: 'Predictive ML',
    to: 'Procurement Engine',
    channel: 'Event Stream',
    payload: 'forecast.replenish { sku: "Darjeeling Tea", projectedDeficit: "24h" }',
    action: 'Generated draft purchase order for supplier',
    latency: '6ms'
  }
];
