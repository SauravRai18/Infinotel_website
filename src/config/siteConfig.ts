// Verified WhatsApp phone number for direct contact (India +91)
export const whatsappNumber = '917209216246';
export const WHATSAPP_NUMBER = '917209216246';

export const SITE_CONFIG = {
  companyName: 'INFINOTEL PRIVATE LIMITED',
  shortName: 'INFINOTEL',
  tagline: 'Technology that runs your business — connected.',
  subTagline: 'Most businesses run on disconnected software — billing in one place, stock in another, calls somewhere else, and nothing talks to each other. Infinotel builds technology that works together.',
  contactEmail: 'saurav12@gmail.com',
  // Client's verified phone number
  whatsappNumber, 
  whatsappDisplay: '+91 72092 16246',
  
  // Color tokens matching the prompt specification
  colors: {
    deepNavy: '#0B1F5C',
    brightBlue: '#1A73F5',
    cyan: '#0AA8F0',
    coolGrey: '#F5F8FC',
    darkBg: '#070C1E',
    darkSurface: '#0D1533'
  },

  socialLinks: {
    linkedin: 'https://linkedin.com/company/infinotel', // [CONFIRM]
    twitter: 'https://twitter.com/infinotel', // [CONFIRM]
    github: 'https://github.com/infinotel' // [CONFIRM]
  },

  navItems: [
    { label: 'Products & Solutions', href: '#services', description: 'Core architectures & production suites' },
    { label: 'Resources', href: '#insights', description: 'Blog, webinars, case studies & guides' },
    { label: 'Demos', href: '#demos', description: 'Live & interactive prototypes' },
    { label: 'How We Work', href: '#how-we-work', description: '5-step delivery process' },
    { label: 'About', href: '#about', description: 'Founder story & principles' },
  ],

  getWhatsAppUrl: (pageOrContext = 'website') => {
    const text = encodeURIComponent(`Hi Infinotel, I saw your website (${pageOrContext}) and want to know more.`);
    return `https://wa.me/${whatsappNumber}?text=${text}`;
  },

  getDemoRequestWhatsAppUrl: (demoTitle: string) => {
    const text = encodeURIComponent(`Hi Infinotel, I would like to request a live demo for "${demoTitle}".`);
    return `https://wa.me/${whatsappNumber}?text=${text}`;
  }
};
