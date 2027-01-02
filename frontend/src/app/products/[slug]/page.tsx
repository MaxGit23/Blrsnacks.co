import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DEMO_PRODUCTS, findDemoProductBySlug } from '@/lib/mock-products';
import { JsonLd } from '@/components/seo/JsonLd';
import {
    buildBreadcrumbJsonLd,
    buildProductJsonLd,
    generateProductSeo,
} from '@/lib/seo';
import ProductDetailClient from './ProductDetailClient';

export function generateStaticParams() {
    return DEMO_PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const product = findDemoProductBySlug(slug);
    if (!product) return {};
    return generateProductSeo(product);
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const product = findDemoProductBySlug(slug);
    if (!product) notFound();

    const breadcrumbLd = buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'The Collection', path: '/products' },
        { name: product.category.name, path: `/categories/${product.category.slug}` },
        { name: product.name, path: `/products/${product.slug}` },
    ]);

    const productLd = buildProductJsonLd({
        name: product.name,
        slug: product.slug,
        description: product.description,
        images: product.images,
        categoryName: product.category.name,
    });

    return (
        <>
            <JsonLd data={breadcrumbLd} />
            <JsonLd data={productLd} />
            <ProductDetailClient slug={slug} initialProduct={product} />
        </>
    );
}
