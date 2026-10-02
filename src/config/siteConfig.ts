export const SITE_CONFIG = {
  companyName: 'INFINOTEL PRIVATE LIMITED',
  shortName: 'INFINOTEL',
  tagline: 'Technology that runs your business — connected.',
  subTagline: 'Most businesses run on disconnected software — billing in one place, stock in another, calls somewhere else, and nothing talks to each other. Infinotel builds technology that works together.',
  contactEmail: 'saurav12@gmail.com',
  // Change this number to client's verified phone number
  whatsappNumber: '919876543210', 
  whatsappDisplay: '+91 98765 43210 [CONFIRM NUMBER]',
  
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
    { label: 'Services', href: '#services', description: 'What we build' },
    { label: 'Demos', href: '#demos', description: 'Live & interactive prototypes' },
    { label: 'How We Work', href: '#how-we-work', description: '5-step delivery process' },
    { label: 'About', href: '#about', description: 'Founder story & principles' },
  ],

  getWhatsAppUrl: (pageOrContext = 'website') => {
    const text = encodeURIComponent(`Hi Infinotel, I saw your website (${pageOrContext}) and want to know more.`);
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
  },

  getDemoRequestWhatsAppUrl: (demoTitle: string) => {
    const text = encodeURIComponent(`Hi Infinotel, I would like to request a live demo for "${demoTitle}".`);
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
  }
};
