import { FAQItem } from '../utils/faqSchemaHelper';

export interface SolutionData {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  heroTagline: string;
  metaTitle: string;
  metaDescription: string;
  targetKeywords: string[];
  category: string;
  statusBadge: string;
  problemAnalysis: {
    headline: string;
    points: {
      title: string;
      description: string;
    }[];
  };
  solutionAnalysis: {
    headline: string;
    description: string;
    points: {
      title: string;
      description: string;
    }[];
  };
  techTags: string[];
  architectureDetails: {
    title: string;
    description: string;
    badge: string;
  }[];
  features: {
    title: string;
    description: string;
    icon: string;
  }[];
  demoPreview: {
    videoPlaceholderText: string;
    posterGradient: string;
    demoType: string;
    stats: { label: string; value: string }[];
  };
  faqs: FAQItem[];
  relatedBlogSlug?: string;
}

export const SOLUTIONS_DATA: Record<string, SolutionData> = {
  'restaurant-pos': {
    slug: 'restaurant-pos',
    title: 'Restaurant POS & Kitchen Mesh',
    shortTitle: 'Restaurant POS',
    subtitle: 'Table-to-Kitchen Operating System Built for Nepal & India',
    heroTagline: 'Zero-delay table ordering, offline resilience during internet cuts, and native eSewa, Khalti, and Fonepay dynamic QR payments.',
    metaTitle: 'Restaurant POS Nepal & India | eSewa, Khalti, Offline KOT',
    metaDescription: 'High-speed restaurant POS for Nepal and India. Offline-first local mesh, native eSewa & Khalti dynamic QR, KDS order routing, and real-time momo recipe stock depletion.',
    targetKeywords: [
      'restaurant POS Nepal',
      'POS software with eSewa Khalti',
      'restaurant billing software Nepal',
      'QR ordering system Nepal',
      'offline restaurant billing Kathmandu'
    ],
    category: 'Hospitality Operations',
    statusBadge: 'Live Prototype & Pilot',
    problemAnalysis: {
      headline: 'Why standard POS systems fail during peak dining rushes in Nepal & India',
      points: [
        {
          title: 'Internet Fluctuations Freeze Billing Counters',
          description: 'When fiber internet or mobile data drops on a rainy Saturday evening in Kathmandu or Pokhara, cloud-only systems halt. Waitstaff cannot fire orders, bills cannot be computed, and cashiers resort to messy paper slips.'
        },
        {
          title: 'Disconnected Kitchen Tickets Cause Chaos',
          description: 'Handwritten paper KOTs are lost, illegible, or modified verbally without price tracking. Unbilled modifiers (extra cheese, syrups, side portions) leak 8% to 15% of monthly revenue.'
        },
        {
          title: 'Static QR Codes Create Cashier Bottlenecks',
          description: 'Laminated counter QR codes require diners to manually type bill totals, show their phones to busy cashiers, and wait for SMS confirmation, causing long settlement queues.'
        },
        {
          title: 'Zero Stock Depletion for Multi-Ingredient Dishes',
          description: 'Selling 50 plates of Buff Momo does not automatically deplete buff meat, onions, flour, and sesame oil in standard tools, leaving owners blind to kitchen theft and spoilage.'
        }
      ]
    },
    solutionAnalysis: {
      headline: 'The Infinotel Approach: Local-First Hardware Mesh with Instant Wallets',
      description: 'We engineered our Restaurant POS specifically for the realities of the subcontinent. Every terminal acts as an autonomous local node connected via a peer-to-peer Wi-Fi mesh.',
      points: [
        {
          title: '100% Offline Billing & Local KOT Printing',
          description: 'If the router loses internet connectivity, the system continues running locally. Waiters punch KOTs, thermal printers print tickets, and bills settle smoothly. All data queues in local IndexedDB/SQLite and auto-syncs when online.'
        },
        {
          title: 'Dynamic eSewa, Khalti & UPI Gateway Integration',
          description: 'The POS generates a dynamic QR code containing the exact bill amount. The moment the customer approves payment in their app, webhook callbacks auto-close the order and fire the thermal receipt.'
        },
        {
          title: 'Real-Time Kitchen Display System (KDS)',
          description: 'Orders are categorized and color-coded by prep time, with automatic routing (bar drinks to bar printer, appetizers and mains to kitchen screens).'
        },
        {
          title: 'Momo-Level Ingredient Auto-Depletion (BOM)',
          description: 'Every punched menu item automatically decrements sub-ingredients from inventory in real time, triggering WhatsApp purchase orders when par levels are reached.'
        }
      ]
    },
    techTags: [
      'React',
      'TypeScript',
      'Local-First PWA',
      'Offline IndexedDB',
      'eSewa Dynamic API',
      'Khalti Gateway',
      'Fonepay QR',
      'ESC/POS Thermal Printing',
      'WebSockets Mesh'
    ],
    architectureDetails: [
      {
        title: 'Local Peer Mesh',
        description: 'Zero external internet dependency for floor ordering and kitchen ticket printing.',
        badge: 'Sub-10ms Latency'
      },
      {
        title: 'Dynamic Wallet Bridge',
        description: 'Native serverless webhooks listening for instant eSewa, Khalti, and UPI transaction confirmations.',
        badge: 'Zero Cashier Verification'
      },
      {
        title: 'Dual Tax Engine',
        description: 'Configurable Nepal IRD-certified 13% VAT & 10% Service Charge or Indian GST splits.',
        badge: 'Compliance Ready'
      }
    ],
    features: [
      {
        title: 'Interactive Visual Floor Map',
        description: 'Color-coded tables displaying elapsed seated time, order state, and pending bill totals.',
        icon: 'Layout'
      },
      {
        title: 'Split Billing & Table Merging',
        description: 'Instantly split checks by item, seat share, or payment mode (part cash, part eSewa).',
        icon: 'Split'
      },
      {
        title: 'Bluetooth & LAN Printing',
        description: 'Supports standard 80mm and 58mm thermal receipt printers without proprietary drivers.',
        icon: 'Printer'
      },
      {
        title: 'Mobile Waiter PWA',
        description: 'Runs on any Android or iOS phone, eliminating the need to purchase expensive proprietary handhelds.',
        icon: 'Smartphone'
      }
    ],
    demoPreview: {
      videoPlaceholderText: 'Live Interactive POS Simulator · Real-Time Momo Depletion',
      posterGradient: 'from-cyan-900/80 via-[#0B1F5C] to-[#070C1E]',
      demoType: 'pos',
      stats: [
        { label: 'KOT Dispatch Speed', value: '< 250ms' },
        { label: 'Offline Uptime', value: '100%' },
        { label: 'eSewa Settlement', value: 'Instant' },
        { label: 'Audit Compliance', value: 'Nepal IRD & GST' }
      ]
    },
    faqs: [
      {
        question: 'Does Infinotel Restaurant POS support eSewa, Khalti, and Fonepay in Nepal?',
        answer: 'Yes. Infinotel POS includes native API integrations for dynamic QR codes from eSewa, Khalti, and the Fonepay mobile banking network. When a customer scans and pays, the POS registers the payment via real-time webhooks, auto-closes the table, and triggers thermal receipt printing without manual verification delays.'
      },
      {
        question: 'Can restaurants in Kathmandu and Pokhara use this during internet drops?',
        answer: 'Yes. Infinotel POS is built with an offline-first local network mesh. Your terminals continue punching Kitchen Order Tickets (KOTs), printing bills to Bluetooth or LAN thermal printers, and tracking table statuses without internet. All data queues locally and synchronizes automatically to the cloud once connectivity resumes.'
      },
      {
        question: 'Is the software compliant with Nepal Inland Revenue Department (IRD) billing standards?',
        answer: 'Yes. Infinotel supports IRD-approved computerized billing standards, 13% Nepal VAT, and mandatory 10% hospitality service charges, alongside GST compliance for multi-location restaurant chains operating in India.'
      },
      {
        question: 'What hardware do we need to get started?',
        answer: 'Infinotel runs on existing hardware: iPads, Android tablets, Windows POS touchscreens, or standard desktop PCs, paired with standard 80mm ESC/POS thermal printers. Most independent restaurants go live within 48 to 72 hours, including menu digitizing and staff training.'
      }
    ],
    relatedBlogSlug: 'how-to-choose-a-restaurant-pos-in-nepal'
  },

  'voice-ai': {
    slug: 'voice-ai',
    title: 'Conversational Voice AI & Phone Call Bots',
    shortTitle: 'Voice AI Agents',
    subtitle: 'Acoustic Phone Agents Tuned for Nepali, Hindi, and Indian English',
    heroTagline: 'Answer incoming calls on the first ring, book tables automatically, and give live order status without hiring extra round-the-clock telephone staff.',
    metaTitle: 'Voice AI Bot India & Nepal | Phone Agents in Nepali & Hindi',
    metaDescription: 'Bilingual acoustic Voice AI bots for restaurants and call centers in India and Nepal. Sub-600ms latency, zero-wait table booking, and real-time agent assist.',
    targetKeywords: [
      'voice AI bot India',
      'call center voice bot',
      'agent assist software',
      'Nepali voice AI agent',
      'conversational phone bot Hindi'
    ],
    category: 'Conversational Intelligence',
    statusBadge: 'Engine Benchmark Pilot',
    problemAnalysis: {
      headline: 'The Hidden Cost of Missed Phone Calls and Overwhelmed Staff',
      points: [
        {
          title: 'Peak Rush Inbound Call Abandonment',
          description: 'Between 7:00 PM and 9:30 PM, restaurant hosts are seating walk-in guests and managing food pickups. The phone rings continuously, and over 40% of reservation calls are abandoned.'
        },
        {
          title: 'High Call Center Agent Burnout & Turnover',
          description: 'Support staff spend 70% of their workday answering the exact same 3 repetitive inquiries ("Where is my order?", "What are your hours?", "Can I reschedule?").'
        },
        {
          title: 'Western Voice Bots Fail on South Asian Dialects',
          description: 'Standard Silicon Valley voice bots fail when callers speak mixed Hinglish or Nepglish, stumbling over Indian names, local addresses, and regional pronunciations.'
        },
        {
          title: 'Manual Data Entry Slows Down After-Call Work',
          description: 'Agents spend up to 3 minutes after each call writing manual CRM notes and tagging tickets, driving up handle times and payroll costs.'
        }
      ]
    },
    solutionAnalysis: {
      headline: 'The Infinotel Approach: Sub-Second Acoustic Voice Intelligence',
      description: 'We engineered low-latency acoustic models trained specifically on Indian and Nepalese conversational patterns, delivering natural, interruption-resilient telephone conversations.',
      points: [
        {
          title: 'Sub-600ms Response Latency',
          description: 'Unlike robotic interactive voice response (IVR) systems that take 2-3 seconds to respond, our neural speech pipeline achieves human-like turn-taking without awkward pauses.'
        },
        {
          title: 'Direct Reservation & CRM Integration',
          description: 'The bot checks real-time database table availability, books the party, and immediately dispatches a formatted confirmation ticket to the caller’s WhatsApp.'
        },
        {
          title: 'Real-Time Agent Assist for Call Centers',
          description: 'When complex inquiries require human handling, the AI listens in real-time, displaying live transcription, instant knowledge base smart cards, and one-click CRM summaries.'
        },
        {
          title: 'Natural Regional Pronunciations',
          description: 'Trained to understand local colloquialisms in Kathmandu, Pokhara, Delhi, and Bengaluru, gracefully switching between English, Hindi, and Nepali.'
        }
      ]
    },
    techTags: [
      'Acoustic Neural TTS',
      'Streaming STT (<300ms)',
      'WebRTC Telephony',
      'SIP Trunking',
      'Vector Knowledge Base',
      'WhatsApp Business API',
      'CRM Webhooks'
    ],
    architectureDetails: [
      {
        title: 'Full-Duplex Telephony',
        description: 'Allows natural caller interruption without conversational lockup.',
        badge: 'Zero-Pause Audio'
      },
      {
        title: 'Local Dialect Acoustic Models',
        description: 'Trained on Hindi, Nepali, and South Asian English phrasing.',
        badge: 'Bilingual Native'
      },
      {
        title: 'Automated CRM Bridge',
        description: 'Transcripts, intent tags, and action items synced to CRM with zero human typing.',
        badge: 'Instant Sync'
      }
    ],
    features: [
      {
        title: 'Zero-Ring Table Booking',
        description: 'Answers 24/7, confirms party size, checks live availability, and logs reservations.',
        icon: 'Calendar'
      },
      {
        title: 'Real-Time Order Tracking',
        description: 'Queries delivery fleet APIs and informs callers of driver ETA in under 2 seconds.',
        icon: 'MapPin'
      },
      {
        title: 'Graceful Human Escalation',
        description: 'Detects caller frustration and warms-transfers the call to a human agent with live transcript.',
        icon: 'PhoneForwarded'
      },
      {
        title: 'Automated After-Call Work (ACW)',
        description: 'Auto-generates structured summaries and commits them to the database in 5 seconds.',
        icon: 'FileText'
      }
    ],
    demoPreview: {
      videoPlaceholderText: 'Interactive Voice AI Simulator · Audio Stream Benchmark',
      posterGradient: 'from-pink-950/80 via-[#0B1F5C] to-[#070C1E]',
      demoType: 'voice',
      stats: [
        { label: 'Speech Latency', value: '480ms' },
        { label: 'Dialect Accuracy', value: '98.2%' },
        { label: 'ACW Reduction', value: '-85%' },
        { label: 'Inbound Concurrency', value: '1,000+ Calls' }
      ]
    },
    faqs: [
      {
        question: 'How does Infinotel Voice AI handle regional dialects like Nepali, Hindi, and Indian English?',
        answer: 'Our acoustic conversational voice models are trained on South Asian bilingual speech patterns (including mixed Hinglish and Nepglish). They process speech with sub-600ms latency to handle table reservations, delivery status checks, and customer questions with natural regional accents.'
      },
      {
        question: 'Can Voice AI call bots integrate directly with our existing telephony and CRM?',
        answer: 'Yes. Infinotel Voice AI integrates with Indian SIP telephony, cloud PBX, and WhatsApp Business APIs. It queries live reservation tables or CRM records in real-time, books appointments, and shoots instant WhatsApp confirmation slips to the caller.'
      },
      {
        question: 'What happens if a customer asks a complex question the bot cannot answer?',
        answer: 'Our bots are designed with graceful failure boundaries. The moment elevated sentiment or an unknown inquiry is detected, the bot initiates a warm transfer to a human team member along with a live transcript on the agent screen.'
      },
      {
        question: 'Can we test audio quality before committing?',
        answer: 'Yes! You can test our interactive Voice AI simulator directly in your browser or request a live audio phone demo on your number by messaging us on WhatsApp.'
      }
    ],
    relatedBlogSlug: 'what-a-voice-ai-bot-can-and-cant-do-for-a-business'
  },

  'enterprise-erp': {
    slug: 'enterprise-erp',
    title: 'Enterprise ERP & Multi-Branch Ledger',
    shortTitle: 'Enterprise ERP',
    subtitle: 'Unified Cross-Border Operations for India and Nepal',
    heroTagline: 'Consolidate multiple branches, dual-currency accounting (INR & NPR), and tax compliance across Nepal IRD and Indian GST on a single glass pane.',
    metaTitle: 'ERP Software India & Nepal | Dual Currency IRD VAT & GST',
    metaDescription: 'Cross-border ERP software for India and Nepal. Dual-currency NPR/INR accounting, IRD Nepal VAT compliance, Indian GST ledger, and multi-branch inventory.',
    targetKeywords: [
      'ERP software India',
      'custom ERP software Nepal',
      'dual currency accounting software',
      'cross border business ERP',
      'multi branch ERP Kathmandu'
    ],
    category: 'Enterprise Infrastructure',
    statusBadge: 'In Development / Architecture',
    problemAnalysis: {
      headline: 'The Pain of Running Multi-Branch Businesses on Disconnected Ledgers',
      points: [
        {
          title: 'Dual Currency & Exchange Rate Discrepancies',
          description: 'Businesses operating across Nepal and India struggle with converting NPR and INR daily, reconciling payment gateways, and managing foreign exchange volatility.'
        },
        {
          title: 'Isolated Branch Databases (No Central View)',
          description: 'Each branch runs its own local billing software or Tally instance. Corporate management cannot see consolidated sales, inventory transfers, or branch profits without waiting 30 days.'
        },
        {
          title: 'Manual Tax Compliance Across Jurisdictions',
          description: 'Filing Nepal Inland Revenue Department (IRD) 13% VAT alongside Indian GST leads to frequent accounting discrepancies, late penalty fees, and audit headaches.'
        },
        {
          title: 'Inter-Branch Stock Shrinkage in Transit',
          description: 'Goods shipped between regional warehouses and local retail stores lack live custody handshakes, leading to unaccounted inventory loss.'
        }
      ]
    },
    solutionAnalysis: {
      headline: 'The Infinotel Approach: Centralized Multi-Branch Neural Ledger',
      description: 'We built a high-performance ERP ledger that connects all branches, POS terminals, and regional supply hubs into a unified real-time event pipeline.',
      points: [
        {
          title: 'Dual-Currency Multi-Tenant Ledger',
          description: 'Real-time bookkeeping in both NPR (Nepalese Rupee) and INR (Indian Rupee) with automated daily central bank exchange rate tracking and FX gain/loss entries.'
        },
        {
          title: 'Unified IRD VAT & Indian GST Compliance Engine',
          description: 'Automated invoice signing, tax categorization, and computerized ledger exports compliant with Nepal IRD electronic billing directives and Indian GST returns.'
        },
        {
          title: 'Real-Time Inter-Branch Stock Transfers',
          description: 'Digital manifest creation, transit tracking, and QR receipt verification between central warehouses and retail branches.'
        },
        {
          title: 'Role-Based Granular Permissions',
          description: 'Segregate access by role: Store Manager, Regional Auditor, Procurement Officer, CFO, and Executive Owner.'
        }
      ]
    },
    techTags: [
      'PostgreSQL',
      'Node.js',
      'TypeScript',
      'Dual Currency NPR/INR',
      'Nepal IRD API',
      'Indian GST E-Invoice',
      'Audit Logging',
      'Role-Based RBAC'
    ],
    architectureDetails: [
      {
        title: 'Multi-Region Replication',
        description: 'Low-latency databases deployed close to Kathmandu and Delhi operations.',
        badge: 'High Availability'
      },
      {
        title: 'Immutable Audit Trail',
        description: 'Every financial entry is versioned and cryptographically checksummed.',
        badge: 'Fraud Resistant'
      },
      {
        title: 'Automated Tax Reporting',
        description: 'One-click generation of IRD Annexure 5 & 10 reports and GST 3B formats.',
        badge: 'Compliance First'
      }
    ],
    features: [
      {
        title: 'Executive Real-Time Cockpit',
        description: 'Consolidated revenue, gross margin, branch P&L, and stock valuation refreshed every minute.',
        icon: 'BarChart3'
      },
      {
        title: 'Multi-Warehouse Inventory Mesh',
        description: 'Track stock across central pantries, transit trucks, and retail outlets on one map.',
        icon: 'Boxes'
      },
      {
        title: 'Automated Supplier Reordering',
        description: 'Purchase orders generated automatically when regional stock hits lead-time buffers.',
        icon: 'Truck'
      },
      {
        title: 'Granular Role-Based Security',
        description: 'Strict authorization preventing cashier manipulation or unauthorized discount overrides.',
        icon: 'ShieldCheck'
      }
    ],
    demoPreview: {
      videoPlaceholderText: 'Enterprise ERP Multi-Branch Simulation · Consolidated Ledger',
      posterGradient: 'from-purple-950/80 via-[#0B1F5C] to-[#070C1E]',
      demoType: 'erp',
      stats: [
        { label: 'Reconciliation Time', value: 'Zero Days' },
        { label: 'Currency Precision', value: 'Dual NPR/INR' },
        { label: 'Tax Compliance', value: 'IRD + GST' },
        { label: 'Multi-Branch Sync', value: '< 100ms' }
      ]
    },
    faqs: [
      {
        question: 'How does Infinotel handle cross-border businesses operating between India and Nepal?',
        answer: 'Our ERP includes a dual-currency ledger (INR and NPR) with automated daily exchange rate tracking and segregated tax ledgers for both Nepal VAT and Indian GST, simplifying cross-border books.'
      },
      {
        question: 'Can this replace our existing Tally or accounting software?',
        answer: 'Infinotel can either replace legacy accounting tools entirely with an integrated ledger, or export formatted journal vouchers directly to Tally if your external chartered accountant requires it.'
      },
      {
        question: 'Is data stored locally or in the cloud?',
        answer: 'We provide hybrid deployment options: primary operational data cached locally on-premise for high-speed offline continuity, with secure daily encrypted snapshots mirrored to cloud infrastructure.'
      },
      {
        question: 'Can we manage multiple franchises or legal entities?',
        answer: 'Yes. The system supports multi-company and multi-entity hierarchies with consolidated parent balance sheets alongside isolated branch ledgers.'
      }
    ],
    relatedBlogSlug: 'why-disconnected-software-costs-growing-businesses-money'
  },

  'inventory-management': {
    slug: 'inventory-management',
    title: 'Inventory Intelligence & Recipe Auto-Depletion',
    shortTitle: 'Inventory Intelligence',
    subtitle: 'Sub-Gram Stock Control and Automated WhatsApp Procurement',
    heroTagline: 'Eliminate stock pilferage, automate purchase orders when ingredients hit par levels, and calculate exact plate-level food costs in real time.',
    metaTitle: 'Inventory Management Software Nepal & India | Auto-Depletion',
    metaDescription: 'Sub-gram ingredient auto-depletion for restaurants and retail. Real-time par levels, recipe bill of materials, WhatsApp purchase orders, and variance auditing.',
    targetKeywords: [
      'inventory management software Nepal',
      'restaurant inventory software',
      'recipe costing software',
      'par level inventory',
      'stock control software Kathmandu'
    ],
    category: 'Supply Chain & Cost Control',
    statusBadge: 'Live Prototype & Pilot',
    problemAnalysis: {
      headline: 'Where Restaurant and Retail Margins Silently Disappear',
      points: [
        {
          title: 'Unrecorded Kitchen Theft & Spoilage',
          description: 'Without dish-level ingredient decrementing, high-cost items (meat, cheese, imported oils, spirits) disappear from pantries without accountability.'
        },
        {
          title: 'Emergency Overpriced Grocery Purchases',
          description: 'A line cook yells "paneer is finished" in the middle of a Friday rush. Staff rush to retail grocery stores and buy supplies at 25% higher costs than wholesale prices.'
        },
        {
          title: 'Unscientific Reordering (Overstocking vs. Stockouts)',
          description: 'Managers place supplier orders based on guesswork, tying up working capital in slow-moving perishables that spoil before they can be used.'
        },
        {
          title: 'Manual Paper Purchase Orders',
          description: 'Writing orders on paper slips or casual WhatsApp voice notes leads to supplier delivery disputes and incorrect quantities.'
        }
      ]
    },
    solutionAnalysis: {
      headline: 'The Infinotel Approach: Precision Bill of Materials (BOM) & WhatsApp POs',
      description: 'We connect your billing counter directly to pantry scales, automatically deducting sub-ingredients with every cash register ding.',
      points: [
        {
          title: 'Recipe-Level Auto-Depletion (BOM)',
          description: 'Every plate of Momo, Thali, or Cocktail deducts exact gram weights of raw ingredients from your master inventory ledger the instant it is punched.'
        },
        {
          title: 'Automated WhatsApp Supplier POs',
          description: 'When stock drops below calculated par levels, the system drafts a clean purchase order and sends it directly to your vendor’s WhatsApp for one-tap approval.'
        },
        {
          title: 'Weekly Variance Audits',
          description: 'Instantly compare theoretical stock (what should remain based on sales) against physical counts to flag portioning issues or shrinkage within 24 hours.'
        },
        {
          title: 'Batch Tracking & Expiry Alerts',
          description: 'Track perishables by delivery date, enforcing First-In, First-Out (FIFO) kitchen discipline and alerting chefs 48 hours before ingredients expire.'
        }
      ]
    },
    techTags: [
      'Real-Time Event Stream',
      'Sub-Gram Precision BOM',
      'WhatsApp Cloud API',
      'FIFO Batch Ledger',
      'Barcode & RFID Scanner',
      'Par-Level Algorithms',
      'Mobile Pantry Audit PWA'
    ],
    architectureDetails: [
      {
        title: 'Micro-Weight Precision',
        description: 'Tracks liquids, powders, and proteins down to 0.1 gram variance.',
        badge: 'Zero Drift'
      },
      {
        title: 'Automated WhatsApp Procurement',
        description: 'Drafts, sends, and logs supplier purchase orders without email logins.',
        badge: 'One-Tap PO'
      },
      {
        title: 'Audit Discrepancy Radar',
        description: 'Flags portioning anomalies and unauthorized dispatches immediately.',
        badge: 'Variance Catch'
      }
    ],
    features: [
      {
        title: 'Ingredient Recipe Calculator',
        description: 'Build compound recipes and see real-time cost-of-goods-sold (COGS) update as supplier prices change.',
        icon: 'Utensils'
      },
      {
        title: 'Dynamic Par-Level Engine',
        description: 'Calculates safety stock based on daily sales velocity and supplier transit lead times.',
        icon: 'TrendingUp'
      },
      {
        title: 'Mobile Stocktake App',
        description: 'Staff perform rapid shelf counts using their phone camera as a barcode scanner.',
        icon: 'QrCode'
      },
      {
        title: 'Supplier Performance Ledger',
        description: 'Track delivery reliability, invoice price hikes, and defective return rates per vendor.',
        icon: 'Truck'
      }
    ],
    demoPreview: {
      videoPlaceholderText: 'Interactive Inventory Telemetry · Real-Time Par Level Radar',
      posterGradient: 'from-blue-950/80 via-[#0B1F5C] to-[#070C1E]',
      demoType: 'inventory',
      stats: [
        { label: 'COGS Reduction', value: '8% - 14%' },
        { label: 'Stockout Frequency', value: '-92%' },
        { label: 'PO Approval Time', value: '< 30s' },
        { label: 'Audit Variance', value: '< 0.5%' }
      ]
    },
    faqs: [
      {
        question: 'How does restaurant inventory recipe auto-depletion work for dishes like momos?',
        answer: 'Each menu item is linked to a sub-ingredient Bill of Materials (BOM). For example, selling a plate of Buff Steamed Momo automatically depletes 100g buff meat, 60g flour, onions, and sesame oil from your central inventory ledger, alerting managers when ingredients reach safety par levels.'
      },
      {
        question: 'How do suppliers receive purchase orders if they do not have a portal?',
        answer: 'Infinotel formats purchase orders as clean, branded PDF/text messages sent directly to your vendor’s WhatsApp with quantities, agreed prices, and required delivery time slots.'
      },
      {
        question: 'How long does it take to enter our recipes into the system?',
        answer: 'Our onboarding engineering team assists in digitizing your menu recipes and pantry ingredient master lists, typically completing setup in 48 to 72 hours.'
      },
      {
        question: 'Can this run in retail stores or warehouses?',
        answer: 'Yes. In retail, inventory tracking operates on unit barcodes with batch serial numbers and size/color matrix options.'
      }
    ],
    relatedBlogSlug: 'inventory-management-basics-for-restaurants-and-retail'
  },

  'business-automation': {
    slug: 'business-automation',
    title: 'Business Automation & Event Mesh',
    shortTitle: 'Business Automation',
    subtitle: 'Zero-Touch Event Pipelines Connecting Every Operation',
    heroTagline: 'Eliminate human copy-pasting between apps. When an order is placed, bills settle, stock depletes, and WhatsApp receipts fire in sub-milliseconds.',
    metaTitle: 'Business Automation Software India & Nepal | Webhook Pipelines',
    metaDescription: 'Sub-millisecond event automation connecting billing, inventory, WhatsApp receipts, and accounting ledgers without manual copy-pasting.',
    targetKeywords: [
      'business automation software',
      'event driven architecture',
      'WhatsApp automation for business',
      'custom software development India',
      'API integration Nepal'
    ],
    category: 'Enterprise Middleware',
    statusBadge: 'Engine Benchmark Pilot',
    problemAnalysis: {
      headline: 'The Hidden Payroll Tax of Disconnected Software Silos',
      points: [
        {
          title: 'The Human Copy-Paste Bottleneck',
          description: 'Employees spend hours re-typing numbers from WhatsApp into POS terminals, and from paper receipts into Excel spreadsheets or accounting software.'
        },
        {
          title: 'Delayed Customer Notifications',
          description: 'Customers are left guessing whether their booking or order was received because staff forget to send manual SMS or WhatsApp confirmations.'
        },
        {
          title: 'Data Discrepancies and Duplicate Invoices',
          description: 'When systems do not talk to each other, addresses get misspelled, item codes mismatch, and financial ledgers become corrupted.'
        },
        {
          title: 'Fragile Third-Party Automation Zapiers',
          description: 'Generic automation tools frequently fail, break on payload changes, and charge exorbitant recurring fees for simple transactional webhooks.'
        }
      ]
    },
    solutionAnalysis: {
      headline: 'The Infinotel Approach: Sub-Millisecond Neural Event Bus',
      description: 'We build enterprise event meshes where every action in your business broadcasts an event that instantly triggers synchronized workflows across all departments.',
      points: [
        {
          title: 'Sub-Millisecond Message Broker',
          description: 'When a POS terminal closes an order, events publish to our ultra-low latency bus, updating the pantry inventory, sending a WhatsApp receipt, and posting to accounting simultaneously.'
        },
        {
          title: 'Zero-Touch WhatsApp Customer Journeys',
          description: 'Automated dynamic receipts, reservation reminders, and delivery tracking links dispatched within 500 milliseconds of order creation.'
        },
        {
          title: 'Enterprise Webhook Integrations',
          description: 'Pre-built connectors for payment rails (eSewa, Khalti, UPI), delivery platforms, SMS gateways, and legacy accounting tools.'
        },
        {
          title: 'Dead-Letter Queue & Auto-Retry Reliability',
          description: 'If a recipient network fails temporarily, events queue with exponential backoff and replay automatically once connectivity returns.'
        }
      ]
    },
    techTags: [
      'Kafka / RabbitMQ Protocols',
      'Webhooks Mesh',
      'WhatsApp Cloud API',
      'Sub-Millisecond Broker',
      'Idempotent Event Locks',
      'TypeScript',
      'Node.js Microservices'
    ],
    architectureDetails: [
      {
        title: 'Zero Data Loss Engine',
        description: 'Guaranteed at-least-once message delivery with idempotent receiver locks.',
        badge: '99.99% Reliability'
      },
      {
        title: 'Transactional Telemetry',
        description: 'Live event stream dashboard visualizing every system message and payload.',
        badge: 'Real-Time Radar'
      },
      {
        title: 'Zero-Code Rule Engine',
        description: 'Custom conditional business logic (e.g. "If VIP customer spends > Rs. 5000, trigger WhatsApp voucher").',
        badge: 'Flexible Rules'
      }
    ],
    features: [
      {
        title: 'Instant WhatsApp Digital Receipts',
        description: 'Save thermal paper costs and build customer phone databases with zero friction.',
        icon: 'Receipt'
      },
      {
        title: 'Automated Daily Sales Digests',
        description: 'Owners receive an encrypted summary of sales, expenses, and cash in drawer on WhatsApp every night at 11:30 PM.',
        icon: 'Send'
      },
      {
        title: 'Omnichannel Webhook Routing',
        description: 'Connect Shopify, WooCommerce, Swiggy, Zomato, or custom mobile apps into one unified order pipeline.',
        icon: 'Cpu'
      },
      {
        title: 'Fail-Safe Event Auditing',
        description: 'Inspect every event payload with visual replay tools to debug third-party gateway hiccups instantly.',
        icon: 'Activity'
      }
    ],
    demoPreview: {
      videoPlaceholderText: 'Interactive Event Bus Simulator · Live Sub-Millisecond Stream',
      posterGradient: 'from-amber-950/80 via-[#0B1F5C] to-[#070C1E]',
      demoType: 'automation',
      stats: [
        { label: 'Event Latency', value: '< 15ms' },
        { label: 'WhatsApp Delivery', value: '< 2.5s' },
        { label: 'Paperless Rate', value: '82%' },
        { label: 'Human Data Entry', value: 'Zero' }
      ]
    },
    faqs: [
      {
        question: 'Can this connect our existing software without replacing everything?',
        answer: 'Yes. Our automation mesh acts as intelligent middleware. We connect to your existing databases, billing terminals, or online storefronts via secure APIs and webhooks.'
      },
      {
        question: 'Is WhatsApp messaging officially verified and safe from number bans?',
        answer: 'Yes. We use the official Meta WhatsApp Cloud API with verified business numbers, pre-approved message templates, and two-way session security, eliminating any ban risks associated with unofficial scrapers.'
      },
      {
        question: 'What happens if a customer’s phone is switched off or unreachable?',
        answer: 'The event broker registers the delivery state and retries based on configurable rules, logging the status for audit transparency.'
      },
      {
        question: 'How quickly can custom workflow automations be deployed?',
        answer: 'Standard pipelines (such as WhatsApp receipts and daily executive sales digests) can be activated in as little as 3 to 5 business days.'
      }
    ],
    relatedBlogSlug: 'why-disconnected-software-costs-growing-businesses-money'
  },

  'web-mobile-apps': {
    slug: 'web-mobile-apps',
    title: 'Custom Web & Mobile Apps (Offline-First)',
    shortTitle: 'Custom Web & Mobile Apps',
    subtitle: 'High-Performance Progressive Web Apps & Native Mobile Architectures',
    heroTagline: 'Bespoke web portals, Android/iOS applications, and hardware-connected tools engineered for sub-second speed and offline field reliability.',
    metaTitle: 'Custom Web & Mobile App Development | India & Nepal',
    metaDescription: 'High-performance Progressive Web Apps and mobile applications with offline storage, Bluetooth thermal printing, and sub-second load times.',
    targetKeywords: [
      'custom software development India',
      'PWA development Nepal',
      'offline first web apps',
      'thermal printer mobile app',
      'custom mobile app development Kathmandu'
    ],
    category: 'Custom Engineering',
    statusBadge: 'Active Deployment',
    problemAnalysis: {
      headline: 'The Trap of Bloated Web Apps and Generic SaaS Templates',
      points: [
        {
          title: 'Slow Loading on 3G/4G Networks',
          description: 'Heavy, bloated web portals take 6 to 10 seconds to load on mobile connections across non-metro regions, driving bounce rates above 60%.'
        },
        {
          title: 'No Hardware Connectivity (Bluetooth/Printers)',
          description: 'Standard web applications cannot talk directly to ESC/POS thermal printers, weighing scales, or magnetic card readers without cumbersome desktop drivers.'
        },
        {
          title: 'App Store Gatekeeping & High Fees',
          description: 'Native app stores take weeks to review simple updates and take substantial cuts on digital transactions.'
        },
        {
          title: 'Complete Failure on Dropped Signals',
          description: 'When field agents or delivery riders enter low-signal basements, their mobile forms freeze, losing critical entered data.'
        }
      ]
    },
    solutionAnalysis: {
      headline: 'The Infinotel Approach: Offline-First Progressive Web Architecture',
      description: 'We build ultra-lightweight, hardware-integrated Progressive Web Apps (PWAs) and native mobile tools that install instantly and work seamlessly offline.',
      points: [
        {
          title: 'Instant Installation with Zero App Store Friction',
          description: 'Users add the app directly to their home screen from their browser with one tap, saving megabytes of download space and bypassing store delays.'
        },
        {
          title: 'Direct Bluetooth & USB Peripheral Handshakes',
          description: 'Native Web Bluetooth and WebUSB protocols allow our mobile apps to communicate directly with thermal printers, barcode scanners, and cash drawers.'
        },
        {
          title: 'Sub-Second Cold Starts (< 800ms)',
          description: 'Engineered with clean React/TypeScript code, pre-rendered asset caching, and zero framework bloat.'
        },
        {
          title: 'Local Database Persistence (IndexedDB/SQLite)',
          description: 'All field operations, form entries, and orders save locally first and background-sync with cryptographic checksums when connectivity returns.'
        }
      ]
    },
    techTags: [
      'React / Next.js',
      'TypeScript',
      'Tailwind CSS',
      'PWA Service Workers',
      'Web Bluetooth API',
      'IndexedDB / SQLite',
      'Offline-First Mesh',
      'WebSockets'
    ],
    architectureDetails: [
      {
        title: 'Edge CDN Acceleration',
        description: 'Static assets served from regional edge points in India and Nepal.',
        badge: 'Sub-50ms TTFB'
      },
      {
        title: 'Direct Hardware I/O',
        description: 'Connects directly to thermal printers and scanners from the browser.',
        badge: 'Driverless'
      },
      {
        title: 'Background Sync Engine',
        description: 'Queues transactions during zero-connectivity and syncs silently.',
        badge: 'Field Ready'
      }
    ],
    features: [
      {
        title: 'One-Tap Installable PWA',
        description: 'Works as a full-screen app on iOS, Android, macOS, and Windows with desktop notifications.',
        icon: 'Download'
      },
      {
        title: 'Direct Receipt Printing',
        description: 'Print 80mm bills directly from a smartphone or tablet via Bluetooth without third-party printer drivers.',
        icon: 'Printer'
      },
      {
        title: 'Offline Field Data Entry',
        description: 'Delivery drivers, warehouse clerks, and sales reps can enter data in rural areas with zero connectivity.',
        icon: 'WifiOff'
      },
      {
        title: 'Custom Brand Identity',
        description: 'Tailored pixel-by-pixel to your brand aesthetic, with smooth micro-interactions and dark/light modes.',
        icon: 'Palette'
      }
    ],
    demoPreview: {
      videoPlaceholderText: 'Interactive PWA Hardware Simulator · Bluetooth Printing',
      posterGradient: 'from-indigo-950/80 via-[#0B1F5C] to-[#070C1E]',
      demoType: 'apps',
      stats: [
        { label: 'Bundle Size', value: '< 180 KB' },
        { label: 'Cold Load Time', value: '< 600ms' },
        { label: 'Offline Capability', value: '100%' },
        { label: 'Hardware Support', value: 'Bluetooth & USB' }
      ]
    },
    faqs: [
      {
        question: 'What is the advantage of a Progressive Web App (PWA) over a native app?',
        answer: 'PWAs install instantly from a link or QR code without visiting the App Store, take 95% less storage on the user phone, work offline, and allow instant software updates without waiting for app store approval.'
      },
      {
        question: 'Can a web app print to thermal receipt printers?',
        answer: 'Yes! Using modern Web Bluetooth and ESC/POS network protocols, our apps send direct print commands to portable Bluetooth belt printers and counter LAN thermal printers.'
      },
      {
        question: 'Do you build native Android and iOS apps if we require them?',
        answer: 'Yes. We also develop native mobile apps using React Native and Flutter when app store presence or specialized hardware sensors are specifically required.'
      },
      {
        question: 'How do you handle intellectual property (IP) and source code ownership?',
        answer: 'You own 100% of the custom source code, assets, and intellectual property. We hand over the complete Git repository and deployment pipelines upon project milestone completion.'
      }
    ],
    relatedBlogSlug: 'why-disconnected-software-costs-growing-businesses-money'
  }
};

export function getAllSolutions(): SolutionData[] {
  return Object.values(SOLUTIONS_DATA);
}

export function getSolutionBySlug(slug: string): SolutionData | undefined {
  return SOLUTIONS_DATA[slug];
}
