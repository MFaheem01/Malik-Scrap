import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Malik Scrap Metal Buyers',
  description: 'Sell scrap metal in Dubai for top cash prices. We buy copper, brass, aluminum, steel and industrial scrap with free pickup and fast payment.',
  keywords: 'scrap metal buyers, buy scrap copper, sell scrap metal Dubai, industrial scrap buyers UAE, cash for scrap metal, scrap battery buyers, stainless steel scrap purchase, commercial roll off scrap container, Dubai scrap yard',
  metadataBase: new URL('https://dubaiscrap.store'),
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/assets/favicon.ico' },
      { url: '/assets/favicon.png' },
      { url: '/web-app-manifest-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/web-app-manifest-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [
      { url: '/web-app-manifest-192x192.png' },
    ],
  },
  openGraph: {
    title: 'Malik Scrap Metal Buyers',
    description: 'Sell scrap metal in Dubai for top cash prices. We buy copper, brass, aluminum, steel and industrial scrap with free pickup and fast payment.',
    url: 'https://dubaiscrap.store',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="192x192" href="/web-app-manifest-192x192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/web-app-manifest-512x512.png" />
        <link rel="apple-touch-icon" href="/web-app-manifest-192x192.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
