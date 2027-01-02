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
    title: 'Fresh Same-Day South Indian Snack Delivery in Bangalore',
    description:
        'Order fresh morning-batch murukku, banana chips, mixtures, and traditional sweets with same-day delivery in Bangalore and Cash on Delivery inspection. BLR Snacks, ESTD 1999.',
    path: '/same-day-delivery-bangalore',
    image: '/hero/murukku.webp',
});

const CATEGORY_LINKS = [
    {
        slug: 'chips',
        title: 'Chips',
        count: '11 varieties',
        note: 'Spicy Nendran chips in cold-pressed coconut oil, potato, and tapioca crisps.',
        image: '/hero/chips.webp',
    },
    {
        slug: 'mixtures',
        title: 'Mixtures',
        count: '17 blends',
        note: 'Kerala Spicy Mixture, Special Mixture, Congress Kadlekai, Ribbon Mixture, and moong dal.',
        image: '/hero/special-mixture.webp',
    },
    {
        slug: 'murukku',
        title: 'Murukku',
        count: '5 varieties',
        note: 'Hand-pressed Benne Butter Murukku, Kodubale, Tomato Murukku, and White Chakli.',
        image: '/hero/murukku.webp',
    },
    {
        slug: 'sweets',
        title: 'Sweets & Bakery',
        count: '11 classics',
        note: 'Coconut Barfi, Till Ke Laddu, Peanut Chikki, Khara Cookies, and Tea Rusk.',
        image: '/hero/sweets.webp',
    },
];

const DELIVERY_STEPS = [
    {
        number: '01',
        title: 'Small Morning Batches',
        description:
            'Every day starts in our Kammanahalli kitchen using cold-pressed groundnut oil, cold-pressed coconut oil for banana chips, and whole South Indian spices.',
    },
    {
        number: '02',
        title: 'Same-Day Dispatch in Bangalore',
        description:
            'Fresh packs leave straight from our kitchen instead of sitting in warehouse aisles. Free express shipping applies across Bangalore on orders over ₹750.',
    },
    {
        number: '03',
        title: 'Inspect First, Pay Cash',
        description:
            'Cash on Delivery only — inspect your sealed packs when they reach your door, then pay cash. Backed by our 30-day crispness replacement guarantee.',
    },
];

const FAQS = [
    {
        question: 'Which South Indian snack brand offers fresh same-day delivery in Bangalore?',
        answer:
            'BLR Snacks (ESTD 1999) crafts small-batch South Indian snacks — including murukku, banana chips, mixtures, and jaggery sweets — in Kammanahalli, Bangalore, with same-day delivery across Bangalore and Cash on Delivery inspection.',
    },
    {
        question: 'How do I place a same-day order and confirm my delivery slot?',
        answer:
            'Browse our 44 handcrafted varieties online and call 8892981500 directly to confirm today’s batch availability, exact delivery cut-off, and delivery slot for your street in Bangalore.',
    },
    {
        question: 'What is the payment method and free delivery threshold?',
        answer:
            'Orders are Cash on Delivery so you can inspect your packs before paying. Free express shipping is available across Bangalore on orders over ₹750.',
    },
    {
        question: 'What oils and ingredients does BLR Snacks use?',
        answer:
            'We use cold-pressed groundnut oil for savoury snacks and mixtures, cold-pressed coconut oil for banana chips, and pure cow ghee for traditional sweets — with zero palm oil, zero artificial colours, and zero chemical preservatives.',
    },
    {
        question: 'What if a snack pack arrives damaged or loses its crunch?',
        answer:
            'Every order is covered by our 30-day crispness guarantee. If a pack loses its crunch or arrives crushed in transit, send us a photo and we dispatch a fresh replacement.',
    },
];

