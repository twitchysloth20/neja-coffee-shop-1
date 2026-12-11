import type { INJSiteConfig } from '@neja-digital/react-ui';

// Site-wide settings for this client. Page copy and images live in src/content/.
export const siteConfig = {
  brand: {
    name: 'Coffee Shop',
    tagline: 'Coffee made for slow moments in a fast world',
  },
  seo: {
    siteUrl: 'https://example.com',
    lang: 'en',
    defaultTitle: 'Coffee Shop | Small-batch coffee in a calm space',
    titleTemplate: '%s | Coffee Shop',
    description: 'A modern neighborhood coffee shop: small-batch roasted beans, thoughtfully sourced, '
      + 'and brewed for clarity, comfort and focus.',
  },
  contact: {
    address: 'Lorem ipsum something somewhere',
    email: 'contact@coffee.shop',
    phone: '+(01) 234 456 789',
  },
  openingHours: [
    { days: 'Mon - Fri', opens: '08:00', closes: '16:00' },
    { days: 'Sat', opens: '10:00', closes: '18:00' },
    { days: 'Sun' },
  ],
  map: {
    embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24388.003289740103!2d17.247569096470347!3d63.16716200224437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4664d685e720899d%3A0x9529f31de9c0e69b!2sSollefte%C3%A5%2C%20Sweden!5e1!3m2!1sen!2sro!4v1782726815041!5m2!1sen!2sro',
    title: 'Map showing the location of the coffee shop',
  },
} satisfies INJSiteConfig;
