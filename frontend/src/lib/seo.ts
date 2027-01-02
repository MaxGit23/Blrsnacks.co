import type { Metadata } from 'next';

export const SITE_NAME = 'BLR Snacks';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://blrsnacks.com').replace(/\/$/, '');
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

export function toAbsoluteUrl(pathOrUrl: string): string {
    if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
        return pathOrUrl;
    }
    return `${SITE_URL}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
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
    const url = `${SITE_URL}${options.path ?? ''}`;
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
        other: {
            /* PRICE HIDDEN
            'product:price:amount': String(product.price),
            'product:price:currency': 'INR',
            */
        },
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
    return {
        '@context': 'https://schema.org',
        '@type': 'FoodEstablishment',
        '@id': `${SITE_URL}/#organization`,
        name: BUSINESS_INFO.name,
        url: SITE_URL,
        logo: toAbsoluteUrl('/blr-snacks-logo.webp'),
        image: toAbsoluteUrl('/blr-snacks-logo.webp'),
        description: DEFAULT_DESCRIPTION,
        foundingDate: BUSINESS_INFO.foundingYear,
        telephone: BUSINESS_INFO.telephone,
        email: BUSINESS_INFO.email,
        servesCuisine: ['South Indian', 'Karnataka', 'Kerala'],
        paymentAccepted: BUSINESS_INFO.paymentAccepted,
        currenciesAccepted: BUSINESS_INFO.currenciesAccepted,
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
}) {
    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        url: toAbsoluteUrl(`/products/${product.slug}`),
        image: product.images.map(toAbsoluteUrl),
        brand: {
            '@type': 'Brand',
            name: SITE_NAME,
        },
        ...(product.categoryName ? { category: product.categoryName } : {}),
    };
}
