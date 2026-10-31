/**
 * Site-wide FAQ Data and Schema.org FAQPage Structured Data
 * Optimized for Google Search rich snippets, knowledge graph enhancement,
 * and high-intent local search queries across India & Nepal.
 */

export interface FAQItem {
  question: string;
  answer: string;
  category?: 'pos' | 'payments' | 'voice-ai' | 'compliance' | 'inventory';
}

export const siteWideFaqs: FAQItem[] = [
  {
    question: 'Does Infinotel Restaurant POS support eSewa and Khalti digital wallet payments in Nepal?',
    answer: 'Yes, Infinotel Restaurant POS natively supports direct dynamic QR code billing for eSewa, Khalti, and Fonepay network mobile banking apps across Nepal, in addition to UPI and international credit card gateways for India and cross-border hospitality.',
    category: 'payments'
  },
  {
    question: 'How does Infinotel Restaurant POS operate when internet connectivity drops?',
    answer: 'Infinotel POS is engineered with a local-first offline architecture using SQLite WAL and local mesh networking. Floor staff can punch table orders, modify items, and print thermal Kitchen Order Tickets (KOT) seamlessly without active internet. Transactions automatically sync to the cloud once connectivity resumes.',
    category: 'pos'
  },
  {
    question: 'What acoustic latency does Infinotel Conversational Voice AI achieve for phone ordering?',
    answer: 'Infinotel Voice AI agents achieve sub-600ms acoustic response times with real-time interruption handling, background kitchen noise cancellation, and accent adaptation for Nepali, Hindi, and Indian English.',
    category: 'voice-ai'
  },
  {
    question: 'Is Infinotel POS compliant with Nepal IRD electronic billing and Indian GST requirements?',
    answer: 'Yes, Infinotel features dual-tax computerized billing engines with certified fiscal audit logs compliant with the Nepal Inland Revenue Department (IRD) electronic billing directives and Indian GST e-Invoicing standards.',
    category: 'compliance'
  },
  {
    question: 'Can Infinotel POS synchronize kitchen orders across multiple thermal printers and KDS screens?',
    answer: 'Yes, Infinotel intelligently routes orders based on station rules (e.g., bar, grill, tandoor, desserts) across network thermal printers and Kitchen Display System (KDS) screens with zero duplicate tickets.',
    category: 'pos'
  },
  {
    question: 'How does real-time recipe-level inventory auto-depletion work in Infinotel?',
    answer: 'Every time a menu item or bill is settled, Infinotel Inventory Intelligence automatically deducts raw ingredient stock down to gram and milliliter units, issuing reorder alerts before critical stockouts occur.',
    category: 'inventory'
  }
];

export const SITE_WIDE_FAQ_PAGE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  'mainEntity': siteWideFaqs.map((faq) => ({
    '@type': 'Question',
    'name': faq.question,
    'acceptedAnswer': {
      '@type': 'Answer',
      'text': faq.answer
    }
  }))
};
