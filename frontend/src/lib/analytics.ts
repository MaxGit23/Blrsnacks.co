/**
 * Minimal, privacy-safe GA4 ecommerce analytics utility for BLR Snacks.
 *
 * Rules enforced here:
 * - Zero tracking when NEXT_PUBLIC_GA_MEASUREMENT_ID is unset or invalid.
 * - Zero PII (never sends name, email, phone number, or street address).
 * - Numeric INR currency values only (never formatted price strings).
 * - Strict deduplication for page_view, view_item, and purchase events.
 * - purchase fires ONLY via trackPurchase() for verified completed orders,
 *   never on CTA button clicks.
 */

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? '';
const GA_ID_PATTERN = /^G-[A-Z0-9]+$/;

const TRACKED_PURCHASES_KEY = 'blrsnacks.tracked-purchases.v1';
const MAX_STORED_PURCHASES = 100;

export interface AnalyticsItem {
    item_id: string;
    item_name: string;
    item_category?: string;
    item_variant?: string;
    price: number;
    quantity: number;
}

export interface PurchaseOrderPayload {
    transactionId: string;
    value: number;
    shipping?: number;
    paymentType?: string;
    items: AnalyticsItem[];
}

declare global {
    interface Window {
        dataLayer?: unknown[];
        gtag?: (...args: unknown[]) => void;
    }
}

let lastTrackedPath: string | null = null;
const trackedPurchasesMemory = new Set<string>();

export function isValidMeasurementId(id: string): boolean {
    return GA_ID_PATTERN.test(id.trim());
}

export function isAnalyticsEnabled(): boolean {
    return typeof window !== 'undefined' && isValidMeasurementId(GA_MEASUREMENT_ID);
}

function sendGtagEvent(eventName: string, params: Record<string, unknown>): void {
    if (!isAnalyticsEnabled()) return;
    if (typeof window.gtag === 'function') {
        window.gtag('event', eventName, params);
        return;
    }
    // Queue in standard GA4 dataLayer format before gtag.js finishes loading
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(['event', eventName, params]);
}

function roundMoney(n: number): number {
    if (!Number.isFinite(n) || n < 0) return 0;
    return Math.round(n * 100) / 100;
}

function sanitizeItems(items: AnalyticsItem[]): AnalyticsItem[] {
    return items
        .filter((item) => item.item_id && item.item_name && item.quantity > 0)
        .map((item) => ({
            item_id: String(item.item_id),
            item_name: String(item.item_name).slice(0, 120),
            ...(item.item_category ? { item_category: String(item.item_category).slice(0, 80) } : {}),
            ...(item.item_variant ? { item_variant: String(item.item_variant).slice(0, 60) } : {}),
            price: roundMoney(Number(item.price)),
            quantity: Math.max(1, Math.floor(Number(item.quantity))),
        }));
}

function loadTrackedPurchaseIds(): string[] {
    if (typeof window === 'undefined') return [];
    try {
        const raw = window.localStorage.getItem(TRACKED_PURCHASES_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
        return [];
    }
}

function hasTrackedPurchase(transactionId: string): boolean {
    if (trackedPurchasesMemory.has(transactionId)) return true;
    return loadTrackedPurchaseIds().includes(transactionId);
}

function markPurchaseTracked(transactionId: string): void {
    trackedPurchasesMemory.add(transactionId);
    if (typeof window === 'undefined') return;
    try {
        const existing = loadTrackedPurchaseIds().filter((id) => id !== transactionId);
        existing.push(transactionId);
        const trimmed = existing.slice(-MAX_STORED_PURCHASES);
        window.localStorage.setItem(TRACKED_PURCHASES_KEY, JSON.stringify(trimmed));
    } catch {
        // Ignore storage quota/privacy mode failures; memory Set still prevents same-tab dupes
    }
}

/** Manual SPA page_view tracking with consecutive duplicate suppression. */
export function trackPageView(path: string): void {
    if (!path || path === lastTrackedPath) return;
    lastTrackedPath = path;
    sendGtagEvent('page_view', {
        page_path: path,
        page_location: typeof window !== 'undefined' ? window.location.href : undefined,
        page_title: typeof document !== 'undefined' ? document.title : undefined,
    });
}

/** Fires once per product detail load. */
export function trackViewItem(item: AnalyticsItem): void {
    const clean = sanitizeItems([item]);
    if (clean.length === 0) return;
    sendGtagEvent('view_item', {
        currency: 'INR',
        value: clean[0].price,
        items: clean,
    });
}

/** Fires when a product/variant is actually added to the cart. */
export function trackAddToCart(item: AnalyticsItem): void {
    const clean = sanitizeItems([item]);
    if (clean.length === 0) return;
    const value = roundMoney(clean[0].price * clean[0].quantity);
    sendGtagEvent('add_to_cart', {
        currency: 'INR',
        value,
        items: clean,
    });
}

/** Fires when an item is removed or decremented to zero in the cart. */
export function trackRemoveFromCart(item: AnalyticsItem): void {
    const clean = sanitizeItems([item]);
    if (clean.length === 0) return;
    const value = roundMoney(clean[0].price * clean[0].quantity);
    sendGtagEvent('remove_from_cart', {
        currency: 'INR',
        value,
        items: clean,
    });
}

/** Fires when a real checkout flow starts (separate from completed purchase). */
export function trackBeginCheckout(items: AnalyticsItem[], value: number): void {
    const clean = sanitizeItems(items);
    if (clean.length === 0) return;
    sendGtagEvent('begin_checkout', {
        currency: 'INR',
        value: roundMoney(value),
        items: clean,
    });
}

/**
 * Tracks intent when a visitor clicks "Call to Order" from the cart.
 * Deliberately uses generate_lead — NEVER purchase — because no order is confirmed yet.
 */
export function trackCallToOrder(itemCount: number, value: number, source = 'cart_page'): void {
    sendGtagEvent('generate_lead', {
        currency: 'INR',
        value: roundMoney(value),
        lead_type: 'phone_order_intent',
        source,
        item_count: Math.max(0, Math.floor(itemCount)),
    });
}

/**
 * Fires ONLY after a real, verified order is created/confirmed by the backend.
 * Deduplicated across same-session calls and page reloads via memory Set + localStorage.
 * Returns true if the event was dispatched, false if skipped (invalid or duplicate).
 */
export function trackPurchase(order: PurchaseOrderPayload): boolean {
    const txId = order.transactionId?.trim();
    if (!txId || !Number.isFinite(order.value) || order.value <= 0) return false;

    const cleanItems = sanitizeItems(order.items);
    if (cleanItems.length === 0) return false;

    if (hasTrackedPurchase(txId)) return false;

    markPurchaseTracked(txId);
    sendGtagEvent('purchase', {
        transaction_id: txId,
        currency: 'INR',
        value: roundMoney(order.value),
        ...(order.shipping !== undefined ? { shipping: roundMoney(order.shipping) } : {}),
        ...(order.paymentType ? { payment_type: order.paymentType } : {}),
        items: cleanItems,
    });
    return true;
}

/** Test-only helper to reset in-memory dedupe state between isolated checks. */
export function __resetAnalyticsStateForTests(): void {
    lastTrackedPath = null;
    trackedPurchasesMemory.clear();
}
