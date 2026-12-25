'use client';

import { useEffect, useState } from 'react';
import { DEMO_PRODUCTS } from '@/lib/mock-products';
import type { Product } from '@/lib/api';
import { ProductCarousel } from '@/components/products/ProductCarousel';

const STORAGE_KEY = 'blrsnacks.recently-viewed.v1';
const MAX_RECENT = 6;

/** Records a viewed product slug locally (zero PII, zero backend calls). */
export function recordRecentlyViewed(slug: string): void {
    if (typeof window === 'undefined' || !slug) return;
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const existing: string[] = raw ? JSON.parse(raw) : [];
        const next = [slug, ...(Array.isArray(existing) ? existing.filter((s) => s !== slug) : [])].slice(
            0,
            MAX_RECENT
        );
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
        // Ignore storage errors (private browsing, quota)
    }
}

interface RecentlyViewedProps {
    excludeSlug?: string;
}

/**
 * Displays a compact horizontal shelf of recently viewed snacks.
 * Renders nothing when the visitor has no prior views to keep layouts uncluttered.
 */
export function RecentlyViewed({ excludeSlug }: RecentlyViewedProps) {
    const [items, setItems] = useState<Product[]>([]);

    useEffect(() => {
        try {
            const raw = window.localStorage.getItem(STORAGE_KEY);
            if (!raw) return;
            const slugs: string[] = JSON.parse(raw);
            if (!Array.isArray(slugs)) return;
            const resolved = slugs
                .filter((s) => s !== excludeSlug)
                .map((s) => DEMO_PRODUCTS.find((p) => p.slug === s))
                .filter((p): p is (typeof DEMO_PRODUCTS)[number] => Boolean(p))
                .slice(0, 4);
            setItems(resolved);
        } catch {
            // Silently skip if localStorage is unavailable
        }
    }, [excludeSlug]);

    if (items.length === 0) return null;

    return (
        <section className="mt-16 pt-12 border-t border-stone-200" aria-label="Recently viewed snacks">
            <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-amber-700 mb-1 font-body">
                    Pick Up Where You Left Off
                </p>
                <h2 className="text-2xl font-bold text-stone-900 font-display">
                    Recently Viewed
                </h2>
            </div>
            <ProductCarousel products={items} label="Recently viewed snacks" />
        </section>
    );
}
