export interface SheetOrderItem {
    name: string;
    qty: number;
    price: number;
}

export interface SheetOrderPayload {
    orderId: string;
    customerName: string;
    phone: string;
    items: SheetOrderItem[];
}

export interface SaveOrderResult {
    orderId: string;
    serverOrderId?: string;
    opaque?: boolean;
    nonJsonResponse?: boolean;
    message?: string;
}

const REQUEST_TIMEOUT_MS = 18_000;
const MIN_PHONE_DIGITS = 10;
const MAX_PHONE_DIGITS = 13;

export function generateOrderId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
        return `BLR-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    }
    const bytes = new Uint8Array(4);
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
        crypto.getRandomValues(bytes);
    } else {
        for (let i = 0; i < bytes.length; i += 1) {
            bytes[i] = Math.floor(Math.random() * 256);
        }
    }
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    return `BLR-${hex}`;
}

export function validateOrderInput(input: {
    customerName: string;
    phone: string;
    items: SheetOrderItem[];
}): { valid: true; normalizedName: string; normalizedPhone: string } | { valid: false; error: string } {
    const normalizedName = input.customerName.trim();
    if (!normalizedName) {
        return { valid: false, error: 'Please enter your name.' };
    }

    const digits = input.phone.replace(/\D/g, '');
    if (digits.length < MIN_PHONE_DIGITS || digits.length > MAX_PHONE_DIGITS) {
        return {
            valid: false,
            error: 'Please enter a valid 10-digit phone number (with optional country code).',
        };
    }

    if (!Array.isArray(input.items) || input.items.length === 0) {
        return { valid: false, error: 'Your cart is empty. Add at least one snack before saving.' };
    }

    const hasInvalidItem = input.items.some(
        (item) => !item.name.trim() || !Number.isFinite(item.qty) || item.qty <= 0 || !Number.isFinite(item.price) || item.price < 0,
    );
    if (hasInvalidItem) {
        return { valid: false, error: 'One or more cart items are invalid. Please refresh and try again.' };
    }

    return {
        valid: true,
        normalizedName,
        normalizedPhone: input.phone.trim(),
    };
}

function tryParseJson(text: string): Record<string, unknown> | null {
    const trimmed = text.trim();
    if (!trimmed) return null;
    try {
        const parsed = JSON.parse(trimmed);
        return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
            ? (parsed as Record<string, unknown>)
            : null;
    } catch {
        return null;
    }
}

/**
 * Submits an order to the Next.js server route (/api/orders), which forwards
 * it to SHEETS_WEBHOOK_URL so the Google Apps Script URL stays private.
 * Reads response.text() first and parses JSON safely.
 */
export async function saveOrderToSheet(payload: SheetOrderPayload): Promise<SaveOrderResult> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
            signal: controller.signal,
        });

        const rawText = await response.text();
        const parsed = tryParseJson(rawText);

        if (!response.ok) {
            const serverError =
                (typeof parsed?.error === 'string' && parsed.error) ||
                (typeof parsed?.message === 'string' && parsed.message) ||
                `Could not save order (HTTP ${response.status}).`;
            throw new Error(serverError);
        }

        if (parsed) {
            const failed =
                parsed.ok === false ||
                parsed.success === false ||
                String(parsed.status ?? '').toLowerCase() === 'error';

            if (failed) {
                const msg =
                    (typeof parsed.error === 'string' && parsed.error) ||
                    (typeof parsed.message === 'string' && parsed.message) ||
                    'Could not save order to Google Sheets.';
                throw new Error(msg);
            }

            const serverIdRaw = parsed.orderId ?? parsed.id ?? parsed.rowId;
            const serverOrderId =
                typeof serverIdRaw === 'string' || typeof serverIdRaw === 'number'
                    ? String(serverIdRaw).trim()
                    : undefined;

            return {
                orderId: payload.orderId,
                ...(serverOrderId && serverOrderId !== payload.orderId ? { serverOrderId } : {}),
                ...(parsed.nonJsonResponse === true ? { nonJsonResponse: true } : {}),
                ...(typeof parsed.message === 'string' ? { message: parsed.message } : {}),
            };
        }

        return {
            orderId: payload.orderId,
            nonJsonResponse: true,
            message: 'Order submitted successfully.',
        };
    } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
            throw new Error('Saving your order timed out. You can safely retry — your order ID stays the same.');
        }
        throw err instanceof Error ? err : new Error('Network error while saving your order. Please retry.');
    } finally {
        clearTimeout(timer);
    }
}
