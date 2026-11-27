import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Scrap Metal Selling Guides & Industry Insights | Dubai Scrap',
  description:
    'Read expert scrap metal guides, recycling tips and market insights to understand metal values, improve scrap selling and stay informed in Dubai',
  alternates: { canonical: 'https://dubaiscrap.store/blog' },
  openGraph: {
    title: 'Scrap Metal Selling Guides & Industry Insights | Dubai Scrap',
    description:
      'Read expert scrap metal guides, recycling tips and market insights to understand metal values, improve scrap selling and stay informed in Dubai',
    url: 'https://dubaiscrap.store/blog',
    type: 'website',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
