import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* ─── Trace only frontend/ (silences multi-lockfile warning) ─────────────── */
  outputFileTracingRoot: path.join(__dirname),

  /* ─── Image Optimization ─────────────────────────────────────────────────── */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.blrsnacks.com',
      },
      {
        protocol: 'https',
        hostname: '**.blrsnacks.co',
      },
      {
        // Supabase Storage CDN
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3001',
      },
    ],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
  },

  /* ─── Security & Immutable Asset Cache Headers ──────────────────────────── */
  async headers() {
    return [
      {
        source: '/(fonts|hero)/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/blr-snacks-logo.webp',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)',
          },
        ],
      },
    ];
  },

  /* ─── Redirects (legacy deployment host + trailing slash normalization) ───── */
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'blrsnacks-co.vercel.app' }],
        destination: 'https://blrsnacks.com/:path*',
        permanent: true,
      },
    ];
  },
  trailingSlash: false,

  /* ─── Environment validation at build time ───────────────────────────────── */
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  },

  /* ─── Compiler optimizations ─────────────────────────────────────────────── */
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
