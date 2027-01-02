import type { Metadata } from 'next';

export const SITE_NAME = 'BLR Snacks';
export const CANONICAL_SITE_URL = 'https://blrsnacks.com';

function resolveSiteUrl(): string {
    const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
    if (!raw) return CANONICAL_SITE_URL;
    const cleaned = raw.replace(/\/$/, '');
    // Guard against legacy Vercel alias or accidental http:// leaking into production canonicals/sitemaps
    if (
        process.env.NODE_ENV === 'production' &&
        (cleaned.includes('blrsnacks-co.vercel.app') || cleaned.startsWith('http://'))
    ) {
        return CANONICAL_SITE_URL;
    }
    return cleaned;
}

export const SITE_URL = resolveSiteUrl();
export const SHOW_PUBLIC_PRICES = process.env.NEXT_PUBLIC_SHOW_PRICES !== 'false';
const DEFAULT_DESCRIPTION = 'Cold-pressed, wood-fired, hand-shaped. Artisanal South Indian snacks crafted fresh daily in Bangalore. Zero preservatives, zero compromise.';

export const BUSINESS_INFO = {
    name: SITE_NAME,
    legalName: 'BLR Snacks',
    foundingYear: '1999',
    telephone: '+918892981500',
    displayPhone: '8892981500',
    email: 'shivagst2307@gmail.com',
    locality: 'Kammanahalli',
    city: 'Bengaluru',
    region: 'Karnataka',
    country: 'IN',
    areaServed: 'Bengaluru',
    paymentAccepted: 'Cash',
    currenciesAccepted: 'INR',
    sameAs: [
        'https://instagram.com/blrsnacks',
        'https://facebook.com/blrsnacks',
        'https://twitter.com/blrsnacks',
    ],
} as const;

/**
 * Strips query parameters (srsltid, utm_*, fbclid, gclid, sort, filter, etc.)
 * and hash fragments so tracking URLs never leak into canonicals, OG URLs, or sitemaps.
 */
export function stripTrackingAndQueryParams(pathOrUrl: string): string {
    const trimmed = pathOrUrl.trim();
    const isAbsolute = trimmed.startsWith('http://') || trimmed.startsWith('https://');
    const url = new URL(trimmed, CANONICAL_SITE_URL);
    url.search = '';
    url.hash = '';
    const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : '/';
    if (isAbsolute) {
        return `${url.origin}${pathname}`;
    }
    return pathname;
}

export function toAbsoluteUrl(pathOrUrl: string): string {
    if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
        return stripTrackingAndQueryParams(pathOrUrl);
    }
    const cleanPath = stripTrackingAndQueryParams(pathOrUrl);
    return `${SITE_URL}${cleanPath}`;
}

interface SeoOptions {
    title: string;
    description?: string;
    path?: string;
    image?: string;
    noIndex?: boolean;
}

export function generateSeoMetadata(options: SeoOptions): Metadata {
    const title = `${options.title} | ${SITE_NAME}`;
    const description = options.description ?? DEFAULT_DESCRIPTION;
    const cleanPath = stripTrackingAndQueryParams(options.path ?? '/');
    const url = `${SITE_URL}${cleanPath}`;
    const image = options.image ? toAbsoluteUrl(options.image) : `${SITE_URL}/blr-snacks-logo.webp`;

    return {
        title,
        description,
        metadataBase: new URL(SITE_URL),
        alternates: {
            canonical: url,
        },
        openGraph: {
            title,
            description,
            url,
            siteName: SITE_NAME,
            images: [{ url: image, alt: title }],
            type: 'website',
            locale: 'en_IN',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [image],
        },
        robots: options.noIndex
            ? { index: false, follow: false }
            : { index: true, follow: true },
    };
}

export function generateProductSeo(product: {
    name: string;
    slug: string;
    description: string;
    price: number;
    images: string[];
}): Metadata {
    return {
        ...generateSeoMetadata({
            title: product.name,
            description: product.description.slice(0, 160),
            path: `/products/${product.slug}`,
            image: product.images[0],
        }),
        ...(SHOW_PUBLIC_PRICES
            ? {
                  other: {
                      'product:price:amount': String(product.price),
                      'product:price:currency': 'INR',
                  },
              }
            : {}),
    };
}

