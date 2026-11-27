import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Scrap Metal Recycling Services in Dubai | Dubai Scrap',
  description:
    'Explore scrap metal recycling services in Dubai. We buy copper, aluminum, brass and steel at competitive prices with reliable scrap collection.',
  alternates: { canonical: 'https://dubaiscrap.store/services' },
  openGraph: {
    title: 'Scrap Metal Recycling Services in Dubai | Dubai Scrap',
    description:
      'Explore scrap metal recycling services in Dubai. We buy copper, aluminum, brass and steel at competitive prices with reliable scrap collection.',
    url: 'https://dubaiscrap.store/services',
    type: 'website',
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
