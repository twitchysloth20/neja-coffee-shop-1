// Page copy and images of the home page. Site-wide settings (brand, contact, hours, map) are in config/site.config.ts.
import heroMobileUrl from '/src/assets/static/images/hero-image-2-mobile.webp';
import heroTabletUrl from '/src/assets/static/images/hero-image-2-tablet.webp';
import heroTabletLandscapeUrl from '/src/assets/static/images/hero-image-2-tablet-2.webp';
import heroDesktopUrl from '/src/assets/static/images/hero-image-2-desktop.webp';
import espressoImgUrl from '/src/assets/static/images/featured-espresso-43.webp';
import flatWhiteImgUrl from '/src/assets/static/images/featured-flatwhite-43.webp';
import coldBrewImgUrl from '/src/assets/static/images/featured-coldbrew-43.webp';
import aboutMobileUrl from '/src/assets/static/images/about-image-34-mobile.webp';
import aboutTabletUrl from '/src/assets/static/images/about-image-34-tablet.webp';
import highlightsImgUrl from '/src/assets/static/images/highlights.webp';

const loremShort = 'Lorem ipsum dolor sit amet consectetur adipiscing elit. '
  + 'Sit amet consectetur adipiscing elit quisque faucibus ex.';

export const hero = {
  headline: 'Coffee made for slow moments in a fast world',
  subheadline: 'Small-batch roasted beans, thoughtfully sourced, and brewed for clarity, comfort and focus',
  supporting: 'A modern neighborhood coffee shop focused on quality, consistency, and calm space',
  backgroundImages: {
    mobile: heroMobileUrl,
    tablet: heroTabletUrl,
    tabletLandscape: heroTabletLandscapeUrl,
    desktop: heroDesktopUrl,
  },
  ctas: [
    { label: 'Explore menu' },
    { label: 'Book a table' },
  ],
};

export const featured = {
  title: 'Check some of our finest drinks',
  items: [
    { title: 'Espresso', text: loremShort, image: { src: espressoImgUrl, alt: 'coffee shop signature espresso' } },
    { title: 'Flat White', text: loremShort, image: { src: flatWhiteImgUrl, alt: 'coffee shop flat white' } },
    { title: 'Cold brew', text: loremShort, image: { src: coldBrewImgUrl, alt: 'coffee shop cold brew' } },
  ],
  cta: { label: 'See our full menu' },
};

export const about = {
  title: 'More than just coffee',
  paragraphs: [
    'We believe great coffee starts long before it reaches your cup. From carefully selected beans and responsible '
      + 'sourcing to precise roasting and brewing, every step matters. Our goal is not only to serve exceptional '
      + 'coffee, but to create an experience people look forward to returning to.',
    'We work with trusted producers and small farms that share our commitment to quality and sustainability. Each '
      + 'coffee is chosen for its unique character, allowing us to offer flavors that are approachable, balanced and '
      + 'memorable. By roasting in small batches, we maintain consistency while preserving the qualities that make '
      + 'each origin special.',
    'Everything we do is guided by a straightforward philosophy: use quality ingredients, pay attention to the '
      + 'details and create a space where people feel at home.',
  ],
  image: {
    src: aboutMobileUrl,
    srcSet: `${aboutMobileUrl} 460w, ${aboutTabletUrl} 600w`,
    sizes: '(width >= 600px) 600px, 460px',
    alt: 'Barista pouring fresh coffee at the counter of our coffee shop',
  },
};

export const experience = {
  title: 'The Experience',
  paragraphs: [
    'Designed for focus and comfort. Natural light and minimal design create an environment where you can work, '
      + 'meet, or simply take a break without rush. But you don\'t have to take our word for it. Just come and visit '
      + 'us when you are around. We are daring to bet that your first coffee at our place won\'t also be the last.',
    'Lorem ipsum dolor sit amet consectetur adipiscing elit. Consectetur adipiscing elit quisque faucibus ex sapien '
      + 'vitae. Ex sapien vitae pellentesque sem placerat in id. Placerat in id cursus mi pretium tellus duis. Pretium '
      + 'tellus duis convallis tempus leo eu aenean.',
    'Lorem ipsum dolor sit amet consectetur adipiscing elit. Consectetur adipiscing elit quisque faucibus ex sapien '
      + 'vitae. Ex sapien vitae pellentesque sem placerat in id.',
  ],
  highlights: {
    title: 'Highlights',
    items: [
      'High-speed Wi-Fi',
      'Power outlets at most seats',
      'Low-volume ambient music',
      'Some of the best coffee in town',
    ],
    image: { src: highlightsImgUrl, alt: 'coffee shop best features' },
  },
  cta: { label: 'Check what others have said', href: '#testimonials' },
};

export const testimonials = {
  title: 'Our customers\' thoughts',
  items: [
    { author: 'Johan', text: loremShort, rating: 5 },
    { author: 'Mark D', text: loremShort, rating: 5 },
    { author: 'Emma', text: loremShort, rating: 5 },
  ],
};

export const contact = {
  title: 'Come visit us',
  detailsTitle: 'Our address',
  hoursTitle: 'Opening hours',
  labels: {
    address: 'Address',
    email: 'Email',
    phone: 'Phone',
    closed: 'Closed',
  },
  form: {
    title: 'Shoot us a message',
    nameLabel: 'First Name',
    emailLabel: 'Your Email',
    messageLabel: 'Your message',
    submitLabel: 'Submit',
  },
};
