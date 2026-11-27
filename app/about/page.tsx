import type { Metadata } from 'next';
import AboutPageClient from './AboutPageClient';

export const metadata: Metadata = {
  title: 'Dubai Scrap | About Us | Trusted Scrap Buyers in Dubai',
  description:
    'Learn about Dubai Scrap, your trusted partner for scrap metal recycling in Dubai. We offer reliable scrap collection, competitive prices, and professional service.',
  alternates: { canonical: 'https://dubaiscrap.store/#about' },
  openGraph: {
    title: 'Dubai Scrap | About Us | Trusted Scrap Buyers in Dubai',
    description:
      'Learn about Dubai Scrap, your trusted partner for scrap metal recycling in Dubai. We offer reliable scrap collection, competitive prices, and professional service.',
    url: 'https://dubaiscrap.store/about',
    type: 'website',
  },
};

export default function AboutPage() {
  return <AboutPageClient />;
}
