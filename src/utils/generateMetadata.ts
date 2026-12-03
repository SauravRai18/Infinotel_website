import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export interface SEOPageConfig {
  title: string;
  description: string;
  path?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  keywords?: string[];
  noindex?: boolean;
  breadcrumbs?: Array<{ name: string; url: string }>;
  faq?: Array<{ question: string; answer: string }>;
  service?: {
    name: string;
    description: string;
    serviceType: string;
    areaServed?: string[];
  };
  softwareApplication?: {
    name: string;
    operatingSystem?: string;
    applicationCategory?: string;
    description: string;
    price?: string;
    priceCurrency?: string;
  };
  article?: {
    headline: string;
    datePublished: string;
    dateModified?: string;
    authorName: string;
    description: string;
    image?: string;
  };
  customJsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export interface GeneratedMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  metaTags: Array<{ name?: string; property?: string; content: string }>;
  jsonLdList: Array<Record<string, unknown>>;
}

/**
 * Returns the base absolute domain URL
 */
export function getBaseUrl(): string {
  if (typeof window !== 'undefined' && window.location.origin) {
    return window.location.origin;
  }
  // Production fallback domain [CONFIRM DOMAIN]
  return 'https://infinotel.com';
}

/**
 * Standard Organization Schema.org for Infinotel Private Limited
 */
export function buildOrganizationSchema(baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: 'Infinotel Private Limited',
    alternateName: 'Infinotel',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    email: SITE_CONFIG.contactEmail,
    telephone: `+${SITE_CONFIG.whatsappNumber}`,
    description: SITE_CONFIG.tagline,
    areaServed: [
      {
        '@type': 'Country',
        name: 'India'
      },
      {
        '@type': 'Country',
        name: 'Nepal'
      }
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: `+${SITE_CONFIG.whatsappNumber}`,
        contactType: 'sales and customer service',
        availableLanguage: ['English', 'Hindi', 'Nepali'],
        areaServed: ['IN', 'NP']
      }
    ],
    sameAs: [
      SITE_CONFIG.socialLinks.linkedin,
      SITE_CONFIG.socialLinks.twitter,
      'https://instagram.com/infinotel', // [CONFIRM]
      'https://facebook.com/infinotel', // [CONFIRM]
      'https://youtube.com/@infinotel' // [CONFIRM]
    ]
  };
}

/**
 * Standard WebSite Schema.org for the Home Page
 */
export function buildWebSiteSchema(baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: 'Infinotel Private Limited',
    alternateName: 'Infinotel',
    description: SITE_CONFIG.subTagline,
    publisher: {
      '@id': `${baseUrl}/#organization`
    },
    inLanguage: 'en'
  };
}

/**
 * BreadcrumbList Schema.org for Inner Pages
 */
export function buildBreadcrumbSchema(items: Array<{ name: string; url: string }>, baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${baseUrl}${item.url.startsWith('/') ? '' : '/'}${item.url}`
    }))
  };
}

/**
 * Service Schema.org for /solutions pages
 */
export function buildServiceSchema(service: NonNullable<SEOPageConfig['service']>, baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.serviceType,
    description: service.description,
    provider: {
      '@id': `${baseUrl}/#organization`
    },
    areaServed: (service.areaServed || ['India', 'Nepal']).map(country => ({
      '@type': 'Country',
      name: country
    }))
  };
}

/**
 * SoftwareApplication Schema.org for Restaurant POS & Platforms
 */
export function buildSoftwareApplicationSchema(app: NonNullable<SEOPageConfig['softwareApplication']>, baseUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    operatingSystem: app.operatingSystem || 'Web, Android, iOS, Windows, Linux',
    applicationCategory: app.applicationCategory || 'BusinessApplication',
    description: app.description,
    offers: {
      '@type': 'Offer',
      price: app.price || '0',
      priceCurrency: app.priceCurrency || 'NPR',
      availability: 'https://schema.org/InStock'
    },
    publisher: {
      '@id': `${baseUrl}/#organization`
    }
  };
}

/**
 * FAQPage Schema.org
 */
export function buildFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}

/**
 * Article Schema.org for Insights/Blog
 */
export function buildArticleSchema(article: NonNullable<SEOPageConfig['article']>, baseUrl: string, url: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.headline,
    description: article.description,
    image: article.image || `${baseUrl}/og-default.jpg`,
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: {
      '@type': 'Organization',
      name: article.authorName || 'Infinotel Private Limited'
    },
    publisher: {
      '@id': `${baseUrl}/#organization`
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url
    }
  };
}

/**
 * Core metadata calculation function.
 * Ensures titles and descriptions follow recommended character constraints.
 */
