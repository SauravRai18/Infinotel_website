/**
 * Resource Intelligence & Education Center
 * Categorized data for Blog posts, Webinars, and Case Studies.
 */

export interface BaseResource {
  id: string;
  slug: string;
  title: string;
  date: string;
  description: string;
  category: 'Blog' | 'Webinars' | 'Case Studies';
}

export interface BlogItem extends BaseResource {
  category: 'Blog';
  categoryTag: string;
  readingTime: string;
  author: string;
  authorRole: string;
  highlightMetric?: string;
  tagColor?: string;
  snippet: string;
}

export interface WebinarItem extends BaseResource {
  category: 'Webinars';
  duration: string;
  badge: string;
  badgeColor: string;
  presenter: string;
  presenterRole: string;
  whatsappSubject: string;
  keyTakeaway: string;
  recordingUrl?: string;
}

export interface CaseStudyItem extends BaseResource {
  category: 'Case Studies';
  categoryTag: string;
  readingTime: string;
  clientIndustry: string;
  highlightMetric: string;
  tagColor: string;
  snippet: string;
}

export type Resource = BlogItem | WebinarItem | CaseStudyItem;

/**
 * 1. Blog & Engineering Guides
 */
export const blogData: BlogItem[] = [
  {
    id: 'blog-nepal-pos',
    slug: 'how-to-choose-a-restaurant-pos-in-nepal',
    title: 'How to Choose a Restaurant POS in Nepal (with eSewa & Khalti Support)',
    date: 'October 24, 2026',
    category: 'Blog',
    categoryTag: 'POS & WALLET INTEGRATION',
    readingTime: '6 min read',
    author: 'Infinotel Systems Core',
    authorRole: 'Systems Engineering Team',
    highlightMetric: '100% Offline KOT',
    tagColor: 'text-cyan-400',
    description: 'A practical, battle-tested guide for Kathmandu and Pokhara restaurant owners on choosing a reliable POS with offline-first billing, local thermal KOT printing, and native eSewa, Khalti, and Fonepay QR integration.',
    snippet: 'Offline-first KOT printing, dynamic wallet QR codes, and Nepal IRD tax compliance requirements.'
  },
  {
    id: 'blog-voice-ai-reality',
    slug: 'what-a-voice-ai-bot-can-and-cant-do-for-a-business',
    title: 'What a Voice AI Bot Can (and Can\'t) Do for Your Business in 2026',
    date: 'October 18, 2026',
    category: 'Blog',
    categoryTag: 'VOICE AI REALITY CHECK',
    readingTime: '8 min read',
    author: 'Infinotel Systems Core',
    authorRole: 'Systems Architecture Team',
    highlightMetric: 'Sub-600ms Latency',
    tagColor: 'text-pink-400',
    description: 'Cutting through the aggressive marketing hype around Conversational Voice AI: acoustic latency constraints, background kitchen noise handling, regional accents, and human escalation boundaries.',
    snippet: 'Cutting through the marketing hype: acoustic latency, background noise handling, and empathy boundaries.'
  },
  {
    id: 'blog-agent-assist',
    slug: 'what-is-agent-assist-for-call-centers',
    title: 'Agent Assist for Call Centers: Human + AI Hybrid Co-Pilots',
    date: 'October 12, 2026',
    category: 'Blog',
    categoryTag: 'ENTERPRISE SUPPORT COPILOT',
    readingTime: '7 min read',
    author: 'Infinotel Systems Core',
    authorRole: 'Enterprise Support Architecture',
    highlightMetric: '42% AHT Reduction',
    tagColor: 'text-indigo-400',
    description: 'Why leading contact centers pair human empathy with real-time AI knowledge-retrieval cards, continuous call transcription, and zero hallucination risk during high-stakes customer calls.',
    snippet: 'Real-time call transcription, instant contextual knowledge cards, and zero hallucination risk.'
  }
];

/**
 * 2. Webinars & Technical Masterclasses
 */
