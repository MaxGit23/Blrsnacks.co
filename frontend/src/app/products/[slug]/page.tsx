import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEMO_PRODUCTS } from '@/lib/mock-products';
import { JsonLd } from '@/components/seo/JsonLd';
import {
    buildBreadcrumbJsonLd,
    buildProductJsonLd,
    generateProductSeo,
} from '@/lib/seo';
import { deriveProductSpecs } from '@/lib/product-specs';
import { fetchProductForSeo } from '@/lib/seo-catalog';
import ProductDetailClient from './ProductDetailClient';

export const revalidate = 3600;

export function generateStaticParams() {
    return DEMO_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const product = await fetchProductForSeo(slug);
    if (!product) return {};
    return generateProductSeo({
        name: product.name,
        slug: product.slug,
        description: product.description,
        price: Number(product.price),
        images: product.images,
    });
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const product = await fetchProductForSeo(slug);
    if (!product) notFound();

    const categoryName = product.category?.name ?? 'Snacks';
    const categorySlug = product.category?.slug ?? 'products';
    const breadcrumbLd = buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'The Collection', path: '/products' },
        {
            name: categoryName,
            path: product.category ? `/categories/${categorySlug}` : '/products',
        },
        { name: product.name, path: `/products/${product.slug}` },
    ]);

    const specs = deriveProductSpecs(product);
    const productLd = buildProductJsonLd({
        name: product.name,
        slug: product.slug,
        description: product.description,
        images: product.images,
        categoryName: product.category?.name,
        sku: specs.sku,
        price: specs.startingPriceInr,
        inStock: product.isPublished !== false,
    });

    return (
        <>
            <JsonLd data={breadcrumbLd} />
            <JsonLd data={productLd} />
            <ProductDetailClient slug={slug} initialProduct={product} />
        </>
    );
}
