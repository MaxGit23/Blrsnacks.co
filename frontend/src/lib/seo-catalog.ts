import type { Product } from '@/lib/api';
import { DEMO_PRODUCTS, findDemoProductBySlug, type DemoProduct } from '@/lib/mock-products';

const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '');
const FETCH_TIMEOUT_MS = 2500;

function extractProducts(payload: unknown): Product[] {
    if (Array.isArray(payload)) return payload as Product[];
    if (payload && typeof payload === 'object' && Array.isArray((payload as { data?: unknown }).data)) {
        return (payload as { data: Product[] }).data;
    }
    return [];
}

/**
 * Safely fetches active published products for sitemap generation.
 * Never throws or blocks builds when the NestJS backend is offline or slow;
 * falls back to DEMO_PRODUCTS.
 */
export async function fetchActiveProductsForSeo(): Promise<Product[]> {
    if (!API_BASE) {
        return DEMO_PRODUCTS;
    }

    try {
        const res = await fetch(`${API_BASE}/products?limit=200`, {
            next: { revalidate: 3600 },
            signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        });
        if (!res.ok) return DEMO_PRODUCTS;

        const products = extractProducts(await res.json()).filter(
            (p) => Boolean(p?.slug) && p.isPublished !== false,
        );
        return products.length > 0 ? products : DEMO_PRODUCTS;
    } catch {
        return DEMO_PRODUCTS;
    }
}

/**
 * Safely fetches a single product for PDP SSR/ISR metadata and JSON-LD.
 * Falls back to DEMO_PRODUCTS when NestJS is unconfigured, slow, or unreachable.
 */
export async function fetchProductForSeo(slug: string): Promise<DemoProduct | Product | null> {
    if (API_BASE) {
        try {
            const res = await fetch(`${API_BASE}/products/${encodeURIComponent(slug)}`, {
                next: { revalidate: 3600 },
                signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
            });
            if (res.ok) {
                const data = (await res.json()) as Product;
                if (data?.slug && data.isPublished !== false) return data;
            }
        } catch {
            // Fall through to local catalogue
        }
    }

    return findDemoProductBySlug(slug) ?? null;
}
