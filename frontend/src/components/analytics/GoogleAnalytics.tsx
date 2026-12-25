'use client';

import { Suspense, useEffect } from 'react';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { GA_MEASUREMENT_ID, isValidMeasurementId, trackPageView } from '@/lib/analytics';

function RouteTracker() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        const query = searchParams?.toString();
        const fullPath = query ? `${pathname}?${query}` : pathname;
        trackPageView(fullPath);
    }, [pathname, searchParams]);

    return null;
}

/**
 * Loads GA4 only when NEXT_PUBLIC_GA_MEASUREMENT_ID is explicitly set.
 * Uses send_page_view: false so RouteTracker fires exactly one page_view per navigation.
 * Disables Google Signals and ad personalization by default for privacy hygiene.
 */
export function GoogleAnalytics() {
    if (!isValidMeasurementId(GA_MEASUREMENT_ID)) return null;

    return (
        <>
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
                strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    window.gtag = gtag;
                    gtag('js', new Date());
                    gtag('config', '${GA_MEASUREMENT_ID}', {
                        send_page_view: false,
                        allow_google_signals: false,
                        allow_ad_personalization_signals: false
                    });
                `}
            </Script>
            <Suspense fallback={null}>
                <RouteTracker />
            </Suspense>
        </>
    );
}
