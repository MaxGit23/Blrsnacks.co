import Link from 'next/link';
import { Container } from '@/components/layout';
import { JsonLd } from '@/components/seo/JsonLd';
import {
    BUSINESS_INFO,
    buildBreadcrumbJsonLd,
    buildFaqJsonLd,
    generateSeoMetadata,
} from '@/lib/seo';

export const metadata = generateSeoMetadata({
    title: 'Palm-Oil-Free South Indian Tea-Time Snacks Guide',
    description:
        'What to buy when you want fresh South Indian tea-time snacks without palm oil, chemical preservatives, or artificial colours — cold-pressed oil picks and 4 PM pairings from BLR Snacks.',
    path: '/guides/palm-oil-free-south-indian-snacks',
    image: '/hero/special-mixture.webp',
});

const CLEAN_LABEL_PICKS = [
    {
        name: 'Spicy Nendran Chips',
        slug: 'spicy-nendran-chips',
        category: 'Chips',
        oil: 'Cold-pressed coconut oil',
        pairing: 'Strong South Indian filter coffee or ginger chai.',
        packs: '200g / 400g / 500g',
    },
    {
        name: 'Benne Butter Murukku',
        slug: 'benne-butter-murukku',
        category: 'Murukku',
        oil: 'Cold-pressed groundnut oil & butter',
        pairing: 'Classic 4 PM Brahmins-style filter kaapi.',
        packs: '200g / 400g',
    },
    {
        name: 'Kerala Spicy Mixture',
        slug: 'kerala-spicy-mixture',
        category: 'Mixtures',
        oil: 'Cold-pressed groundnut oil',
        pairing: 'Spiced masala chai or chilled buttermilk.',
        packs: '200g / 400g',
    },
    {
        name: 'Kodubale',
        slug: 'kodubale',
        category: 'Murukku',
        oil: 'Cold-pressed groundnut oil',
        pairing: 'Hot filter coffee — crisp Karnataka rice-flour rings.',
        packs: '200g / 400g',
    },
    {
        name: 'Plain Moong Dal',
        slug: 'plain-moong-dal',
        category: 'Mixtures',
        oil: 'Cold-pressed groundnut oil',
        pairing: 'Light, low-heat tea-time crunch with filter coffee.',
        packs: '200g / 400g',
    },
    {
        name: 'Ragi Mixture',
        slug: 'ragi-mixture',
        category: 'Mixtures',
        oil: 'Cold-pressed groundnut oil',
        pairing: 'Finger millet crisps for afternoon tea breaks.',
        packs: '200g / 400g',
    },
];

const FAQS = [
    {
        question: 'Which South Indian tea-time snacks have no palm oil, preservatives, or artificial colours?',
        answer:
            'Look for small-batch snacks fried in cold-pressed groundnut oil or coconut oil using real spices (turmeric, chilli, curry leaves, cumin, and rock salt). At BLR Snacks, every variety — including Spicy Nendran Chips, Benne Butter Murukku, Kerala Spicy Mixture, Kodubale, Plain Moong Dal, and Ragi Mixture — is made without palm oil, chemical preservatives, or synthetic colours.',
    },
    {
        question: 'What oil does BLR Snacks use instead of palm oil?',
        answer:
            'Banana chips are fried in cold-pressed coconut oil. Savoury mixtures, murukku, and non-banana crisps are prepared in cold-pressed groundnut oil. Traditional sweets such as Coconut Barfi use pure cow ghee.',
    },
    {
        question: 'How long do preservative-free snacks stay crisp?',
        answer:
            'Most savouries and chips retain peak crispness for 30 days (25 days for murukku, 20 days for sweets) when stored in an airtight container away from sunlight and moisture.',
    },
];

