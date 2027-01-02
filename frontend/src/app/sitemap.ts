import type { MetadataRoute } from 'next';
import { FALLBACK_CATEGORIES } from '@/lib/mock-products';
import { CANONICAL_SITE_URL, stripTrackingAndQueryParams } from '@/lib/seo';
import { fetchActiveProductsForSeo } from '@/lib/seo-catalog';

export const revalidate = 3600;

function canonicalUrl(path: string): string {
    return `${CANONICAL_SITE_URL}${stripTrackingAndQueryParams(path)}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const products = await fetchActiveProductsForSeo();

    const staticRoutes: MetadataRoute.Sitemap = [
        { url: canonicalUrl('/'), changeFrequency: 'weekly', priority: 1 },
        { url: canonicalUrl('/products'), changeFrequency: 'weekly', priority: 0.9 },
        { url: canonicalUrl('/categories'), changeFrequency: 'weekly', priority: 0.8 },
        { url: canonicalUrl('/same-day-delivery-bangalore'), changeFrequency: 'monthly', priority: 0.9 },
        { url: canonicalUrl('/gift-boxes'), changeFrequency: 'monthly', priority: 0.9 },
        { url: canonicalUrl('/guides/palm-oil-free-south-indian-snacks'), changeFrequency: 'monthly', priority: 0.8 },
        { url: canonicalUrl('/guides/monsoon-storage-and-crispness'), changeFrequency: 'monthly', priority: 0.75 },
        { url: canonicalUrl('/faq'), changeFrequency: 'monthly', priority: 0.8 },
        { url: canonicalUrl('/batch-specials'), changeFrequency: 'weekly', priority: 0.7 },
        { url: canonicalUrl('/about'), changeFrequency: 'monthly', priority: 0.7 },
        { url: canonicalUrl('/privacy'), changeFrequency: 'yearly', priority: 0.3 },
    ];

    const categoryRoutes: MetadataRoute.Sitemap = FALLBACK_CATEGORIES.map((category) => ({
        url: canonicalUrl(`/categories/${category.slug}`),
        changeFrequency: 'weekly',
        priority: 0.85,
    }));

    const seen = new Set<string>();
    const productRoutes: MetadataRoute.Sitemap = [];
    for (const product of products) {
        const cleanSlug = stripTrackingAndQueryParams(`/products/${product.slug}`);
        if (!product.slug || seen.has(cleanSlug)) continue;
        seen.add(cleanSlug);
        productRoutes.push({
            url: `${CANONICAL_SITE_URL}${cleanSlug}`,
            lastModified: product.createdAt ? new Date(product.createdAt) : undefined,
            changeFrequency: 'monthly',
            priority: 0.7,
        });
    }

    return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
