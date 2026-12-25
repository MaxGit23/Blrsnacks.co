'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/cart-context';
import { getImageUrl } from '@/lib/images';
import { DEMO_PRODUCTS } from '@/lib/mock-products';

const FREE_SHIPPING_THRESHOLD = 750;

export function CartDrawer() {
    const {
        cart,
        isCartOpen,
        closeCart,
        updateItemQty,
        removeItem,
        total,
        itemCount,
        addItem,
    } = useCart();

    const drawerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape' && isCartOpen) closeCart();
        }
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isCartOpen, closeCart]);

    useEffect(() => {
        document.body.style.overflow = isCartOpen ? 'hidden' : '';
        return () => {
            document.body.style.overflow = '';
        };
    }, [isCartOpen]);

    const progressRatio = Math.min(1, Math.max(0, total / FREE_SHIPPING_THRESHOLD));
    const progressPercent = Math.round(progressRatio * 100);
    const unlocked = progressRatio >= 1;

    const cartProductIds = new Set(cart?.items.map((i) => i.productId) || []);
    const upsellItems = DEMO_PRODUCTS.filter((p) => !cartProductIds.has(p.id)).slice(0, 2);

    return (
        <div
            className={`fixed inset-0 z-50 transition-opacity duration-200 ${
                isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
            aria-hidden={!isCartOpen}
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-stone-950/55 backdrop-blur-xs transition-opacity duration-200"
                onClick={closeCart}
            />

            {/* Sliding Panel */}
            <div
                ref={drawerRef}
                role="dialog"
                aria-modal="true"
                aria-label="Your Tasting Cart"
                className={`absolute top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl flex flex-col transition-transform duration-[280ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isCartOpen ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                {/* Header */}
                <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50/70">
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="text-base sm:text-lg font-bold text-stone-900 font-display">
                                Your Tasting Cart
                            </h2>
                            {itemCount > 0 && (
                                <span className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-semibold text-stone-700 bg-stone-200 rounded-full tabular-nums">
                                    {itemCount} {itemCount === 1 ? 'pack' : 'packs'}
                                </span>
                            )}
                        </div>
                        <p className="text-xs text-stone-500 mt-0.5 font-body">
                            Fresh batches dispatched direct from Bangalore
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={closeCart}
                        className="pressable w-8 h-8 rounded-full flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-200/80 transition-colors duration-150 cursor-pointer"
                        aria-label="Close cart drawer"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Free Shipping Progress Bar (GPU scaleX, clean copy) */}
                <div className="px-4 py-3 bg-stone-50 border-b border-stone-200/80">
                    <div className="flex items-center justify-between text-xs font-medium mb-1.5 font-body">
                        {unlocked ? (
                            <span className="text-emerald-700 font-semibold inline-flex items-center gap-1.5">
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                Free express shipping unlocked
                            </span>
                        ) : (
                            <span className="text-stone-700">
                                Free express shipping available on full boxes
                            </span>
                        )}
                        <span className="text-[11px] font-semibold text-stone-500 tabular-nums">{progressPercent}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-stone-200 overflow-hidden">
                        <div
                            className={`h-full w-full origin-left transition-transform duration-200 ease-out ${
                                unlocked ? 'bg-emerald-600' : 'bg-red-600'
                            }`}
                            style={{ transform: `scaleX(${progressRatio})` }}
                        />
                    </div>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
                    {!cart || cart.items.length === 0 ? (
                        <div className="text-center py-16 px-4">
                            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-stone-100 text-stone-500 flex items-center justify-center">
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z" />
                                </svg>
                            </div>
                            <h3 className="text-base font-bold text-stone-900 font-display">
                                Your cart is empty
                            </h3>
                            <p className="text-xs text-stone-600 mt-2 max-w-xs mx-auto leading-relaxed font-body">
                                Our morning batches are fresh off the kadai. Explore the collection to build your tasting box.
                            </p>
                            <Link
                                href="/products"
                                onClick={closeCart}
                                className="pressable mt-6 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors duration-150 cursor-pointer font-body"
                            >
                                Explore the Collection
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {cart.items.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex gap-3.5 p-3 rounded-xl border border-stone-200/80 bg-stone-50/40"
                                >
                                    <div className="w-16 h-16 rounded-lg bg-stone-200 overflow-hidden shrink-0 border border-stone-200">
                                        {item.product.images.length > 0 ? (
                                            <img
                                                src={getImageUrl(item.product.images[0])}
                                                alt={item.product.name}
                                                className="w-full h-full object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-stone-400 text-xs">
                                                BLR
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                                        <div>
                                            <div className="flex items-start justify-between gap-2">
                                                <h4 className="text-xs font-semibold text-stone-900 truncate font-display">
                                                    {item.product.name}
                                                </h4>
                                                <button
                                                    type="button"
                                                    onClick={() => removeItem(item.id)}
                                                    className="text-stone-400 hover:text-red-700 transition-colors duration-150 p-0.5 cursor-pointer"
                                                    aria-label={`Remove ${item.product.name}`}
                                                >
                                                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                                    </svg>
                                                </button>
                                            </div>

                                            {item.variantLabel && (
                                                <span className="inline-block mt-0.5 text-[11px] font-medium text-stone-500 font-body">
                                                    Pack: {item.variantLabel}
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-stone-200/60">
                                            <div className="inline-flex items-center border border-stone-200 rounded-lg bg-white overflow-hidden">
                                                <button
                                                    type="button"
                                                    onClick={() => updateItemQty(item.id, item.quantity - 1)}
                                                    className="pressable px-2.5 py-0.5 text-stone-700 hover:bg-stone-100 transition-colors duration-150 text-xs cursor-pointer"
                                                    aria-label="Decrease quantity"
                                                >
                                                    −
                                                </button>
                                                <span className="px-2 text-xs font-bold text-stone-900 min-w-5 text-center tabular-nums">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() => updateItemQty(item.id, item.quantity + 1)}
                                                    className="pressable px-2.5 py-0.5 text-stone-700 hover:bg-stone-100 transition-colors duration-150 text-xs cursor-pointer"
                                                    aria-label="Increase quantity"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Upsells */}
                    {cart && cart.items.length > 0 && upsellItems.length > 0 && (
                        <div className="mt-6 pt-5 border-t border-stone-200">
                            <span className="text-[11px] font-bold text-red-700 uppercase tracking-[0.16em] block mb-2.5 font-body">
                                Complete the Tasting
                            </span>
                            <div className="space-y-2">
                                {upsellItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-stone-200 bg-white"
                                    >
                                        <div className="flex items-center gap-2.5 min-w-0">
                                            <div className="w-10 h-10 rounded-lg bg-stone-100 overflow-hidden shrink-0">
                                                <img
                                                    src={getImageUrl(item.images[0])}
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <p className="text-xs font-semibold text-stone-900 truncate font-body">
                                                {item.name}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => addItem(item.id, 1, item.variants?.[0])}
                                            className="pressable px-3 py-1.5 text-xs font-semibold rounded-full border border-stone-300 text-stone-800 hover:bg-stone-900 hover:border-stone-900 hover:text-white transition-[background-color,border-color,color] duration-150 shrink-0 cursor-pointer font-body"
                                        >
                                            + Add
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cart && cart.items.length > 0 && (
                    <div className="p-4 sm:p-5 border-t border-stone-200 bg-stone-50/80 space-y-3">
                        <div className="flex items-center justify-between text-xs text-stone-600 font-body">
                            <span>Delivery</span>
                            <span className="font-semibold text-stone-900">
                                {unlocked ? 'FREE Express' : 'Same-Day BLR'}
                            </span>
                        </div>

                        <Link
                            href="/cart"
                            onClick={closeCart}
                            className="pressable w-full py-3 px-4 rounded-full bg-[#14110F] hover:bg-red-700 text-white font-semibold text-center text-sm transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer font-body"
                        >
                            <span>View Tasting Cart</span>
                            <span>→</span>
                        </Link>

                        <div className="flex items-center justify-center gap-3 pt-1 text-[10px] font-medium text-stone-500 uppercase tracking-[0.08em] font-body">
                            <span>30-Day Crisp</span>
                            <span>·</span>
                            <span>Cash on Delivery</span>
                            <span>·</span>
                            <span>Same-Day BLR</span>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
