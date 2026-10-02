import { useEffect } from 'react';
import { getBaseUrl } from './generateMetadata';

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
  region?: 'India' | 'Nepal' | 'All';
}

export interface FAQSchemaOptions {
  id?: string;
  pageUrl?: string;
  pageTitle?: string;
  areaServed?: string[];
  inLanguage?: string;
}

/**
 * Standard solutions FAQs optimized for local search indexing in India and Nepal
 */
export const SOLUTIONS_LOCAL_FAQS: FAQItem[] = [
  {
    category: 'Restaurant POS',
    region: 'Nepal',
    question: 'Does the Infinotel POS support local Nepali payment wallets like eSewa and Khalti?',
    answer: 'Yes. Infinotel POS includes native API integrations for dynamic QR codes from eSewa, Khalti, and the Fonepay mobile banking network. When a customer scans and pays, the POS registers the payment via real-time webhooks, auto-closes the table, and triggers thermal receipt printing without manual verification delays.'
  },
  {
    category: 'Restaurant POS',
    region: 'Nepal',
    question: 'Can restaurants in Kathmandu, Pokhara, and Chitwan use the POS during internet outages?',
    answer: 'Yes. Infinotel POS is built with an offline-first local network mesh. Your terminals continue punching Kitchen Order Tickets (KOTs), printing bills to Bluetooth or LAN thermal printers, and tracking table statuses without internet. All data queues locally and synchronizes automatically to the cloud once connectivity resumes.'
  },
  {
    category: 'Restaurant POS',
    region: 'Nepal',
    question: 'Is Infinotel POS compliant with Nepal Inland Revenue Department (IRD) billing standards?',
    answer: 'Yes. Infinotel supports IRD-approved computerized billing standards, 13% Nepal VAT, and mandatory 10% hospitality service charges, alongside GST compliance for multi-location restaurant chains operating in India.'
  },
  {
    category: 'Voice AI',
    region: 'All',
    question: 'How does Infinotel Voice AI handle regional dialects like Nepali, Hindi, and Indian English?',
    answer: 'Our acoustic conversational voice models are trained on South Asian bilingual speech patterns (including mixed Hinglish and Nepglish). They process speech with sub-600ms latency to handle table reservations, delivery status checks, and customer questions with natural regional accents.'
  },
  {
    category: 'Voice AI',
    region: 'India',
    question: 'Can Voice AI call bots integrate directly with our existing telephony and CRM?',
    answer: 'Yes. Infinotel Voice AI integrates with Indian SIP telephony, cloud PBX, and WhatsApp Business APIs. It queries live reservation tables or CRM records in real-time, books appointments, and shoots instant WhatsApp confirmation slips to the caller.'
  },
  {
    category: 'Inventory & ERP',
    region: 'Nepal',
    question: 'How does restaurant inventory recipe auto-depletion work for dishes like momos?',
    answer: 'Each menu item is linked to a sub-ingredient Bill of Materials (BOM). For example, selling a plate of Buff Steamed Momo automatically depletes 100g buff meat, 60g flour, onions, and sesame oil from your central inventory ledger, alerting managers when ingredients reach safety par levels.'
  },
  {
    category: 'Enterprise ERP',
    region: 'All',
    question: 'How does Infinotel support cross-border operations between India and Nepal?',
    answer: 'Our ERP features a unified multi-branch ledger with dual-currency bookkeeping (INR and NPR), automated exchange rate calculations, and separate compliance pipelines for Nepal IRD VAT and Indian GST.'
  },
  {
    category: 'Operations',
    region: 'All',
    question: 'What hardware is required and how fast can a restaurant go live?',
    answer: 'Infinotel runs on existing hardware: iPads, Android tablets, Windows POS touchscreens, or standard desktop PCs, paired with standard 80mm ESC/POS thermal printers. Most independent restaurants go live within 48 to 72 hours, including menu digitizing and staff training.'
  }
];

/**
 * Builds standard Schema.org FAQPage JSON structure
 */
export function buildFAQPageJsonLd(faqs: FAQItem[], options: FAQSchemaOptions = {}) {
  const baseUrl = getBaseUrl();
  const pageUrl = options.pageUrl || (typeof window !== 'undefined' ? window.location.href : baseUrl);
  const schemaId = `${pageUrl}#faq`;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': schemaId,
    name: options.pageTitle || 'Infinotel Solutions FAQ — India & Nepal',
    inLanguage: options.inLanguage || 'en',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    })),
    about: {
      '@type': 'Organization',
      name: 'Infinotel Private Limited',
      url: baseUrl,
      areaServed: (options.areaServed || ['India', 'Nepal']).map(country => ({
        '@type': 'Country',
        name: country
      }))
    }
  };
}

/**
 * Injects or updates an FAQPage JSON-LD <script> element dynamically in document head
 */
export function injectFAQPageSchema(
  faqs: FAQItem[], 
  options: FAQSchemaOptions = {}
): HTMLScriptElement | null {
  if (typeof document === 'undefined') return null;

  const scriptId = options.id || 'infinotel-faqpage-schema';
  let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;

  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = scriptId;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }

  const schemaJson = buildFAQPageJsonLd(faqs, options);
  scriptEl.textContent = JSON.stringify(schemaJson, null, 2);

  return scriptEl;
}

/**
 * Removes the injected FAQPage schema script element
 */
export function removeFAQPageSchema(id: string = 'infinotel-faqpage-schema'): void {
  if (typeof document === 'undefined') return;
  const scriptEl = document.getElementById(id);
  if (scriptEl && scriptEl.parentNode) {
    scriptEl.parentNode.removeChild(scriptEl);
  }
}

/**
 * React Hook for automatic lifecycle-managed FAQPage schema markup injection
 */
export function useFAQPageSchema(
  faqs: FAQItem[] = SOLUTIONS_LOCAL_FAQS, 
  options: FAQSchemaOptions = {}
): void {
  useEffect(() => {
    injectFAQPageSchema(faqs, options);

    return () => {
      // Clean up on component unmount
      removeFAQPageSchema(options.id);
    };
  }, [JSON.stringify(faqs), options.pageUrl, options.pageTitle, options.id]);
}
