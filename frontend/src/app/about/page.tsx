import Link from 'next/link';
import { buildBreadcrumbJsonLd, generateSeoMetadata } from '@/lib/seo';
import { Container } from '@/components/layout';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = generateSeoMetadata({
    title: 'Our Story — ESTD 1999',
    description:
        'Crafting small-batch South Indian snacks in Bangalore since 1999. Cold-pressed groundnut oil, wood-fired batches, zero palm oil, and Cash on Delivery freshness.',
    path: '/about',
});

const PILLARS = [
    {
        number: '01',
        title: 'Cold-Pressed Oils Only',
        description:
            'We cook in stone-ground, cold-pressed groundnut oil and coconut oil — never cheap palm oil or recycled frying blends.',
    },
    {
        number: '02',
        title: 'Small Morning Batches',
        description:
            'Snacks are prepared fresh in Bangalore instead of sitting in factory warehouses for months before reaching your kitchen.',
    },
    {
        number: '03',
        title: 'Honest Clean Ingredients',
        description:
            'Real curry leaves, turmeric, chilli, sesame, jaggery, and rice flour. Zero synthetic colours and zero chemical preservatives.',
    },
    {
        number: '04',
        title: 'Inspect First, Pay Cash',
        description:
            'Every order is Cash on Delivery. Check your packs at the door first — backed by our 30-day crispness replacement guarantee.',
    },
];

export default function AboutPage() {
    const breadcrumbLd = buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Our Story', path: '/about' },
    ]);

    return (
        <div className="bg-[#FFFBFA]">
            <JsonLd data={breadcrumbLd} />
            {/* Heritage Hero */}
            <section className="relative overflow-hidden bg-[#14110F] text-white py-20 lg:py-28">
                <div aria-hidden="true" className="grain-overlay" />
                <Container className="relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                        <div className="lg:col-span-7">
                            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-400 mb-3 font-body">
                                ESTD 1999 · Bangalore
                            </p>
                            <h1 className="text-3xl sm:text-5xl font-bold font-display leading-[1.08] tracking-[-0.02em]">
                                Traditional South Indian Snacks, Made Without Shortcuts.
                            </h1>
                            <p className="mt-5 text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl font-body">
                                Since 1999, BLR Snacks has stayed true to a simple kitchen promise:
                                hand-pressed murukku, kettle-crisp chips, freshly tossed mixtures,
                                and classic jaggery sweets made the way Bangalore families actually remember them.
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    href="/products"
                                    className="pressable inline-flex items-center px-6 py-3 rounded-full bg-white text-stone-950 text-sm font-semibold hover:bg-stone-100 transition-colors duration-150 font-body"
                                >
                                    Explore the Collection
                                    <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </Link>
                                <a
                                    href="tel:8892981500"
                                    className="pressable inline-flex items-center px-6 py-3 rounded-full border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors duration-150 font-body"
                                >
                                    Call: 8892981500
                                </a>
                            </div>
                        </div>

                        <div className="lg:col-span-5 flex justify-center lg:justify-end">
                            <img
                                src="/blr-snacks-logo.webp"
                                alt="BLR Snacks ESTD 1999 heritage crest"
                                width={256}
                                height={256}
                                className="w-52 h-52 sm:w-64 sm:h-64 object-contain"
                            />
                        </div>
                    </div>
                </Container>
            </section>

            {/* Kitchen Standards */}
            <section className="py-16 lg:py-24 border-b border-stone-200">
                <Container>
                    <div className="max-w-xl mb-12">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-700 mb-2 font-body">
                            What Guides Every Batch
                        </p>
                        <h2 className="text-2xl sm:text-4xl font-bold text-stone-900 font-display tracking-[-0.02em]">
                            Four Commitments We Never Compromise
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {PILLARS.map((pillar) => (
                            <article
                                key={pillar.number}
                                className="p-7 rounded-2xl bg-white border border-stone-200"
                            >
                                <span className="text-xs font-bold tabular-nums tracking-[0.2em] text-red-700 block mb-3 font-body">
                                    {pillar.number}
                                </span>
                                <h3 className="text-xl font-bold text-stone-900 font-display mb-2">
                                    {pillar.title}
                                </h3>
                                <p className="text-sm text-stone-600 leading-relaxed font-body">
                                    {pillar.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            {/* Location & Direct Contact */}
            <section className="py-16 lg:py-24">
                <Container size="md">
                    <div className="rounded-3xl border border-stone-200 bg-white p-8 sm:p-10 text-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 mb-2 font-body">
                            Direct From Our Kitchen
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display mb-3">
                            Serving Kammanahalli &amp; Bangalore
                        </h2>
                        <p className="text-sm sm:text-base text-stone-600 max-w-lg mx-auto leading-relaxed font-body mb-8">
                            Questions about fresh morning batches, bulk festival packs, or same-day delivery?
                            Reach our kitchen team directly.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <a
                                href="tel:8892981500"
                                className="pressable inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-700 hover:bg-red-800 text-white text-sm font-semibold transition-colors duration-150 font-body"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                                </svg>
                                8892981500
                            </a>
                            <a
                                href="mailto:shivagst2307@gmail.com"
                                className="pressable inline-flex items-center gap-2 px-6 py-3 rounded-full border border-stone-300 text-stone-800 hover:bg-stone-50 text-sm font-semibold transition-colors duration-150 font-body"
                            >
                                shivagst2307@gmail.com
                            </a>
                        </div>

                        <div className="mt-8 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-red-700 font-body">
                            <Link href="/same-day-delivery-bangalore" className="hover:text-red-800 transition-colors duration-150">
                                Same-Day Bangalore Delivery →
                            </Link>
                            <Link href="/gift-boxes" className="hover:text-red-800 transition-colors duration-150">
                                Karnataka &amp; Kerala Gift Boxes →
                            </Link>
                            <Link href="/guides/palm-oil-free-south-indian-snacks" className="hover:text-red-800 transition-colors duration-150">
                                Palm-Oil-Free Guide →
                            </Link>
                        </div>
                    </div>
                </Container>
            </section>
        </div>
    );
}
