export interface DemoItem {
  id: string;
  title: string;
  category: string;
  problemSolved: string;
  status: 'Prototype' | 'In development' | 'Live' | '[CONFIRM]';
  statusColor: string;
  tagline: string;
  description: string;
  whatItDoes: string[];
  techTags: string[];
  featuresHighlight: string[];
  posterGradient: string;
  videoPlaceholderText: string;
  screenshots: {
    title: string;
    caption: string;
    tag: string;
    color: string;
  }[];
  interactiveType?: 'pos' | 'voice' | 'inventory' | 'erp' | 'automation' | 'apps';
}

export const DEMOS_CONFIG: DemoItem[] = [
  {
    id: 'restaurant-pos',
    title: 'Restaurant POS & Kitchen Mesh',
    category: 'Hospitality Operations',
    problemSolved: 'Waiters, cashiers, and kitchen staff constantly desync during peak rush, leading to lost tickets and billing chaos.',
    status: 'Prototype',
    statusColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    tagline: 'Nepal & India Table-to-Kitchen Operating System',
    description: 'A lightning-fast, offline-resilient point of sale built with dedicated role views for Admin, Waiter, and Kitchen (KDS), integrated with eSewa, Khalti, and QR ordering.',
    whatItDoes: [
      'Sub-millisecond table synchronization with zero lag across waiter handhelds and kitchen display displays (KDS)',
      'Native Nepal digital wallet integration with eSewa, Khalti, plus dynamic UPI QR for Indian diners',
      'Instant recipe ingredient depletion: every settled momo or thali automatically debits raw stock from the inventory',
      'Role-based security architecture separating Cashier, Floor Waiter, Kitchen Chef, and General Manager'
    ],
    techTags: ['React', 'TypeScript', 'WebSockets', 'eSewa SDK', 'Khalti Gateway', 'Thermal ESC/POS', 'Offline IndexedDB'],
    featuresHighlight: ['Instant Table Locking', 'KDS Split Tickets', 'Dynamic Bill Splitting', 'eSewa & Khalti QR'],
    posterGradient: 'from-cyan-900/60 via-[#0B1F5C]/80 to-[#070C1E]',
    videoPlaceholderText: 'Interactive POS Simulation · Table 01 - 06 Active',
    screenshots: [
      {
        title: 'Floor Plan & Table Grid',
        caption: 'Color-coded visual table management showing occupancy, active elapsed time, and live subtotal.',
        tag: 'Floor Management',
        color: '#0AA8F0'
      },
      {
        title: 'Kitchen Display System (KDS)',
        caption: 'Auto-categorized order routing with prep timers, modifier highlights, and rush alerts.',
        tag: 'Kitchen Terminal',
        color: '#1A73F5'
      },
      {
        title: 'eSewa & Khalti Checkout Modal',
        caption: 'Fast settlement generating dynamic QR codes with instant webhook confirmation from wallets.',
        tag: 'Settlement',
        color: '#10B981'
      }
    ],
    interactiveType: 'pos'
  },
  {
    id: 'voice-ai',
    title: 'Voice AI Agents & Call Bots',
    category: 'Conversational Intelligence',
    problemSolved: 'Customer phone calls go unanswered during rush hours, losing reservations, take-out orders, and support inquiries.',
    status: 'In development',
    statusColor: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    tagline: 'Sub-second Acoustic Phone Agents in Hindi, Nepali & English',
    description: 'Inbound and outbound telephone bots that speak natural local languages, book tables directly in the POS, and transcribe staff phone conversations in real time.',
    whatItDoes: [
      'Handles multi-lingual phone reservations and takeout orders in colloquial Nepali, Hindi, and Indian English',
      'Acoustic latency under 280ms for fluid, natural back-and-forth conversations with zero robotic pauses',
      'Direct synchronization into the Infinotel POS and reservation ledger with SMS/WhatsApp confirmation dispatch',
      'Live agent assist with real-time acoustic transcription and suggested answers for human front-desk staff'
    ],
    techTags: ['Telephony SIP/VoIP', 'WebRTC', 'Fast Whisper', 'Gemini Audio', 'Streaming TTS', 'Nepali ASR'],
    featuresHighlight: ['<280ms Audio Turnaround', 'Bilingual Intent Extraction', 'POS Table Lock API', 'Live Transcript Assist'],
    posterGradient: 'from-blue-900/60 via-[#0B1F5C]/80 to-[#070C1E]',
    videoPlaceholderText: 'Live Audio Pipeline · Acoustic Stream 280ms',
    screenshots: [
      {
        title: 'Live Call Transcription Waveform',
        caption: 'Sub-second acoustic audio breakdown with real-time intent classification and entity tagging.',
        tag: 'Acoustic Engine',
        color: '#0AA8F0'
      },
      {
        title: 'POS Table Locking Hook',
        caption: 'Voice agent automatically checks Table 04 availability and locks 8:00 PM slot without human intervention.',
        tag: 'API Integration',
        color: '#8B5CF6'
      },
      {
        title: 'Multilingual Dialect Switcher',
        caption: 'Seamless mid-call pivoting between Nepali, Hindi, and English without audio drops.',
        tag: 'Language Model',
        color: '#EC4899'
      }
    ],
    interactiveType: 'voice'
  },
  {
    id: 'inventory-intel',
    title: 'Inventory Management & Auto-Depletion',
    category: 'Supply Chain & Stock',
    problemSolved: 'Raw stock is tracked on paper or in isolated spreadsheets, causing silent shrinkage, expired stock, and surprise shortages.',
    status: '[CONFIRM]',
    statusColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    tagline: 'Autonomous Stock Depletion Linked to Every Sale',
    description: 'Tracks ingredient-level stock in real time. When dishes or retail products are billed, raw stock deducts immediately with automated low-stock supplier triggers.',
    whatItDoes: [
      'Automatic recipe BOM (Bill of Materials) deduction on every cash or digital invoice settlement',
      'Threshold-driven automated WhatsApp purchase alerts sent directly to trusted regional distributors',
      'Perishability & batch expiry tracking for high-spoilage items like dairy, vegetables, and meat',
      'Central warehouse to multiple branch outlet stock transfer requests with audit digital sign-offs'
    ],
    techTags: ['Event Bus', 'BOM Calculation', 'WhatsApp Cloud API', 'PostgreSQL', 'Barcode Scanning'],
    featuresHighlight: ['Instant BOM Deduction', 'WhatsApp Vendor POs', 'Shrinkage Auditing', 'Multi-Store Balancing'],
    posterGradient: 'from-amber-900/50 via-[#0B1F5C]/80 to-[#070C1E]',
    videoPlaceholderText: 'Stock Engine · Truffle Sauce & Momo Wrappers Synchronized',
    screenshots: [
      {
        title: 'Ingredient Level Depletion Ledger',
        caption: 'Gram-level raw ingredient tracking linked directly to kitchen orders.',
        tag: 'Telemetry',
        color: '#F59E0B'
      },
      {
        title: 'Automated Supplier Purchase Order',
        caption: 'One-click vendor purchase order generation dispatching PDF to vendor WhatsApp.',
        tag: 'Vendor Mesh',
        color: '#10B981'
      }
    ],
    interactiveType: 'inventory'
  },
  {
    id: 'enterprise-erp',
    title: 'Enterprise ERP & Multi-Branch Ledger',
    category: 'Core Business Ledger',
    problemSolved: 'Managing branches across India and Nepal requires juggling disparate tax laws, separate accounting tools, and disjointed payroll.',
    status: '[CONFIRM]',
    statusColor: 'bg-violet-500/20 text-violet-300 border-violet-500/40',
    tagline: 'Unified Cross-Border Financial & Operational Spine',
    description: 'Dual-currency tax compliance (GST India & VAT Nepal compliant), automated payroll, biometric clock-in, and consolidated multi-outlet financial statements.',
    whatItDoes: [
      'Dual-currency financial ledger supporting Indian Rupee (INR) and Nepalese Rupee (NPR) with compliant tax invoicing',
      'Automated reconciliation connecting daily POS registers into end-of-day bank balance verification',
      'Multi-branch consolidated P&L statements with single-click drill down to individual outlet transactions',
      'Staff biometric and shift attendance linked directly to automated monthly payroll calculation'
    ],
    techTags: ['Double-Entry Ledger', 'GST E-Invoice API', 'Nepal IRD Certified Arch', 'Multi-tenant DB'],
    featuresHighlight: ['Dual Tax Compliance', 'Real-time Bank Recon', 'Multi-outlet P&L', 'Biometric Payroll'],
    posterGradient: 'from-purple-900/50 via-[#0B1F5C]/80 to-[#070C1E]',
    videoPlaceholderText: 'Enterprise Financial Console · Consolidated P&L Active',
    screenshots: [
      {
        title: 'Consolidated Executive Dashboard',
        caption: 'Cross-branch revenue, operational overhead, and net margin unified on a single screen.',
        tag: 'Financials',
        color: '#8B5CF6'
      },
      {
        title: 'Dual Tax Audit Trail',
        caption: 'Instant generation of Nepal IRD compliant registers and Indian GST XML formats.',
        tag: 'Tax Compliance',
        color: '#3B82F6'
      }
    ],
    interactiveType: 'erp'
  },
  {
    id: 'omni-automation',
    title: 'Business Automation & Event Mesh',
    category: 'System Orchestration',
    problemSolved: 'Staff spend dozens of hours every week re-entering data between systems, copy-pasting reports, and chasing manual approvals.',
    status: '[CONFIRM]',
    statusColor: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    tagline: 'Zero-Touch Workflows Between Disconnected Tools',
    description: 'An event-driven mesh that listens to triggers across billing, stock, and staff actions, firing automations without human intervention.',
    whatItDoes: [
      'Sends instant WhatsApp digital receipts and payment confirmations directly to customers upon settlement',
      'Triggers automated daily summary reports to business owners at midnight via WhatsApp and email',
      'Detects unusual discounts, voided orders, or drawer openings and triggers instant security notifications',
      'Synchronizes customer order histories into VIP loyalty recognition across every outlet'
    ],
    techTags: ['Kafka/EventBus', 'Webhooks Engine', 'WhatsApp Business API', 'Cron Triggers', 'Encryption'],
    featuresHighlight: ['WhatsApp E-Receipts', 'Owner Midnight Digests', 'Theft/Void Alerting', 'CRM Loyalty Sync'],
    posterGradient: 'from-cyan-900/50 via-[#0B1F5C]/80 to-[#070C1E]',
    videoPlaceholderText: 'Event Stream · 14 Event Pipelines Synchronized',
    screenshots: [
      {
        title: 'Event Mesh Pipeline Builder',
        caption: 'Visual workflow canvas linking table checkout directly to WhatsApp receipt and stock debit.',
        tag: 'Workflow Orchestration',
        color: '#0AA8F0'
      }
    ],
    interactiveType: 'automation'
  },
  {
    id: 'web-mobile-apps',
    title: 'Custom Web & Mobile Apps',
    category: 'Customer Touchpoints',
    problemSolved: 'Off-the-shelf apps are bloated, slow, don’t connect to back-office hardware, and force businesses into rigid monthly fees.',
    status: '[CONFIRM]',
    statusColor: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
    tagline: 'High-Performance Tailored Software for Mobile & Hardware',
    description: 'Bespoke iOS, Android, and web applications engineered with offline persistence, thermal printer Bluetooth/USB connectivity, and QR menus.',
    whatItDoes: [
      'Ultra-fast customer QR ordering apps requiring zero download or app-store installation',
      'Native Android & iOS handheld applications for waiters with sub-second order dispatch',
      'Hardware peripheral integration supporting ESC/POS thermal printers, barcode scanners, and weighing scales',
      'Offline-first architecture enabling full billing and ticket printing even when the internet drops'
    ],
    techTags: ['React Native', 'Flutter', 'Capacitor', 'Web Bluetooth', 'IndexedDB', 'Tailwind CSS'],
    featuresHighlight: ['Zero-Install QR Menus', 'Waiter Mobile Apps', 'Bluetooth Thermal Printing', '100% Offline Mode'],
    posterGradient: 'from-blue-900/50 via-[#0B1F5C]/80 to-[#070C1E]',
    videoPlaceholderText: 'PWA Mobile Interface · Hardware Peripheral Connected',
    screenshots: [
      {
        title: 'Customer Self-Ordering QR Interface',
        caption: 'Sleek, fluid menu navigation with instant item customizers and local payment integration.',
        tag: 'Customer PWA',
        color: '#6366F1'
      }
    ],
    interactiveType: 'apps'
  }
];
