import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Providers } from './providers';
import { Header, Footer } from '@/components/layout';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_URL, buildLocalBusinessJsonLd } from '@/lib/seo';

const karla = localFont({
  src: '../../public/fonts/Karla-400-700.woff2',
  variable: '--font-karla',
  weight: '400 700',
  display: 'swap',
});

const playfairDisplaySC = localFont({
  src: [
    { path: '../../public/fonts/PlayfairDisplaySC-400.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/PlayfairDisplaySC-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-playfair',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#7F1D1D',
};

export const metadata: Metadata = {
  title: {
    default: 'BLR Snacks — Small-Batch South Indian Craft Snacks',
    template: '%s | BLR Snacks',
  },
  description:
    'Cold-pressed, wood-fired, hand-shaped. Artisanal South Indian snacks crafted fresh daily in Bangalore. Zero preservatives, zero compromise.',
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
    ],
    shortcut: [{ url: '/favicon.ico', type: 'image/x-icon' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    siteName: 'BLR Snacks',
    url: SITE_URL,
    locale: 'en_IN',
    type: 'website',
  },
  robots: { index: true, follow: true },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${karla.variable} ${playfairDisplaySC.variable}`}>
      <body suppressHydrationWarning className="antialiased flex flex-col min-h-screen">
        <JsonLd data={buildLocalBusinessJsonLd()} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-brand-primary focus:text-white focus:rounded-md"
        >
          Skip to main content
        </a>
        <Providers>
          <Header />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer />
        </Providers>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
