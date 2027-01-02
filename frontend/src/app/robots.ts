import type { MetadataRoute } from 'next';
import { CANONICAL_SITE_URL } from '@/lib/seo';

const DISALLOWED_PATHS = [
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
    '/login/',
    '/login',
    '/register/',
    '/register',
];

const ALLOWED_PATHS = ['/', '/products'];

const AI_SEARCH_CRAWLERS = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'PerplexityBot',
    'Google-Extended',
];

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: ALLOWED_PATHS,
                disallow: DISALLOWED_PATHS,
            },
            ...AI_SEARCH_CRAWLERS.map((userAgent) => ({
                userAgent,
                allow: ALLOWED_PATHS,
                disallow: DISALLOWED_PATHS,
            })),
        ],
        sitemap: `${CANONICAL_SITE_URL}/sitemap.xml`,
    };
}
