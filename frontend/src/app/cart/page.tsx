'use client';

import { useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Button, Skeleton, Card, EmptyState } from '@/components/ui';
import { Container, PageHeader } from '@/components/layout';
import { useCart } from '@/context/cart-context';
import { useAuth } from '@/context/auth-context';
import { useToast } from '@/components/ui/Toast';
import { formatPrice } from '@/lib/format';
import { getImageUrl } from '@/lib/images';
import { trackCallToOrder } from '@/lib/analytics';
import {
    generateOrderId,
    saveOrderToSheet,
    validateOrderInput,
    type SaveOrderResult,
    type SheetOrderItem,
} from '@/lib/save-order-to-sheet';

export default function CartPage() {
    const { isAuthenticated } = useAuth();
    const { addToast } = useToast();
    const {
        cart,
        isLoading,
        itemCount,
        total,
        updateItemQty,
        removeItem,
        clearCart,
    } = useCart();

    const handleUpdate = async (itemId: string, qty: number) => {
        try {
            await updateItemQty(itemId, qty);
        } catch {
            addToast('Could not update quantity', 'error');
        }
    };

    const handleRemove = async (itemId: string) => {
        try {
            await removeItem(itemId);
            addToast('Item removed from cart', 'info');
        } catch {
            addToast('Could not remove item', 'error');
        }
    };

    const handleClear = async () => {
        try {
            await clearCart();
            addToast('Cart cleared', 'info');
        } catch {
            addToast('Could not clear cart', 'error');
        }
    };

    const deliveryFee = total >= 750 ? 0 : 50;
    const grandTotal = total + deliveryFee;

    const [customerName, setCustomerName] = useState('');
    const [phone, setPhone] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);
    const [savedOrder, setSavedOrder] = useState<(SaveOrderResult & { itemCount: number; customerName: string }) | null>(null);

    // Synchronous lock prevents rapid double-clicks within the same React tick.
    const submittingRef = useRef(false);
    // Keep the same idempotent orderId across retries for the same draft snapshot.
    const pendingAttemptRef = useRef<{ signature: string; orderId: string } | null>(null);

    const buildSheetItems = (): SheetOrderItem[] =>
        (cart?.items ?? []).map((item) => ({
            name: item.variantLabel ? `${item.product.name} (${item.variantLabel})` : item.product.name,
            qty: item.quantity,
            price: Number(item.priceAtAdd || item.product.price),
        }));

    const handleSaveOrder = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (submittingRef.current || isSaving) return;

        const items = buildSheetItems();
        const check = validateOrderInput({ customerName, phone, items });
        if (!check.valid) {
            setSaveError(check.error);
            return;
        }

        const signature = JSON.stringify({
            customerName: check.normalizedName,
            phone: check.normalizedPhone,
            items,
        });

        const orderId =
            pendingAttemptRef.current && pendingAttemptRef.current.signature === signature
                ? pendingAttemptRef.current.orderId
                : generateOrderId();
        pendingAttemptRef.current = { signature, orderId };

        submittingRef.current = true;
        setIsSaving(true);
        setSaveError(null);

        try {
            const result = await saveOrderToSheet({
                orderId,
                customerName: check.normalizedName,
                phone: check.normalizedPhone,
                items,
            });

            pendingAttemptRef.current = null;
            setSavedOrder({
                ...result,
                itemCount: items.reduce((sum, i) => sum + i.qty, 0),
                customerName: check.normalizedName,
            });
            setCustomerName('');
            setPhone('');
            // Clear cart on confirmed save; savedOrder banner stays visible above EmptyState.
            await clearCart();
            addToast(`Order ${result.orderId} saved`, 'success');
        } catch (err) {
            // Preserve cart and pendingAttemptRef.orderId so retries stay idempotent.
            const message = err instanceof Error ? err.message : 'Could not save order. Please try again.';
            setSaveError(message);
            addToast(message, 'error');
        } finally {
            submittingRef.current = false;
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <Container className="py-8 lg:py-12">
                <Skeleton className="h-8 w-32 mb-8" />
                <div className="space-y-4">
                    {[1, 2, 3].map((i) => (
                        <Skeleton key={i} className="h-28 w-full rounded-2xl" />
                    ))}
                </div>
            </Container>
        );
    }

    const isEmpty = !cart || cart.items.length === 0;

    return (
        <Container className="py-8 lg:py-12 animate-fade-in">
            <PageHeader 
                title="Your Cart" 
                description={isEmpty ? undefined : `${itemCount} item${itemCount !== 1 ? 's' : ''} in your cart`}
            />

            {isEmpty ? (
                <div className="space-y-6">
                    {savedOrder && (
                        <Card className="border-emerald-200 bg-emerald-50/70" padding="lg">
                            <div className="flex items-start gap-3" role="status" aria-live="polite">
                                <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div className="space-y-1">
                                    <h2 className="text-lg font-bold text-emerald-950 font-display">
                                        Order Saved — {savedOrder.orderId}
                                    </h2>
                                    <p className="text-sm text-emerald-900 font-body">
                                        Thank you, {savedOrder.customerName}. We recorded {savedOrder.itemCount} item{savedOrder.itemCount !== 1 ? 's' : ''} for Cash on Delivery.
                                    </p>
                                    {savedOrder.serverOrderId && (
                                        <p className="text-xs text-emerald-800 font-body">
                                            Sheet Reference ID: <span className="font-semibold">{savedOrder.serverOrderId}</span>
                                        </p>
                                    )}
                                    {(savedOrder.opaque || savedOrder.nonJsonResponse) && (
                                        <p className="text-xs text-emerald-800 font-body">
                                            Please share order ID <span className="font-semibold">{savedOrder.orderId}</span> if you call <a href="tel:8892981500" className="underline font-semibold">8892981500</a> to confirm your delivery slot.
                                        </p>
                                    )}
                                </div>
                            </div>
                        </Card>
                    )}

                    <EmptyState
                        icon="🛒"
                        title={savedOrder ? 'Ready for another order?' : 'Your cart is empty'}
                        description={
                            savedOrder
                                ? 'Your previous order details are saved above. Browse our snacks anytime to add more.'
                                : "Looks like you haven't added any snacks yet. Browse our collection and add your favourites!"
                        }
                        actionLabel="Browse Snacks"
                        actionHref="/products"
                    />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cart!.items.map((item) => (
                            <Card key={item.id} padding="none" className="overflow-hidden hover:shadow-xl transition-shadow">
                                <div className="flex gap-4 p-4">
                                    {/* Thumbnail */}
                                    <Link href={`/products/${item.product.slug}`} className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-slate-100">
                                        {item.product.images.length > 0 ? (
                                            <img
                                                src={getImageUrl(item.product.images[0])}
                                                alt={item.product.name}
                                                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                                                loading="lazy"
                                            />
                                        ) : (
                                            <img
                                                src="/placeholder-product.svg"
                                                alt={item.product.name}
                                                className="w-full h-full object-contain p-4 opacity-50"
                                            />
                                        )}
                                    </Link>

                                    {/* Details */}
                                    <div className="flex-1 min-w-0">
                                        <Link
                                            href={`/products/${item.product.slug}`}
                                            className="text-base font-semibold text-stone-900 hover:text-red-600 transition-colors line-clamp-1"
                                        >
                                            {item.product.name}
                                        </Link>
                                        {/* PRICE HIDDEN
                                        <div className="text-lg font-bold text-red-600 mt-1">
                                            {formatPrice(Number(item.product.price))}
                                        </div>
                                        */}

                                        {/* Quantity controls */}
                                        <div className="flex items-center gap-4 mt-3">
                                            <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                                                <button
                                                    onClick={() => handleUpdate(item.id, item.quantity - 1)}
                                                    disabled={item.quantity <= 1}
                                                    className="px-4 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                                                    aria-label="Decrease quantity"
                                                >
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                                                    </svg>
                                                </button>
                                                <span className="w-12 py-2 text-sm font-semibold text-center border-x border-slate-200">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => handleUpdate(item.id, item.quantity + 1)}
                                                    className="px-4 py-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                                                    aria-label="Increase quantity"
                                                >
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                                    </svg>
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => handleRemove(item.id)}
                                                className="text-sm text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>

                                    {/* Line total */}
                                    <div className="text-right shrink-0">
                                        {/* PRICE HIDDEN
                                        <span className="text-base font-bold text-slate-900">
                                            {formatPrice(Number(item.product.price) * item.quantity)}
                                        </span>
                                        */}
                                    </div>
                                </div>
                            </Card>
                        ))}

                        <button
                            onClick={handleClear}
                            className="text-sm text-slate-500 hover:text-red-600 transition-colors"
                        >
                            Remove all items
                        </button>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-36" padding="lg">
                            <h3 className="text-lg font-bold text-stone-900 mb-6 font-display">Order Summary</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between text-stone-600 text-sm">
                                    <span>Items in cart</span>
                                    <span className="font-semibold text-stone-900 tabular-nums">{itemCount}</span>
                                </div>
                                <div className="flex justify-between text-stone-600 text-sm">
                                    <span>Delivery</span>
                                    <span className={`font-medium ${deliveryFee === 0 ? 'text-emerald-700' : 'text-stone-900'}`}>
                                        {deliveryFee === 0 ? 'FREE' : 'Same-Day BLR' /* PRICE HIDDEN: formatPrice(deliveryFee) */}
                                    </span>
                                </div>
                                {deliveryFee === 0 && (
                                    <div className="flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 px-3 py-2 rounded-lg">
                                        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                        Free express delivery applied
                                    </div>
                                )}
                                {/* PRICE HIDDEN
                                <div className="border-t border-stone-200 pt-4 flex justify-between items-center">
                                    <span className="font-semibold text-stone-900">Total</span>
                                    <span className="text-2xl font-bold text-red-600" id="cart-total">
                                        {formatPrice(grandTotal)}
                                    </span>
                                </div>
                                */}
                            </div>

                            {total < 750 && (
                                <div className="mt-4 px-4 py-3 bg-amber-50 border border-amber-200/80 text-amber-900 text-xs rounded-xl flex items-center gap-2">
                                    <svg className="w-4 h-4 text-amber-700 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25" />
                                    </svg>
                                    <span>Free express delivery available on orders over ₹750.</span>
                                </div>
                            )}

                            {/* Save Order to Google Sheets (idempotent, CORS preflight-free) */}
                            <form onSubmit={handleSaveOrder} noValidate className="mt-6 pt-5 border-t border-stone-200 space-y-3">
                                <h4 className="text-sm font-bold text-stone-900 font-display">
                                    Save Order Details
                                </h4>
                                <div>
                                    <label htmlFor="order-customer-name" className="block text-xs font-semibold text-stone-700 mb-1">
                                        Your Name
                                    </label>
                                    <input
                                        id="order-customer-name"
                                        type="text"
                                        value={customerName}
                                        onChange={(e) => {
                                            setCustomerName(e.target.value);
                                            if (saveError) setSaveError(null);
                                        }}
                                        placeholder="e.g., Arjun Rao"
                                        autoComplete="name"
                                        disabled={isSaving}
                                        required
                                        className="w-full px-3.5 py-2.5 text-sm text-stone-900 bg-white border border-stone-300 rounded-xl focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/15 disabled:opacity-60 transition-[border-color,box-shadow] duration-150"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="order-customer-phone" className="block text-xs font-semibold text-stone-700 mb-1">
                                        Phone Number
                                    </label>
                                    <input
                                        id="order-customer-phone"
                                        type="tel"
                                        inputMode="tel"
                                        value={phone}
                                        onChange={(e) => {
                                            setPhone(e.target.value);
                                            if (saveError) setSaveError(null);
                                        }}
                                        placeholder="e.g., 9876543210"
                                        autoComplete="tel"
                                        disabled={isSaving}
                                        required
                                        className="w-full px-3.5 py-2.5 text-sm text-stone-900 bg-white border border-stone-300 rounded-xl focus:outline-none focus:border-red-600 focus:ring-2 focus:ring-red-600/15 disabled:opacity-60 transition-[border-color,box-shadow] duration-150"
                                    />
                                </div>

                                {saveError && (
                                    <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                                        {saveError}
                                    </p>
                                )}

                                <Button
                                    id="save-order-sheet-btn"
                                    type="submit"
                                    variant="primary"
                                    fullWidth
                                    size="lg"
                                    disabled={isSaving || isEmpty}
                                    isLoading={isSaving}
                                >
                                    {isSaving ? 'Saving Order…' : 'Save Order (Cash on Delivery)'}
                                </Button>
                            </form>

                            <div className="mt-3">
                                <a
                                    href="tel:8892981500"
                                    onClick={() => trackCallToOrder(itemCount, grandTotal, 'cart_page')}
                                >
                                    <Button id="checkout-btn" variant="outline" fullWidth size="md">
                                        Or Call to Order: 8892981500
                                    </Button>
                                </a>
                            </div>

                            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-slate-500">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00.75.75v.75m0 0H3.75m0 0h-.375c-.621 0-1.125.504-1.125 1.125v5.25c0 .621.504 1.125 1.125 1.125h.375m-1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0v-.375c0-.414.336-.75.75-.75h.75" />
                                </svg>
                                Cash on Delivery available
                            </div>
                        </Card>
                    </div>
                </div>
            )}
        </Container>
    );
}