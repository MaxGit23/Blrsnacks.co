import { NextResponse } from 'next/server';
import { validateOrderInput, type SheetOrderItem, type SheetOrderPayload } from '@/lib/save-order-to-sheet';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const REQUEST_TIMEOUT_MS = 15_000;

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

function looksLikeGoogleAuthWall(text: string): boolean {
    const lower = text.toLowerCase();
    return (
        lower.includes('accounts.google.com') ||
        lower.includes('servicelogin') ||
        (lower.includes('<html') && lower.includes('sign in'))
    );
}

export async function POST(request: Request) {
    const webhookUrl = process.env.SHEETS_WEBHOOK_URL?.trim() ?? '';
    if (!webhookUrl) {
        return NextResponse.json(
            {
                ok: false,
                error: 'Order saving is not configured on the server (missing SHEETS_WEBHOOK_URL).',
            },
            { status: 500 },
        );
    }

    if (!webhookUrl.startsWith('https://')) {
        return NextResponse.json(
            {
                ok: false,
                error: 'Invalid SHEETS_WEBHOOK_URL configuration on the server.',
            },
            { status: 500 },
        );
    }

    let rawBody: string;
    try {
        rawBody = await request.text();
    } catch {
        return NextResponse.json(
            { ok: false, error: 'Could not read request body.' },
            { status: 400 },
        );
    }

    const body = tryParseJson(rawBody);
    if (!body) {
        return NextResponse.json(
            { ok: false, error: 'Invalid JSON request body.' },
            { status: 400 },
        );
    }

    const orderId = typeof body.orderId === 'string' ? body.orderId.trim() : '';
    const customerName = typeof body.customerName === 'string' ? body.customerName : '';
    const phone = typeof body.phone === 'string' ? body.phone : '';
    const itemsRaw = Array.isArray(body.items) ? body.items : [];
    const items: SheetOrderItem[] = itemsRaw.map((entry) => {
        const obj = entry && typeof entry === 'object' ? (entry as Record<string, unknown>) : {};
        return {
            name: typeof obj.name === 'string' ? obj.name : '',
            qty: Number(obj.qty),
            price: Number(obj.price),
        };
    });

    if (!orderId) {
        return NextResponse.json(
            { ok: false, error: 'Missing orderId.' },
            { status: 400 },
        );
    }

    const check = validateOrderInput({ customerName, phone, items });
    if (!check.valid) {
        return NextResponse.json(
            { ok: false, error: check.error },
            { status: 400 },
        );
    }

    const forwardPayload: SheetOrderPayload = {
        orderId,
        customerName: check.normalizedName,
        phone: check.normalizedPhone,
        items: items.map((item) => ({
            name: item.name.trim(),
            qty: item.qty,
            price: item.price,
        })),
    };

    try {
        const upstream = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'text/plain;charset=utf-8',
            },
            redirect: 'follow',
            body: JSON.stringify(forwardPayload),
            signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        });

        const upstreamText = await upstream.text();
        const parsed = tryParseJson(upstreamText);

        if (!upstream.ok) {
            const errorMsg =
                (typeof parsed?.error === 'string' && parsed.error) ||
                (typeof parsed?.message === 'string' && parsed.message) ||
                `Upstream webhook returned HTTP ${upstream.status}.`;
            return NextResponse.json(
                { ok: false, error: errorMsg },
                { status: upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502 },
            );
        }

        if (parsed) {
            const failed =
                parsed.ok === false ||
                parsed.success === false ||
                String(parsed.status ?? '').toLowerCase() === 'error';

            if (failed) {
                const errorMsg =
                    (typeof parsed.error === 'string' && parsed.error) ||
                    (typeof parsed.message === 'string' && parsed.message) ||
                    'Could not save order to Google Sheets.';
                return NextResponse.json({ ok: false, error: errorMsg }, { status: 502 });
            }

            return NextResponse.json(parsed, { status: 200 });
        }

        if (looksLikeGoogleAuthWall(upstreamText)) {
            return NextResponse.json(
                {
                    ok: false,
                    error: 'Google Sheets webhook requires sign-in. Set Apps Script Web App access to "Anyone" and redeploy.',
                },
                { status: 502 },
            );
        }

        return NextResponse.json(
            {
                ok: true,
                orderId,
                nonJsonResponse: true,
                message: 'Order submitted successfully.',
            },
            { status: 200 },
        );
    } catch (err) {
        if (err instanceof Error && (err.name === 'AbortError' || err.name === 'TimeoutError')) {
            return NextResponse.json(
                {
                    ok: false,
                    error: 'Saving your order timed out. You can safely retry — your order ID stays the same.',
                },
                { status: 504 },
            );
        }

        return NextResponse.json(
            {
                ok: false,
                error: 'Could not reach the Google Sheets webhook. Please retry.',
            },
            { status: 502 },
        );
    }
}
