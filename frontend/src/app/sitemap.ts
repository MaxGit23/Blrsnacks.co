import type { MetadataRoute } from 'next';
import { DEMO_PRODUCTS, FALLBACK_CATEGORIES } from '@/lib/mock-products';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
    const staticRoutes: MetadataRoute.Sitemap = [
        { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
        { url: `${SITE_URL}/products`, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${SITE_URL}/categories`, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${SITE_URL}/same-day-delivery-bangalore`, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${SITE_URL}/gift-boxes`, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${SITE_URL}/guides/palm-oil-free-south-indian-snacks`, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${SITE_URL}/batch-specials`, changeFrequency: 'weekly', priority: 0.7 },
        { url: `${SITE_URL}/about`, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${SITE_URL}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    ];

    const categoryRoutes: MetadataRoute.Sitemap = FALLBACK_CATEGORIES.map((category) => ({
        url: `${SITE_URL}/categories/${category.slug}`,
        changeFrequency: 'weekly',
        priority: 0.85,
    }));

    const productRoutes: MetadataRoute.Sitemap = DEMO_PRODUCTS.map((product) => ({
        url: `${SITE_URL}/products/${product.slug}`,
        changeFrequency: 'monthly',
        priority: 0.7,
    }));

    return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
