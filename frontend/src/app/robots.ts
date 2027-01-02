import type { MetadataRoute } from 'next';
import { CANONICAL_SITE_URL } from '@/lib/seo';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: ['/', '/products'],
                disallow: [
                    '/api/',
                    '/checkout/',
                    '/checkout',
                    '/cart/',
                    '/cart',
                    '/account/',
                    '/account',
                    '/admin/',
                    '/admin',
                    '/orders/',
                    '/orders',
                    '/login',
                    '/register',
                ],
            },
        ],
        sitemap: `${CANONICAL_SITE_URL}/sitemap.xml`,
    };
}