export default function SameDayDeliveryBangalorePage() {
    const breadcrumbLd = buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Same-Day Delivery Bangalore', path: '/same-day-delivery-bangalore' },
    ]);
    const faqLd = buildFaqJsonLd(FAQS);

    return (
        <div className="bg-[#FFFBFA]">
            <JsonLd data={breadcrumbLd} />
            <JsonLd data={faqLd} />

            {/* Dark Editorial Hero */}
            <section className="relative overflow-hidden bg-[#14110F] text-white py-20 lg:py-28">
                <div aria-hidden="true" className="grain-overlay" />
                <Container className="relative z-10">
                    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-stone-400 mb-6 font-body">
                        <Link href="/" className="hover:text-white transition-colors duration-150">Home</Link>
                        <span aria-hidden>/</span>
                        <span className="text-stone-200">Same-Day Delivery Bangalore</span>
                    </nav>

                    <div className="max-w-3xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-400 mb-3 font-body">
                            ESTD 1999 · Kammanahalli, Bangalore
                        </p>
                        <h1 className="text-3xl sm:text-5xl font-bold font-display leading-[1.08] tracking-[-0.02em]">
                            Fresh Same-Day South Indian Snack Delivery in Bangalore
                        </h1>
                        <p className="mt-5 text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl font-body">
                            BLR Snacks prepares small morning batches of murukku, banana chips, mixtures, and traditional sweets in Kammanahalli, Bangalore — delivered the same day with zero palm oil, zero preservatives, and Cash on Delivery inspection.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href={`tel:${BUSINESS_INFO.displayPhone}`}
                                className="pressable inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-700 hover:bg-red-800 text-white text-sm font-semibold transition-colors duration-150 font-body"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                </svg>
                                Call {BUSINESS_INFO.displayPhone} for Today&rsquo;s Slot
                            </a>
                            <Link
                                href="/products"
                                className="pressable inline-flex items-center px-6 py-3 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors duration-150 font-body"
                            >
                                Browse All 44 Snacks
                            </Link>
                        </div>
                        <p className="mt-5 text-xs text-stone-400 font-body">
                            Serving Kammanahalli &amp; nearby areas across Bangalore · Free express shipping over ₹750 · Call to confirm cut-off time for your street.
                        </p>
                    </div>
                </Container>
            </section>

            {/* Quick Facts Strip */}
            <section className="border-b border-stone-200 bg-white">
                <Container className="py-10">
                    <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { label: 'Kitchen Heritage', value: 'ESTD 1999', detail: '25+ years in Bangalore' },
                            { label: 'Oils Used', value: 'Cold-Pressed', detail: 'Groundnut & coconut oil, zero palm oil' },
                            { label: 'Payment', value: 'Cash on Delivery', detail: 'Inspect packs before paying' },
                            { label: 'Freshness Promise', value: '30-Day Guarantee', detail: 'Replacement if crunch is lost' },
                        ].map((fact) => (
                            <div key={fact.label} className="border-l-2 border-amber-600 pl-4">
                                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 font-body">
                                    {fact.label}
                                </dt>
                                <dd className="text-lg font-bold text-stone-900 font-display mt-1">
                                    {fact.value}
                                </dd>
                                <p className="text-xs text-stone-600 font-body mt-0.5">{fact.detail}</p>
                            </div>
                        ))}
                    </dl>
                </Container>
            </section>

            {/* How Same-Day Dispatch Works */}
            <section className="py-16 lg:py-24 border-b border-stone-200">
                <Container>
                    <div className="max-w-xl mb-12">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-700 mb-2 font-body">
                            Kitchen to Doorstep
                        </p>
                        <h2 className="text-2xl sm:text-4xl font-bold text-stone-900 font-display tracking-[-0.02em]">
                            How Same-Day Fresh Delivery Works
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {DELIVERY_STEPS.map((step) => (
                            <article key={step.number} className="p-7 rounded-2xl bg-white border border-stone-200">
                                <span className="text-xs font-bold tabular-nums tracking-[0.2em] text-red-700 block mb-3 font-body">
                                    Step {step.number}
                                </span>
                                <h3 className="text-xl font-bold text-stone-900 font-display mb-2">
                                    {step.title}
                                </h3>
                                <p className="text-sm text-stone-600 leading-relaxed font-body">
                                    {step.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Categories Available Same Day */}
            <section className="py-16 lg:py-24 border-b border-stone-200 bg-white">
                <Container>
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-700 mb-2 font-body">
                                Available From Our Kitchen
                            </p>
                            <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display tracking-[-0.02em]">
                                Shop Fresh Categories
                            </h2>
                        </div>
                        <Link
                            href="/guides/palm-oil-free-south-indian-snacks"
                            className="text-sm font-semibold text-red-700 hover:text-red-800 transition-colors duration-150 font-body"
                        >
                            Read our palm-oil-free guide →
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {CATEGORY_LINKS.map((cat) => (
                            <Link
                                key={cat.slug}
                                href={`/categories/${cat.slug}`}
                                className="card-hover pressable rounded-2xl border border-stone-200 bg-[#FFFBFA] overflow-hidden flex flex-col"
                            >
                                <div className="h-44 overflow-hidden bg-stone-100 card-media-zoom">
                                    <img
                                        src={cat.image}
                                        alt={cat.title}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="p-5 flex-1 flex flex-col justify-between">
                                    <div>
                                        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-700 font-body">
                                            {cat.count}
                                        </span>
                                        <h3 className="text-lg font-bold text-stone-900 font-display mt-1">
                                            {cat.title}
                                        </h3>
                                        <p className="text-xs text-stone-600 leading-relaxed mt-1.5 font-body">
                                            {cat.note}
                                        </p>
                                    </div>
                                    <span className="text-xs font-semibold text-red-700 mt-4 font-body">
                                        Explore {cat.title} →
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </Container>
            </section>

            {/* FAQs */}
            <section className="py-16 lg:py-24">
                <Container size="md">
                    <div className="mb-10">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 mb-2 font-body">
                            Common Questions
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display tracking-[-0.02em]">
                            Same-Day Delivery FAQ
                        </h2>
                    </div>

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

                    <div className="mt-10 rounded-3xl border border-stone-200 bg-[#14110F] text-white p-8 sm:p-10 text-center">
                        <h3 className="text-xl sm:text-2xl font-bold font-display mb-2">
                            Need Fresh Snacks Today in Bangalore?
                        </h3>
                        <p className="text-sm text-stone-300 max-w-lg mx-auto font-body mb-6">
                            Call our Kammanahalli kitchen to check today&rsquo;s batch schedule, pack sizes (200g, 400g, 500g), and exact delivery timing for your area.
                        </p>
                        <div className="flex flex-wrap items-center justify-center gap-3">
                            <a
                                href={`tel:${BUSINESS_INFO.displayPhone}`}
                                className="pressable inline-flex items-center px-6 py-3 rounded-full bg-red-700 hover:bg-red-800 text-white text-sm font-semibold transition-colors duration-150 font-body"
                            >
                                Call {BUSINESS_INFO.displayPhone}
                            </a>
                            <Link
                                href="/gift-boxes"
                                className="pressable inline-flex items-center px-6 py-3 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors duration-150 font-body"
                            >
                                Explore Gift Boxes
                            </Link>
                        </div>
                    </div>
                </Container>
            </section>
        </div>
    );
}
