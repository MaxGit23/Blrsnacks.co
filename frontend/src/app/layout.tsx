import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { Providers } from './providers';
import { Header, Footer } from '@/components/layout';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics';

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

export const metadata: Metadata = {
  title: {
    default: 'BLR Snacks — Small-Batch South Indian Craft Snacks',
    template: '%s | BLR Snacks',
  },
  description:
    'Cold-pressed, wood-fired, hand-shaped. Artisanal South Indian snacks crafted fresh daily in Bangalore. Zero preservatives, zero compromise.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://blrsnacks.co'),
  openGraph: {
    siteName: 'BLR Snacks',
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
      <body className="antialiased flex flex-col min-h-screen">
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
          <CartDrawer />
        </Providers>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
