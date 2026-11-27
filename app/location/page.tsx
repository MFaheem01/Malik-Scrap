import type { Metadata } from 'next';
import LocationPageClient from './LocationPageClient';

export const metadata: Metadata = {
  title: 'Dubai Scrap Yard Location | Scrap Buyers in Dubai',
  description:
    'Visit Dubai Scrap for reliable scrap buying services in Dubai. Find our location, contact details and directions for easy scrap collection.',
  alternates: { canonical: 'https://dubaiscrap.store/location' },
  openGraph: {
    title: 'Dubai Scrap Yard Location | Scrap Buyers in Dubai',
    description:
      'Visit Dubai Scrap for reliable scrap buying services in Dubai. Find our location, contact details and directions for easy scrap collection.',
    url: 'https://dubaiscrap.store/location',
    type: 'website',
  },
};

export default function LocationPage() {
  return <LocationPageClient />;
}
