// Centralized configuration — environment-aware

export const siteConfig = {
  name: 'DocConnect Pro',
  tagline: 'Where Healthcare Professionals Connect, Collaborate & Grow.',
  description:
    'Build meaningful professional connections, discover career opportunities, share medical knowledge, and become part of a growing healthcare professional community.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'https://docconnectpro.com',
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://3.111.58.158',
  apiVersion: process.env.NEXT_PUBLIC_API_VERSION || 'v1',
  loginUrl: process.env.NEXT_PUBLIC_LOGIN_URL || '#',
  registerUrl: process.env.NEXT_PUBLIC_REGISTER_URL || '#',
  platformUrl: process.env.NEXT_PUBLIC_APP_PLATFORM_URL || '#',
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@docconnectpro.com',
  social: {
    twitter: process.env.NEXT_PUBLIC_TWITTER_URL || '',
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || '',
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Features', href: '/features' },
    { label: 'For Doctors', href: '/for-doctors' },
    { label: 'For Hospitals', href: '/for-hospitals' },
    { label: 'Jobs', href: '/jobs' },
    { label: 'Contact', href: '/contact' },
  ],
  footerLinks: {
    platform: [
      { label: 'Features', href: '/features' },
      { label: 'For Doctors', href: '/for-doctors' },
      { label: 'For Hospitals', href: '/for-hospitals' },
      { label: 'Jobs', href: '/jobs' },
    ],
    company: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms-and-conditions' },
    ],
  },
};

export type SiteConfig = typeof siteConfig;
