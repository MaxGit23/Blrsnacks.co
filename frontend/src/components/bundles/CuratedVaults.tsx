'use client';

import React from 'react';
// import { useCart } from '@/context/cart-context';

interface Bundle {
    id: string;
    title: string;
    tagline: string;
    description: string;
    items: string[];
    image: string;
    badge: string;
    productIdForAdd: string;
}

const CURATED_BUNDLES: Bundle[] = [
    {
        id: 'vault-heritage',
        title: 'The Bangalore Heritage Box',
        tagline: '6 Regional Masterpieces · 1 Curated Box',
        description:
            'A journey through Bengaluru’s golden snacking era: hand-pressed Benne Murukku, wood-fired Congress Kadlekai, thin-sliced Coconut Oil Banana Chips, crunchy Kodubale, Ribbon Mixture, and melt-in-mouth barfi.',
        items: [
            'Benne Butter Murukku (400g)',
            'Classic Banana Chips (400g)',
            'Congress Kadlekai (400g)',
            'Karnataka Kodubale (200g)',
            'Ribbon Mixture (200g)',
            'Coconut Barfi (200g)',
        ],
        image: '/hero/chips.webp',
        badge: 'Most Gifted',
        productIdForAdd: 'demo-product-spicy-banana-chips',
    },
    {
        id: 'vault-kaapi',
        title: 'Evening Kaapi & Chai Vault',
        tagline: 'The Ultimate 4 PM Tea-Time Arsenal',
        description:
            'Calibrated to pair with piping hot South Indian filter coffee and spiced ginger chai. Crunchy, fragrant with curry leaves, and 100% cold-pressed.',
        items: [
            'Spicy Nendran Chips (400g)',
            'Benne Butter Murukku (400g)',
            'Kerala Spicy Mixture (200g)',
            'Plain Moong Dal (200g)',
        ],
        image: '/hero/murukku.webp',
        badge: 'Connoisseur Pick',
        productIdForAdd: 'demo-product-benne-murukku',
    },
    {
        id: 'vault-grand',
        title: 'Grand Festive Connoisseur Trunk',
        tagline: '8 Handcrafted Sweets & Savouries',
        description:
            'Our largest artisanal spread. Prepared in brass kadais with pure cow ghee and cold-pressed groundnut oil. Packed in rigid gift boxes.',
        items: [
            'Coconut Barfi (400g)',
            'Special Mixture (400g)',
            'Classic Banana Chips (400g)',
            'Tomato Murukku (200g)',
            'Bakarwadi (200g)',
            'Till Ke Laddu (200g)',
            'Masala Peanuts (200g)',
            'Butter Rusk (200g)',
        ],
        image: '/hero/sweets.webp',
        badge: 'Free Express Shipping',
        productIdForAdd: 'demo-product-bakarwadi',
    },
];

export function CuratedVaults() {
    // const { addItem, openCart } = useCart();

    // const handleAddVault = async (productId: string) => {
    //     await addItem(productId, 1);
    //     openCart();
    // };

    return (
        <section className="py-20 lg:py-28 bg-[#FFFBFA] border-b border-stone-200 reveal" id="tasting-vaults">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                    <div className="max-w-xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-2 font-body">
                            Curated Tasting Vaults
                        </p>
                        <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-[-0.02em] text-stone-900">
                            Multi-Pack Bundles. Zero Compromise.
                        </h2>
                    </div>
                    <p className="text-stone-600 text-sm sm:text-base max-w-sm leading-relaxed font-body">
                        Wood-fired favourites packed together for 4 PM filter coffee rituals, gifting, and pantry restocks.
                    </p>
                </div>

                {/* Bundle Cards Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
                    {CURATED_BUNDLES.map((bundle) => (
                        <article
                            key={bundle.id}
                            className="card-hover rounded-3xl border border-stone-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs"
                        >
                            <div>
                                {/* Visual header */}
                                <div className="relative h-48 overflow-hidden bg-stone-100 card-media-zoom">
                                    <img
                                        src={bundle.image}
                                        alt={bundle.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover"
                                    />
                                    <div
                                        aria-hidden="true"
                                        className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                                    />
                                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] bg-white/95 text-stone-900 shadow-xs font-body">
                                        {bundle.badge}
                                    </span>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-bold font-display text-stone-900 mb-1">
                                        {bundle.title}
                                    </h3>
                                    <p className="text-xs font-semibold text-red-700 tracking-wide mb-3 font-body">
                                        {bundle.tagline}
                                    </p>
                                    <p className="text-sm text-stone-600 leading-relaxed mb-5 font-body">
                                        {bundle.description}
                                    </p>

                                    <div className="space-y-2 border-t border-stone-100 pt-4">
                                        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-stone-400 block mb-2 font-body">
                                            What&rsquo;s inside
                                        </span>
                                        {bundle.items.map((item) => (
                                            <div key={item} className="flex items-center gap-2 text-xs text-stone-700 font-body">
                                                <svg className="w-3.5 h-3.5 text-amber-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                                <span>{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Add Vault to Cart — commented out
                            <div className="px-6 pb-6 pt-2">
                                <button
                                    type="button"
                                    onClick={() => handleAddVault(bundle.productIdForAdd)}
                                    className="pressable w-full py-3 px-4 rounded-full bg-[#14110F] hover:bg-red-700 text-white font-semibold text-xs uppercase tracking-[0.14em] transition-colors duration-150 flex items-center justify-center gap-2 cursor-pointer font-body"
                                >
                                    <span>Add Vault to Cart</span>
                                    <span aria-hidden="true">→</span>
                                </button>
                            </div>
                            */}
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
