export interface CuratedBundle {
    id: string;
    title: string;
    tagline: string;
    description: string;
    items: string[];
    image: string;
    badge: string;
    productIdForAdd: string;
    regionalProfile: string;
    occasionNote: string;
}

export const CURATED_BUNDLES: CuratedBundle[] = [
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
        regionalProfile: 'Karnataka & Kerala classics — butter murukku, Congress kadlekai, kodubale, and coconut-oil banana chips.',
        occasionNote: 'Built for family gifting, visiting relatives, and introducing friends to traditional Bangalore and Malabar flavours.',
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
        regionalProfile: 'Kerala heat meets Karnataka crunch — fiery Nendran chips and Kerala spicy mixture alongside gentle Benne Murukku.',
        occasionNote: 'Ideal for daily 4 PM filter coffee rituals, housewarming visits, and tea-lover gifts.',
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
        regionalProfile: 'Festive sweets & savouries — pure cow ghee coconut barfi, jaggery till ke laddu, banana chips, and savoury classics.',
        occasionNote: 'Designed for festive gifting, corporate hampers, and larger family gatherings using brass-kadai, small-batch methods.',
    },
];