export function generateMetadata(config: SEOPageConfig): GeneratedMetadata {
  const baseUrl = getBaseUrl();
  const path = config.path || (typeof window !== 'undefined' ? window.location.pathname : '/');
  const canonicalUrl = config.canonicalUrl || `${baseUrl}${path === '/' ? '' : path}`;
  
  // Format title: keep under 60 characters
  let title = config.title;
  if (!title.toLowerCase().includes('infinotel') && title.length + 12 <= 60) {
    title = `${title} | Infinotel`;
  }
  if (title.length > 60) {
    title = title.substring(0, 57) + '...';
  }

  // Format description: target 120-160 characters
  let description = config.description.trim();
  if (description.length > 160) {
    description = description.substring(0, 157) + '...';
  }

  const ogImage = config.ogImage || `${baseUrl}/og-image.jpg`;
  const ogType = config.ogType || 'website';

  // Standard Meta Tags
  const metaTags: Array<{ name?: string; property?: string; content: string }> = [
    { name: 'description', content: description },
    { name: 'robots', content: config.noindex ? 'noindex, nofollow' : 'index, follow' },
    { name: 'theme-color', content: '#0B1F5C' },
    // Open Graph
    { property: 'og:site_name', content: 'Infinotel Private Limited' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: ogType },
    { property: 'og:url', content: canonicalUrl },
    { property: 'og:image', content: ogImage },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:locale', content: 'en_US' },
    // Twitter
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@infinotel' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: ogImage }
  ];

  if (config.keywords && config.keywords.length > 0) {
    metaTags.push({ name: 'keywords', content: config.keywords.join(', ') });
  }

  // Build JSON-LD structured data payload
  const jsonLdList: Array<Record<string, unknown>> = [];

  // 1. Organization schema is present everywhere
  jsonLdList.push(buildOrganizationSchema(baseUrl));

  // 2. WebSite schema on home
  if (path === '/' || !config.path) {
    jsonLdList.push(buildWebSiteSchema(baseUrl));
  }

  // 3. Breadcrumbs
  if (config.breadcrumbs && config.breadcrumbs.length > 0) {
    jsonLdList.push(buildBreadcrumbSchema(config.breadcrumbs, baseUrl));
  }

  // 4. Service schema
  if (config.service) {
    jsonLdList.push(buildServiceSchema(config.service, baseUrl));
  }

  // 5. Software Application schema
  if (config.softwareApplication) {
    jsonLdList.push(buildSoftwareApplicationSchema(config.softwareApplication, baseUrl));
  }

  // 6. FAQ schema
  if (config.faq && config.faq.length > 0) {
    jsonLdList.push(buildFAQSchema(config.faq));
  }

  // 7. Article schema
  if (config.article) {
    jsonLdList.push(buildArticleSchema(config.article, baseUrl, canonicalUrl));
  }

  // 8. Custom JSON-LD
  if (config.customJsonLd) {
    if (Array.isArray(config.customJsonLd)) {
      jsonLdList.push(...config.customJsonLd);
    } else {
      jsonLdList.push(config.customJsonLd);
    }
  }

  return {
    title,
    description,
    canonicalUrl,
    metaTags,
    jsonLdList
  };
}

/**
 * Injects meta tags, canonical link, and JSON-LD scripts directly into document head
 */
export function injectDocumentMetadata(config: SEOPageConfig): void {
  if (typeof document === 'undefined') return;

  const metadata = generateMetadata(config);

  // Set Page Title
  document.title = metadata.title;

  // Set or update canonical link
  let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', metadata.canonicalUrl);

  // Set or update meta tags
  metadata.metaTags.forEach(({ name, property, content }) => {
    let selector = '';
    if (name) selector = `meta[name="${name}"]`;
    else if (property) selector = `meta[property="${property}"]`;

    if (!selector) return;

    let metaEl = document.querySelector<HTMLMetaElement>(selector);
    if (!metaEl) {
      metaEl = document.createElement('meta');
      if (name) metaEl.setAttribute('name', name);
      if (property) metaEl.setAttribute('property', property);
      document.head.appendChild(metaEl);
    }
    metaEl.setAttribute('content', content);
  });

  // Inject JSON-LD structured data
  const SCRIPT_ID = 'infinotel-structured-data';
  let scriptEl = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = SCRIPT_ID;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }

  // Combine into single JSON-LD array or graph
  const ldJsonData = {
    '@context': 'https://schema.org',
    '@graph': metadata.jsonLdList
  };
  scriptEl.textContent = JSON.stringify(ldJsonData, null, 2);
}

/**
 * React Hook for declarative SEO tag and JSON-LD injection on page mount/change
 */
export function useSEO(config: SEOPageConfig): void {
  useEffect(() => {
    injectDocumentMetadata(config);
  }, [
    config.title,
    config.description,
    config.canonicalUrl,
    config.path,
    config.ogImage,
    JSON.stringify(config.faq),
    JSON.stringify(config.breadcrumbs)
  ]);
}
