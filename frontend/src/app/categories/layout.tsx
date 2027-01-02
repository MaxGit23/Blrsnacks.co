import type { ReactNode } from 'react';
import { generateSeoMetadata } from '@/lib/seo';

export const metadata = generateSeoMetadata({
    title: 'Snack Categories — Chips, Mixtures, Murukku & Sweets',
    description:
        'Explore traditional Bangalore snack categories — cold-pressed chips, savoury mixtures, hand-pressed murukku, sweets, and bakery classics made fresh daily.',
    path: '/categories',
});

export default function CategoriesLayout({ children }: { children: ReactNode }) {
    return children;
}
