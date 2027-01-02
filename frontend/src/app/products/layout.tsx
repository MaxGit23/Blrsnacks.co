import type { ReactNode } from 'react';
import { generateSeoMetadata } from '@/lib/seo';

export const metadata = generateSeoMetadata({
    title: 'All Snacks — Chips, Mixtures, Murukku & Sweets',
    description:
        'Browse 44+ handcrafted South Indian snacks from Bangalore — banana chips, spicy mixtures, butter murukku, kodubale, rose cookies, and jaggery sweets with Cash on Delivery.',
    path: '/products',
});

export default function ProductsLayout({ children }: { children: ReactNode }) {
    return children;
}
