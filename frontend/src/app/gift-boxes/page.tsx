import Link from 'next/link';
import { Container } from '@/components/layout';
import { JsonLd } from '@/components/seo/JsonLd';
import { CURATED_BUNDLES } from '@/lib/curated-bundles';
import {
    BUSINESS_INFO,
    buildBreadcrumbJsonLd,
    buildFaqJsonLd,
    buildItemListJsonLd,
    generateSeoMetadata,
} from '@/lib/seo';

export const metadata = generateSeoMetadata({
    title: 'South Indian Snack Gift Boxes — Karnataka, Kerala & Festive Trunks',
    description:
        'Curated Karnataka and Kerala snack gift boxes plus our Grand Festive Connoisseur Trunk — handcrafted sweets and savouries prepared in brass kadais with pure cow ghee and cold-pressed oils.',
    path: '/gift-boxes',
    image: '/hero/sweets.webp',
});

const REGIONAL_PAIRINGS = [
    {
        region: 'Karnataka Classics',
        note: 'Traditional Bangalore tea-time savouries shaped and roasted in small morning batches.',
        items: [
            { name: 'Benne Butter Murukku', slug: 'benne-butter-murukku' },
            { name: 'Congress Kadlekai', slug: 'congress-kadlekai' },
            { name: 'Kodubale', slug: 'kodubale' },
            { name: 'Special Mixture', slug: 'special-mixture' },
        ],
    },
    {
        region: 'Kerala & Malabar Flavours',
        note: 'Crisp coconut-oil chips and fiery spiced blends tuned for evening filter coffee and chai.',
        items: [
            { name: 'Spicy Nendran Chips', slug: 'spicy-nendran-chips' },
            { name: 'Kerala Spicy Mixture', slug: 'kerala-spicy-mixture' },
            { name: 'Kerala Tapioca Chips', slug: 'kerala-tapioca-chips' },
        ],
    },
    {
        region: 'Traditional Festive Sweets',
        note: 'Prepared using pure cow ghee, jaggery, and cardamom — never palm oil or artificial essence.',
        items: [
            { name: 'Coconut Barfi', slug: 'coconut-barfi' },
            { name: 'Till Ke Laddu', slug: 'till-ke-laddu' },
            { name: 'Peanut Chikki', slug: 'peanut-chikki' },
        ],
    },
];

const FAQS = [
    {
        question: 'Which snack gift box is best for fans of Karnataka and Kerala flavours?',
        answer:
            'The Bangalore Heritage Box combines Karnataka favourites (Benne Butter Murukku, Congress Kadlekai, Karnataka Kodubale, Ribbon Mixture) with Classic Banana Chips and Coconut Barfi. For bolder heat alongside filter coffee, the Evening Kaapi & Chai Vault pairs Spicy Nendran Chips and Kerala Spicy Mixture with Benne Butter Murukku and Plain Moong Dal.',
    },
    {
        question: 'What festive gift box includes fresh savouries and sweets made using traditional methods?',
        answer:
            'Our Grand Festive Connoisseur Trunk features 8 handcrafted sweets and savouries — Coconut Barfi, Special Mixture, Classic Banana Chips, Tomato Murukku, Bakarwadi, Till Ke Laddu, Masala Peanuts, and Butter Rusk — prepared in brass kadais with pure cow ghee and cold-pressed groundnut oil, packed in rigid gift boxes.',
    },
    {
        question: 'Are BLR Snacks gift boxes made without palm oil or preservatives?',
        answer:
            'Yes. All savouries and sweets are made in small batches with cold-pressed groundnut oil, coconut oil for banana chips, or pure cow ghee for sweets — with zero palm oil, zero artificial colours, and zero chemical preservatives.',
    },
    {
        question: 'How do I order gift boxes or bulk festive hampers?',
        answer:
            'Call 8892981500 or email shivagst2307@gmail.com to check availability, pack customizations, and festive lead times. Same-day delivery is available across Bangalore with Cash on Delivery; call us to confirm shipping options outside Bangalore.',
    },
];

