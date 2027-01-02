import type { MetadataRoute } from 'next';
import { FALLBACK_CATEGORIES } from '@/lib/mock-products';
import { CANONICAL_SITE_URL } from '@/lib/seo';
import { fetchActiveProductsForSeo } from '@/lib/seo-catalog';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = CANONICAL_SITE_URL;
    const products = await fetchActiveProductsForSeo();

    const staticRoutes: MetadataRoute.Sitemap = [
        { url: `${baseUrl}/`, changeFrequency: 'weekly', priority: 1 },
        { url: `${baseUrl}/products`, changeFrequency: 'weekly', priority: 0.9 },
        { url: `${baseUrl}/categories`, changeFrequency: 'weekly', priority: 0.8 },
        { url: `${baseUrl}/same-day-delivery-bangalore`, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${baseUrl}/gift-boxes`, changeFrequency: 'monthly', priority: 0.9 },
        { url: `${baseUrl}/guides/palm-oil-free-south-indian-snacks`, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${baseUrl}/batch-specials`, changeFrequency: 'weekly', priority: 0.7 },
        { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.7 },
        { url: `${baseUrl}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    ];

    const categoryRoutes: MetadataRoute.Sitemap = FALLBACK_CATEGORIES.map((category) => ({
        url: `${baseUrl}/categories/${category.slug}`,
        changeFrequency: 'weekly',
        priority: 0.85,
    }));

    const seen = new Set<string>();
    const productRoutes: MetadataRoute.Sitemap = [];
    for (const product of products) {
        if (!product.slug || seen.has(product.slug)) continue;
        seen.add(product.slug);
        productRoutes.push({
            url: `${baseUrl}/products/${product.slug}`,
            lastModified: product.createdAt ? new Date(product.createdAt) : undefined,
            changeFrequency: 'monthly',
            priority: 0.7,
        });
    }

    return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
