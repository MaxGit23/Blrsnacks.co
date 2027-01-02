import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DEMO_PRODUCTS, FALLBACK_CATEGORIES } from '@/lib/mock-products';
import { Container, PageHeader } from '@/components/layout';
import { ProductCard } from '@/components/products/ProductCard';
import { JsonLd } from '@/components/seo/JsonLd';
import {
    BUSINESS_INFO,
    SHOW_PUBLIC_PRICES,
    buildBreadcrumbJsonLd,
    buildItemListJsonLd,
    generateCategorySeo,
} from '@/lib/seo';
import { deriveProductSpecs } from '@/lib/product-specs';

export function generateStaticParams() {
    return FALLBACK_CATEGORIES.map(({ slug }) => ({ slug }));
}

async function getCategory(slug: string) {
    return FALLBACK_CATEGORIES.find((c) => c.slug === slug);
}

const CATEGORY_COPY: Record<string, string> = {
    chips: 'Thin-sliced banana chips fried in cold-pressed coconut oil alongside kettle-crisp potato, tapioca, and wheel chips prepared in small morning batches in Bangalore.',
    mixtures: 'Hand-blended savoury mixtures, Kerala Spicy Mixture, Congress Kadlekai, Ribbon Mixture, and roasted moong dal — zero palm oil, zero chemical preservatives, no artificial colours.',
    murukku: 'Hand-pressed Benne Butter Murukku, Karnataka Kodubale, Tomato Murukku, Yellow Masala Murukku, and White Chakli crafted fresh every morning with stone-ground rice flour.',
    sweets: 'Traditional jaggery sweets and Bangalore bakery classics — Coconut Barfi, Till Ke Laddu, Peanut Chikki, Khara Cookies, and Tea Rusk made in small batches.',
};

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const category = await getCategory(slug);
    if (!category) return {};
    return generateCategorySeo(category);
}

export default async function CategoryPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const category = await getCategory(slug);
    if (!category) notFound();

    const products = DEMO_PRODUCTS.filter((p) => p.category.slug === slug);
    const introCopy =
        CATEGORY_COPY[slug] ??
        `Handcrafted ${category.name.toLowerCase()} made fresh every morning in Bangalore using cold-pressed oils and whole spices.`;

    const breadcrumbLd = buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Categories', path: '/categories' },
        { name: category.name, path: `/categories/${category.slug}` },
    ]);
    const itemListLd = buildItemListJsonLd(
        `${category.name} — BLR Snacks`,
        products.map((p) => ({
            name: p.name,
            path: `/products/${p.slug}`,
            image: p.images[0],
        })),
    );

    return (
        <Container className="py-8 animate-fade-in">
            <JsonLd data={breadcrumbLd} />
            <JsonLd data={itemListLd} />

            <nav aria-label="Breadcrumb" className="mb-4 text-sm text-text-tertiary">
                <Link href="/categories" className="hover:text-brand-primary transition-colors">
                    Categories
                </Link>
                <span className="mx-2">/</span>
                <span className="text-text-secondary">{category.name}</span>
            </nav>

            <PageHeader
                title={category.name}
                description={`${products.length} handcrafted ${category.name.toLowerCase()} — made fresh with authentic South Indian recipes`}
            />

            <div className="mb-8 p-5 rounded-2xl border border-stone-200 bg-[#FFFBFA] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="max-w-2xl">
                    <p className="text-sm text-stone-700 leading-relaxed font-body">
                        {introCopy}
                    </p>
                    <p className="text-xs text-stone-500 mt-2 font-body">
                        Fresh morning batches from Kammanahalli, Bangalore · Same-day delivery · Cash on Delivery inspection · Zero palm oil &amp; zero preservatives.
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    <a
                        href={`tel:${BUSINESS_INFO.displayPhone}`}
                        className="pressable inline-flex items-center px-4 py-2.5 rounded-full bg-red-700 hover:bg-red-800 text-white text-xs font-semibold transition-colors duration-150 font-body"
                    >
                        Call {BUSINESS_INFO.displayPhone} to Order
                    </a>
                    <Link
                        href="/same-day-delivery-bangalore"
                        className="pressable inline-flex items-center px-4 py-2.5 rounded-full border border-stone-300 text-stone-800 hover:bg-white text-xs font-semibold transition-colors duration-150 font-body"
                    >
                        Same-Day Delivery Info
                    </Link>
                </div>
            </div>

            {products.length === 0 ? (
                <p className="text-center text-text-secondary py-16">
                    Nothing here yet — new batches land soon.
                </p>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    <section className="mt-14" aria-labelledby="category-specs-heading">
                        <h2 id="category-specs-heading" className="text-xl sm:text-2xl font-bold font-display text-stone-900 mb-4">
                            {category.name} Quick Reference
                        </h2>
                        <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white">
                            <table className="w-full text-left text-xs sm:text-sm font-body border-collapse min-w-[620px]">
                                <thead className="bg-stone-50 border-b border-stone-200">
                                    <tr>
                                        <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-stone-700">Snack</th>
                                        <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-stone-700">
                                            {SHOW_PUBLIC_PRICES ? 'Pack Sizes & Price (INR)' : 'Pack Sizes'}
                                        </th>
                                        <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-stone-700">Oil / Medium</th>
                                        <th className="px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-stone-700">Spice</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((product) => {
                                        const specs = deriveProductSpecs(product);
                                        const packOnly = product.variants.map((v) => v.label).join(' · ');
                                        return (
                                            <tr key={product.id} className="border-b border-stone-100 last:border-b-0">
                                                <td className="px-4 py-3 font-semibold">
                                                    <Link href={`/products/${product.slug}`} className="text-red-700 hover:text-red-800 hover:underline transition-colors duration-150">
                                                        {product.name}
                                                    </Link>
                                                </td>
                                                <td className="px-4 py-3 text-stone-700">
                                                    {SHOW_PUBLIC_PRICES ? specs.netWeightSummary : packOnly}
                                                </td>
                                                <td className="px-4 py-3 text-stone-700">{specs.oilType}</td>
                                                <td className="px-4 py-3 text-stone-700">{specs.spiceLabel}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </>
            )}

            <div className="mt-10 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-600 font-body">
                <span>
                    Looking for gifts or storage advice? Explore our curated vaults and care guides.
                </span>
                <div className="flex flex-wrap gap-4">
                    <Link href="/gift-boxes" className="font-semibold text-red-700 hover:text-red-800 transition-colors duration-150">
                        Gift Boxes →
                    </Link>
                    <Link href="/faq" className="font-semibold text-red-700 hover:text-red-800 transition-colors duration-150">
                        FAQ →
                    </Link>
                    <Link href="/guides/monsoon-storage-and-crispness" className="font-semibold text-red-700 hover:text-red-800 transition-colors duration-150">
                        Humidity Storage Guide →
                    </Link>
                    <Link href="/guides/palm-oil-free-south-indian-snacks" className="font-semibold text-red-700 hover:text-red-800 transition-colors duration-150">
                        Palm-Oil-Free Guide →
                    </Link>
                </div>
            </div>
        </Container>
    );
}