export function generateCategorySeo(category: {
    name: string;
    slug: string;
}): Metadata {
    return generateSeoMetadata({
        title: `${category.name} — Small-Batch Craft Snacks`,
        description: `Explore artisanal ${category.name.toLowerCase()} from Bangalore — cold-pressed, hand-shaped, zero preservatives. Crafted fresh daily.`,
        path: `/categories/${category.slug}`,
    });
}

export function buildLocalBusinessJsonLd() {
    const logoUrl = toAbsoluteUrl('/blr-snacks-logo.webp');
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Organization',
                '@id': `${SITE_URL}/#organization`,
                name: BUSINESS_INFO.name,
                legalName: BUSINESS_INFO.legalName,
                url: SITE_URL,
                logo: logoUrl,
                foundingDate: BUSINESS_INFO.foundingYear,
                email: BUSINESS_INFO.email,
                telephone: BUSINESS_INFO.telephone,
                sameAs: [...BUSINESS_INFO.sameAs],
            },
            {
                '@type': ['LocalBusiness', 'FoodEstablishment'],
                '@id': `${SITE_URL}/#localbusiness`,
                name: BUSINESS_INFO.name,
                url: SITE_URL,
                image: logoUrl,
                logo: logoUrl,
                description: DEFAULT_DESCRIPTION,
                foundingDate: BUSINESS_INFO.foundingYear,
                telephone: BUSINESS_INFO.telephone,
                email: BUSINESS_INFO.email,
                servesCuisine: ['South Indian', 'Karnataka', 'Kerala', 'Bakery'],
                paymentAccepted: BUSINESS_INFO.paymentAccepted,
                currenciesAccepted: BUSINESS_INFO.currenciesAccepted,
                parentOrganization: { '@id': `${SITE_URL}/#organization` },
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: BUSINESS_INFO.locality,
                    addressRegion: BUSINESS_INFO.region,
                    addressCountry: BUSINESS_INFO.country,
                },
                areaServed: {
                    '@type': 'City',
                    name: BUSINESS_INFO.areaServed,
                },
                sameAs: [...BUSINESS_INFO.sameAs],
            },
        ],
    };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            item: toAbsoluteUrl(item.path),
        })),
    };
}

export function buildFaqJsonLd(faqs: Array<{ question: string; answer: string }>) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };
}

export function buildItemListJsonLd(
    name: string,
    items: Array<{ name: string; path: string; image?: string }>,
) {
    return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name,
        numberOfItems: items.length,
        itemListElement: items.map((item, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: item.name,
            url: toAbsoluteUrl(item.path),
            ...(item.image ? { image: toAbsoluteUrl(item.image) } : {}),
        })),
    };
}

export function buildProductJsonLd(product: {
    name: string;
    slug: string;
    description: string;
    images: string[];
    categoryName?: string;
    sku?: string;
    price?: number;
    inStock?: boolean;
}) {
    const productUrl = toAbsoluteUrl(`/products/${product.slug}`);
    const includeOffer =
        SHOW_PUBLIC_PRICES &&
        typeof product.price === 'number' &&
        Number.isFinite(product.price) &&
        product.price > 0;

    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        ...(product.sku ? { sku: product.sku } : {}),
        url: productUrl,
        image: product.images.map(toAbsoluteUrl),
        brand: {
            '@type': 'Brand',
            name: SITE_NAME,
        },
        ...(product.categoryName ? { category: product.categoryName } : {}),
        ...(includeOffer
            ? {
                  offers: {
                      '@type': 'Offer',
                      url: productUrl,
                      priceCurrency: 'INR',
                      price: String(product.price),
                      availability:
                          product.inStock === false
                              ? 'https://schema.org/OutOfStock'
                              : 'https://schema.org/InStock',
                      itemCondition: 'https://schema.org/NewCondition',
                      seller: {
                          '@id': `${SITE_URL}/#organization`,
                      },
                      acceptedPaymentMethod: 'http://purl.org/goodrelations/v1#Cash',
                      shippingDetails: {
                          '@type': 'OfferShippingDetails',
                          shippingDestination: {
                              '@type': 'DefinedRegion',
                              addressCountry: 'IN',
                              addressRegion: 'KA',
                          },
                      },
                  },
              }
            : {}),
    };
}