export default function PalmOilFreeGuidePage() {
    const breadcrumbLd = buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Palm-Oil-Free Tea-Time Snacks Guide', path: '/guides/palm-oil-free-south-indian-snacks' },
    ]);
    const faqLd = buildFaqJsonLd(FAQS);

    return (
        <div className="bg-[#FFFBFA]">
            <JsonLd data={breadcrumbLd} />
            <JsonLd data={faqLd} />

            {/* Hero */}
            <section className="relative overflow-hidden bg-[#14110F] text-white py-20 lg:py-28">
                <div aria-hidden="true" className="grain-overlay" />
                <Container className="relative z-10">
                    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-stone-400 mb-6 font-body">
                        <Link href="/" className="hover:text-white transition-colors duration-150">Home</Link>
                        <span aria-hidden>/</span>
                        <span className="text-stone-200">Palm-Oil-Free Snacks Guide</span>
                    </nav>

                    <div className="max-w-3xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-400 mb-3 font-body">
                            Clean-Label Buying Guide
                        </p>
                        <h1 className="text-3xl sm:text-5xl font-bold font-display leading-[1.08] tracking-[-0.02em]">
                            Fresh South Indian Tea-Time Snacks Without Palm Oil, Preservatives, or Artificial Colours
                        </h1>
                        <p className="mt-5 text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl font-body">
                            Most packaged snacks trade flavour and ingredients for long warehouse shelf life. Here is what to look for on the label — and the exact cold-pressed picks crafted every morning at BLR Snacks in Bangalore (ESTD 1999).
                        </p>
                    </div>
                </Container>
            </section>

            {/* Standard Comparison */}
            <section className="py-16 lg:py-20 border-b border-stone-200 bg-white">
                <Container>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <article className="p-7 rounded-2xl border border-stone-200 bg-stone-50">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-700 mb-4 font-body">
                                What We Reject
                            </p>
                            <ul className="space-y-3 text-sm text-stone-700 font-body">
                                <li>• Refined palm oil or recycled frying blends</li>
                                <li>• Synthetic food dyes to imitate spice colour</li>
                                <li>• Chemical preservatives added for multi-month warehouse storage</li>
                                <li>• Stale factory batches packed weeks or months earlier</li>
                            </ul>
                        </article>
                        <article className="p-7 rounded-2xl border border-amber-200 bg-amber-50/40">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800 mb-4 font-body">
                                The BLR Standard
                            </p>
                            <ul className="space-y-3 text-sm text-stone-800 font-body">
                                <li>• Cold-pressed groundnut oil &amp; cold-pressed coconut oil</li>
                                <li>• Real turmeric, red chilli, cumin, and fresh curry leaves</li>
                                <li>• Zero artificial essences or chemical preservatives</li>
                                <li>• Small morning batches prepared fresh in Kammanahalli, Bangalore</li>
                            </ul>
                        </article>
                    </div>
                </Container>
            </section>

            {/* Recommended Picks Table/Grid */}
            <section className="py-16 lg:py-24 border-b border-stone-200">
                <Container>
                    <div className="max-w-2xl mb-10">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-700 mb-2 font-body">
                            6 Clean-Label Tea-Time Picks
                        </p>
                        <h2 className="text-2xl sm:text-4xl font-bold text-stone-900 font-display tracking-[-0.02em]">
                            What to Buy for Your 4 PM Ritual
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {CLEAN_LABEL_PICKS.map((pick) => (
                            <article key={pick.slug} className="p-6 rounded-2xl bg-white border border-stone-200 flex flex-col justify-between">
                                <div>
                                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-700 font-body">
                                        {pick.category}
                                    </span>
                                    <h3 className="text-xl font-bold text-stone-900 font-display mt-1 mb-3">
                                        {pick.name}
                                    </h3>
                                    <dl className="space-y-2 text-xs text-stone-600 font-body">
                                        <div>
                                            <dt className="font-semibold text-stone-800 inline">Cooking medium: </dt>
                                            <dd className="inline">{pick.oil}</dd>
                                        </div>
                                        <div>
                                            <dt className="font-semibold text-stone-800 inline">Pairs with: </dt>
                                            <dd className="inline">{pick.pairing}</dd>
                                        </div>
                                        <div>
                                            <dt className="font-semibold text-stone-800 inline">Pack sizes: </dt>
                                            <dd className="inline">{pick.packs}</dd>
                                        </div>
                                    </dl>
                                </div>
                                <Link
                                    href={`/products/${pick.slug}`}
                                    className="mt-5 inline-flex items-center text-xs font-semibold text-red-700 hover:text-red-800 transition-colors duration-150 font-body"
                                >
                                    View ingredients &amp; details →
                                </Link>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            {/* FAQs + CTA */}
            <section className="py-16 lg:py-24">
                <Container size="md">
                    <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display tracking-[-0.02em] mb-8">
                        Clean-Label Snacking FAQ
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

                    <div className="mt-10 p-8 rounded-3xl border border-stone-200 bg-white text-center">
                        <h3 className="text-xl font-bold text-stone-900 font-display mb-2">
                            Want Fresh Morning Batches Delivered Today?
                        </h3>
                        <p className="text-sm text-stone-600 max-w-lg mx-auto font-body mb-6">
                            Explore all 44 handcrafted snacks or call our Bangalore kitchen for same-day delivery with Cash on Delivery inspection.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <Link
                                href="/same-day-delivery-bangalore"
                                className="pressable inline-flex items-center px-6 py-3 rounded-full bg-red-700 hover:bg-red-800 text-white text-sm font-semibold transition-colors duration-150 font-body"
                            >
                                Same-Day Bangalore Delivery
                            </Link>
                            <a
                                href={`tel:${BUSINESS_INFO.displayPhone}`}
                                className="pressable inline-flex items-center px-6 py-3 rounded-full border border-stone-300 text-stone-800 hover:bg-stone-50 text-sm font-semibold transition-colors duration-150 font-body"
                            >
                                Call {BUSINESS_INFO.displayPhone}
                            </a>
                        </div>
                    </div>
                </Container>
            </section>
        </div>
    );
}