export const webinarData: WebinarItem[] = [
  {
    id: 'webinar-pos-mesh',
    slug: 'webinar-zero-downtime-restaurant-mesh-networks',
    title: 'Zero-Downtime Restaurant Mesh Networks in High-Density Operations',
    date: 'October 28, 2026',
    category: 'Webinars',
    duration: '28 mins',
    badge: 'RECORDED MASTERCLASS',
    badgeColor: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    presenter: 'Infinotel Systems Core',
    presenterRole: 'Systems Engineering Team',
    whatsappSubject: 'Webinar: Zero-Downtime POS Mesh Masterclass',
    keyTakeaway: 'Local SQLite WAL mode + LAN multicast zero-configuration sync',
    recordingUrl: '#insights/webinars',
    description: 'How peer-to-peer SQLite sync keeps restaurant cash counters, thermal KOT printers, and kitchen displays firing even when fiber lines get severed during weekend rush hours.'
  },
  {
    id: 'webinar-voice-telephony',
    slug: 'webinar-sub-600ms-conversational-voice-telephony',
    title: 'Sub-600ms Conversational Voice Telephony in Regional Dialects',
    date: 'October 20, 2026',
    category: 'Webinars',
    duration: '34 mins',
    badge: 'TECHNICAL WALKTHROUGH',
    badgeColor: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
    presenter: 'Infinotel Systems Core',
    presenterRole: 'Acoustic Systems Team',
    whatsappSubject: 'Webinar: Voice AI Telephony Masterclass',
    keyTakeaway: 'Interruption handling & dual-channel RTP streaming',
    recordingUrl: '#insights/webinars',
    description: 'Deep dive into acoustic latency tuning, SIP trunking, and streaming LLM pipelines for natural speech in Nepali, Hindi, and Indian English accents without awkward silence.'
  },
  {
    id: 'webinar-cross-border-erp',
    slug: 'webinar-cross-border-accounting-architecture',
    title: 'Cross-Border Accounting Architecture: Nepal IRD & India GST',
    date: 'October 10, 2026',
    category: 'Webinars',
    duration: '40 mins',
    badge: 'ARCHITECTURE BRIEF',
    badgeColor: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
    presenter: 'Infinotel Systems Core',
    presenterRole: 'Enterprise Tax Tech Group',
    whatsappSubject: 'Webinar: Cross-Border Tax Architecture',
    keyTakeaway: 'Immutable audit logs & automated tax invoice generation',
    recordingUrl: '#insights/webinars',
    description: 'Architecting dual-ledger financial systems compliant with Nepal Inland Revenue Department (IRD) computerized billing rules alongside Indian GST e-Invoicing protocols.'
  }
];

/**
 * 3. Case Studies & ROI Audits
 */
export const caseStudyData: CaseStudyItem[] = [
  {
    id: 'case-pos-roi',
    slug: 'pos-vs-manual-billing-what-small-restaurants-lose',
    title: 'POS vs Manual Billing: What Small Restaurants Lose Monthly',
    date: 'October 22, 2026',
    category: 'Case Studies',
    categoryTag: 'HOSPITALITY ROI AUDIT',
    readingTime: '7 min read',
    clientIndustry: 'Multi-Outlet Bistro & Quick Service Restaurant',
    highlightMetric: '₹45,000/mo Saved',
    tagColor: 'text-emerald-400',
    description: 'An itemized breakdown of monthly financial leakage across 3 outlets: free beverage modifiers, unbilled kitchen slippage, and tedious end-of-night calculator reconciliation errors.',
    snippet: 'Itemized financial leakage: free modifiers, kitchen slippage, and end-of-night calculator reconciliation.'
  },
  {
    id: 'case-disconnected-software',
    slug: 'why-disconnected-software-costs-growing-businesses-money',
    title: 'The Real Cost of Disconnected Software Silos in Enterprises',
    date: 'October 15, 2026',
    category: 'Case Studies',
    categoryTag: 'ENTERPRISE SYSTEM SILOS',
    readingTime: '9 min read',
    clientIndustry: 'Wholesale FMCG & Retail Distribution',
    highlightMetric: '18hrs/wk Reclaimed',
    tagColor: 'text-purple-400',
    description: 'A study of how bridging disconnected CRM, legacy tally accounting, and warehouse spreadsheets eliminated the human copy-paste tax and ghost stockout disputes.',
    snippet: 'The human copy-paste tax, ghost inventory stockouts, and conflicting weekly spreadsheets.'
  },
  {
    id: 'case-inventory-basics',
    slug: 'inventory-management-basics-for-restaurants-and-retail',
    title: 'Multi-Branch Inventory & Recipe Depletion Fundamentals',
    date: 'September 30, 2026',
    category: 'Case Studies',
    categoryTag: 'SUPPLY CHAIN FUNDAMENTALS',
    readingTime: '6 min read',
    clientIndustry: 'Regional Cloud Kitchen Chain (4 Hubs)',
    highlightMetric: '14% Wastage Drop',
    tagColor: 'text-blue-400',
    description: 'How real-time bill-of-materials (BOM) ingredient depletion and automatic WhatsApp purchase orders reduced perishable food wastage by 14% across four kitchen hubs.',
    snippet: 'Setting automated par levels, BOM recipe deductions, and automated WhatsApp supplier purchase orders.'
  }
];

/**
 * Categorized Resources Object Map
 */
export const RESOURCES_DATA = {
  blog: blogData,
  webinars: webinarData,
  caseStudies: caseStudyData
};

/**
 * All Resources Unified Array
 */
export const ALL_RESOURCES: Resource[] = [
  ...blogData,
  ...webinarData,
  ...caseStudyData
];

// Compatibility aliases
export const RESOURCE_BLOGS = blogData;
export const RESOURCE_WEBINARS = webinarData;
export const RESOURCE_CASE_STUDIES = caseStudyData;
