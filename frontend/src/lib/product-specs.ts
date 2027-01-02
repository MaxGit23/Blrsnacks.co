import type { Product } from '@/lib/api';
import { getProductArtisanDetails, type DemoProduct } from '@/lib/mock-products';
import { CURATED_BUNDLES, type CuratedBundle } from '@/lib/curated-bundles';

export interface ProductSpecsSummary {
    sku: string;
    oilType: string;
    allergens: string[];
    sharedKitchenNote: string;
    shelfLife: string;
    spiceLabel: string;
    netWeightSummary: string;
    startingPriceInr: number;
    deliveryWindow: string;
    paymentSummary: string;
    matchingBundles: CuratedBundle[];
}

function deriveOilType(product: Product | DemoProduct): string {
    const slug = product.slug.toLowerCase();
    const name = product.name.toLowerCase();
    const cat = product.category?.slug?.toLowerCase() ?? '';

    if (slug.includes('banana') || slug.includes('nendran')) {
        return 'Cold-pressed coconut oil (zero palm oil)';
    }
    if (cat === 'sweets') {
        if (name.includes('cookie') || name.includes('biscuit') || name.includes('rusk')) {
            return 'Butter-based small-batch bake (zero palm oil)';
        }
        if (name.includes('chikki') || name.includes('laddu')) {
            return 'Jaggery-set traditional preparation (zero palm oil)';
        }
        return 'Pure cow ghee (zero palm oil)';
    }
    return 'Cold-pressed groundnut oil (zero palm oil)';
}

function deriveAllergens(product: Product | DemoProduct, ingredients: string): string[] {
    const hay = `${product.name} ${product.description} ${ingredients}`.toLowerCase();
    const allergens: string[] = [];

    if (/peanut|kadlekai|kadalai|chikki|groundnut/.test(hay)) {
        allergens.push('Peanuts / Groundnuts');
    }
    if (/butter|benne|ghee|milk|barfi|cookie|rusk|biscuit/.test(hay)) {
        allergens.push('Milk / Dairy');
    }
    if (/cashew|almond|pistachio/.test(hay)) {
        allergens.push('Tree Nuts (Cashew)');
    }
    if (/sesame|till/.test(hay)) {
        allergens.push('Sesame');
    }
    if (/cookie|biscuit|rusk|bakarwadi|wheat/.test(hay)) {
        allergens.push('Wheat / Gluten');
    }

    return allergens.length > 0 ? allergens : ['Check label — shared kitchen'];
}

function deriveMatchingBundles(product: Product | DemoProduct): CuratedBundle[] {
    const needle = product.name.toLowerCase().replace('karnataka ', '');
    const exact = CURATED_BUNDLES.filter((bundle) =>
        bundle.items.some((item) => item.toLowerCase().includes(needle)),
    );
    if (exact.length > 0) return exact;

    const cat = product.category?.slug?.toLowerCase() ?? '';
    if (cat === 'sweets') {
        return CURATED_BUNDLES.filter((b) => b.id === 'vault-grand' || b.id === 'vault-heritage');
    }
    if (cat === 'murukku' || cat === 'chips') {
        return CURATED_BUNDLES.filter((b) => b.id === 'vault-kaapi' || b.id === 'vault-heritage');
    }
    return CURATED_BUNDLES.slice(0, 2);
}

export function deriveProductSpecs(product: Product | DemoProduct): ProductSpecsSummary {
    const artisan = getProductArtisanDetails(product);
    const variants = 'variants' in product ? product.variants : undefined;
    const sku = variants?.[0]?.id
        ? `BLR-${variants[0].id.toUpperCase()}`
        : `BLR-${product.slug.toUpperCase().replace(/[^A-Z0-9]+/g, '-').slice(0, 28)}`;

    const netWeightSummary =
        variants && variants.length > 0
            ? variants.map((v) => `${v.label} (₹${v.price})`).join(' · ')
            : `Standard pack (₹${Number(product.price)})`;

    const startingPriceInr =
        variants && variants.length > 0 ? variants[0].price : Number(product.price);

    const spiceMap: Record<string, string> = {
        mild: 'Mild',
        medium: 'Medium',
        hot: 'Hot / Spicy',
    };

    return {
        sku,
        oilType: deriveOilType(product),
        allergens: deriveAllergens(product, artisan.ingredients),
        sharedKitchenNote:
            'Prepared in a traditional kitchen handling peanuts, tree nuts, dairy, sesame, and wheat/gluten.',
        shelfLife: artisan.shelfLife,
        spiceLabel: artisan.spiceLevel ? spiceMap[artisan.spiceLevel] ?? 'Mild' : 'Mild',
        netWeightSummary,
        startingPriceInr,
        deliveryWindow:
            'Same-day delivery in Bengaluru (call 8892981500 to confirm slot & cut-off for your street); free express shipping over ₹750.',
        paymentSummary: 'Cash on Delivery (COD) — inspect your sealed packs before paying.',
        matchingBundles: deriveMatchingBundles(product),
    };
}
