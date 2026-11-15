
import type { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'MARKO SIMONOVSKI',
  tagline: 'Interior & Exterior Design',
  description:
    'Interior architecture and design portfolio showcasing thoughtfully designed residential, commercial, and hospitality spaces, from interior concepts to exterior design.',

  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, ''),

  // Contact details
  email: 'msimonovski.contact@gmail.com',
  phone: '+389 XX XXX XXX',
  location: 'Skopje, North Macedonia',
  address: undefined,

  socials: {
    instagram: undefined,
    linkedin: undefined,
  },
};
