'use client';

import dynamic from 'next/dynamic';
import { AuthProvider } from '@/context/auth-context';
import { CartProvider } from '@/context/cart-context';
import { ToastProvider } from '@/components/ui/Toast';

// Lazy-load CartDrawer off the initial bundle (only renders on demand in client)
const CartDrawer = dynamic(
    () => import('@/components/layout/CartDrawer').then((m) => m.CartDrawer),
    { ssr: false }
);

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <AuthProvider>
            <CartProvider>
                <ToastProvider>
                    {children}
                    <CartDrawer />
                </ToastProvider>
            </CartProvider>
        </AuthProvider>
    );
}