export default function GiftBoxesPage() {
    const heritageAndKaapi = CURATED_BUNDLES.filter((b) => b.id !== 'vault-grand');
    const festiveTrunk = CURATED_BUNDLES.find((b) => b.id === 'vault-grand');

    const breadcrumbLd = buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Gift Boxes', path: '/gift-boxes' },
    ]);
    const itemListLd = buildItemListJsonLd(
        'BLR Snacks Curated Gift Boxes',
        CURATED_BUNDLES.map((b) => ({
            name: b.title,
            path: `/gift-boxes#${b.id}`,
            image: b.image,
        })),
    );
    const faqLd = buildFaqJsonLd(FAQS);

    return (
        <div className="bg-[#FFFBFA]">
            <JsonLd data={breadcrumbLd} />
            <JsonLd data={itemListLd} />
            <JsonLd data={faqLd} />

            {/* Hero */}
            <section className="relative overflow-hidden bg-[#14110F] text-white py-20 lg:py-28">
                <div aria-hidden="true" className="grain-overlay" />
                <Container className="relative z-10">
                    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-stone-400 mb-6 font-body">
                        <Link href="/" className="hover:text-white transition-colors duration-150">Home</Link>
                        <span aria-hidden>/</span>
                        <span className="text-stone-200">Gift Boxes</span>
                    </nav>

                    <div className="max-w-3xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-400 mb-3 font-body">
                            Curated Tasting Vaults · ESTD 1999
                        </p>
                        <h1 className="text-3xl sm:text-5xl font-bold font-display leading-[1.08] tracking-[-0.02em]">
                            Karnataka &amp; Kerala Snack Gift Boxes — Plus Festive Trunks
                        </h1>
                        <p className="mt-5 text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl font-body">
                            Three small-batch assortments bringing together Bangalore&rsquo;s butter murukku, Congress kadlekai, and kodubale with Kerala&rsquo;s coconut-oil banana chips, spicy mixtures, and traditional brass-kadai sweets.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href="#vault-grand"
                                className="pressable inline-flex items-center px-6 py-3 rounded-full bg-white text-stone-950 text-sm font-semibold hover:bg-stone-100 transition-colors duration-150 font-body"
                            >
                                View Festive Trunk
                            </a>
                            <a
                                href={`tel:${BUSINESS_INFO.displayPhone}`}
                                className="pressable inline-flex items-center px-6 py-3 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors duration-150 font-body"
                            >
                                Call {BUSINESS_INFO.displayPhone} for Gift Orders
                            </a>
                        </div>
                    </div>
                </Container>
            </section>

            {/* Featured Festive Trunk (Q8) */}
            {festiveTrunk && (
                <section id={festiveTrunk.id} className="py-16 lg:py-24 border-b border-stone-200 bg-white scroll-mt-24">
                    <Container>
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center rounded-3xl border border-stone-200 bg-[#FFFBFA] overflow-hidden p-6 sm:p-10">
                            <div className="lg:col-span-5">
                                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-stone-100">
                                    <img
                                        src={festiveTrunk.image}
                                        alt={festiveTrunk.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] bg-white/95 text-stone-900 shadow-xs font-body">
                                        {festiveTrunk.badge}
                                    </span>
                                </div>
                            </div>

                            <div className="lg:col-span-7">
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 mb-2 font-body">
                                    Traditional Festive Gifting
                                </p>
                                <h2 className="text-2xl sm:text-4xl font-bold font-display text-stone-900 tracking-[-0.02em]">
                                    {festiveTrunk.title}
                                </h2>
                                <p className="text-xs font-semibold text-red-700 tracking-wide mt-1.5 mb-4 font-body">
                                    {festiveTrunk.tagline}
                                </p>
                                <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-body mb-4">
                                    {festiveTrunk.description}
                                </p>
                                <p className="text-xs text-stone-500 font-body mb-6">
                                    {festiveTrunk.occasionNote}
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-stone-200 pt-5 mb-7">
                                    {festiveTrunk.items.map((item) => (
                                        <div key={item} className="flex items-center gap-2 text-xs text-stone-800 font-body">
                                            <svg className="w-3.5 h-3.5 text-amber-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                            </svg>
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    <a
                                        href={`tel:${BUSINESS_INFO.displayPhone}`}
                                        className="pressable inline-flex items-center px-6 py-3 rounded-full bg-red-700 hover:bg-red-800 text-white text-xs sm:text-sm font-semibold transition-colors duration-150 font-body"
                                    >
                                        Call {BUSINESS_INFO.displayPhone} to Order
                                    </a>
                                    <a
                                        href={`mailto:${BUSINESS_INFO.email}?subject=Festive%20Gift%20Trunk%20Inquiry`}
                                        className="pressable inline-flex items-center px-6 py-3 rounded-full border border-stone-300 text-stone-800 hover:bg-stone-50 text-xs sm:text-sm font-semibold transition-colors duration-150 font-body"
                                    >
                                        Email for Bulk Festive Orders
                                    </a>
                                </div>
                            </div>
                        </div>
                    </Container>
                </section>
            )}

            {/* Karnataka & Kerala Curated Boxes (Q7) */}
            <section className="py-16 lg:py-24 border-b border-stone-200">
                <Container>
                    <div className="max-w-xl mb-12">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-700 mb-2 font-body">
                            Regional Tasting Boxes
                        </p>
                        <h2 className="text-2xl sm:text-4xl font-bold text-stone-900 font-display tracking-[-0.02em]">
                            Made for Fans of Karnataka &amp; Kerala Flavours
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
                        {heritageAndKaapi.map((bundle) => (
                            <article
                                key={bundle.id}
                                id={bundle.id}
                                className="rounded-3xl border border-stone-200 bg-white overflow-hidden flex flex-col justify-between scroll-mt-24"
                            >
                                <div>
                                    <div className="relative h-56 overflow-hidden bg-stone-100">
                                        <img
                                            src={bundle.image}
                                            alt={bundle.title}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover"
                                        />
                                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.14em] bg-white/95 text-stone-900 shadow-xs font-body">
                                            {bundle.badge}
                                        </span>
                                    </div>
                                    <div className="p-6 sm:p-8">
                                        <h3 className="text-2xl font-bold font-display text-stone-900 mb-1">
                                            {bundle.title}
                                        </h3>
                                        <p className="text-xs font-semibold text-red-700 tracking-wide mb-3 font-body">
                                            {bundle.tagline}
                                        </p>
                                        <p className="text-sm text-stone-600 leading-relaxed mb-3 font-body">
                                            {bundle.description}
                                        </p>
                                        <p className="text-xs text-stone-500 leading-relaxed mb-5 font-body">
                                            <strong className="text-stone-700 font-semibold">Flavour note: </strong>
                                            {bundle.regionalProfile}
                                        </p>

                                        <div className="space-y-2 border-t border-stone-100 pt-4">
                                            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-stone-500 block mb-2 font-body">
                                                What&rsquo;s Inside
                                            </span>
                                            {bundle.items.map((item) => (
                                                <div key={item} className="flex items-center gap-2 text-xs text-stone-800 font-body">
                                                    <svg className="w-3.5 h-3.5 text-amber-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    <span>{item}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="px-6 sm:px-8 pb-6 sm:pb-8">
                                    <a
                                        href={`tel:${BUSINESS_INFO.displayPhone}`}
                                        className="pressable inline-flex items-center justify-center w-full py-3 px-4 rounded-full bg-[#14110F] hover:bg-red-700 text-white text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-150 font-body"
                                    >
                                        Call {BUSINESS_INFO.displayPhone} to Order This Box
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Regional Flavour Index */}
            <section className="py-16 lg:py-24 border-b border-stone-200 bg-white">
                <Container>
                    <div className="max-w-xl mb-10">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 mb-2 font-body">
                            Build Your Own Assortment
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display tracking-[-0.02em]">
                            Regional Flavour Highlights
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {REGIONAL_PAIRINGS.map((group) => (
                            <article key={group.region} className="p-6 rounded-2xl border border-stone-200 bg-[#FFFBFA]">
                                <h3 className="text-lg font-bold font-display text-stone-900 mb-2">
                                    {group.region}
                                </h3>
                                <p className="text-xs text-stone-600 leading-relaxed mb-4 font-body">
                                    {group.note}
                                </p>
                                <ul className="space-y-2 border-t border-stone-200 pt-4">
                                    {group.items.map((item) => (
                                        <li key={item.slug}>
                                            <Link
                                                href={`/products/${item.slug}`}
                                                className="text-xs font-semibold text-red-700 hover:text-red-800 transition-colors duration-150 font-body"
                                            >
                                                {item.name} →
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        ))}
                    </div>

                    <p className="mt-8 text-xs text-stone-500 font-body">
                        Delivery note: Same-day delivery with Cash on Delivery inspection is available across Bangalore (free express shipping on orders over ₹750). For shipping outside Bangalore or festive bulk quantities, please call{' '}
                        <a href={`tel:${BUSINESS_INFO.displayPhone}`} className="text-red-700 font-semibold hover:underline">
                            {BUSINESS_INFO.displayPhone}
                        </a>{' '}
                        to confirm availability and lead time.
                    </p>
                </Container>
            </section>

            {/* FAQs */}
            <section className="py-16 lg:py-24">
                <Container size="md">
                    <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display tracking-[-0.02em] mb-8">
                        Gift Box &amp; Festive Ordering FAQ
                    </h2>
                    <div className="space-y-4">
                        {FAQS.map((faq) => (
                            <article key={faq.question} className="p-6 rounded-2xl bg-white border border-stone-200">
                                <h3 className="text-base font-bold text-stone-900 font-display mb-2">
                                    {faq.question}
                                </h3>
                                <p className="text-sm text-stone-600 leading-relaxed font-body">
                                    {faq.answer}
                                </p>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>
        </div>
    );
}
