import Link from 'next/link';
import { Container } from '@/components/layout';
import { JsonLd } from '@/components/seo/JsonLd';
import {
    buildBreadcrumbJsonLd,
    buildFaqJsonLd,
    generateSeoMetadata,
} from '@/lib/seo';

export const metadata = generateSeoMetadata({
    title: 'How to Store South Indian Snacks in Bengaluru Humidity & Monsoon',
    description:
        'Practical shelf-life table and 4-step care guide for keeping murukku, banana chips, mixtures, and traditional sweets crisp in Bengaluru humidity without chemical preservatives.',
    path: '/guides/monsoon-storage-and-crispness',
    image: '/hero/murukku.webp',
});

const STORAGE_TABLE = [
    {
        category: 'Chips (Banana, Potato, Tapioca)',
        href: '/categories/chips',
        shelfLife: '30 days from preparation',
        container: 'Airtight metal tin or glass jar with gasket',
        humidityTip: 'Keep away from boiling kettles and never refrigerate.',
        revival: 'Warm dry pan or 100°C oven for ~2 minutes.',
    },
    {
        category: 'Mixtures & Spiced Peanuts',
        href: '/categories/mixtures',
        shelfLife: '30 days from preparation',
        container: 'Airtight steel dabba or screw-top jar',
        humidityTip: 'Reseal immediately after scooping; use a dry spoon.',
        revival: 'Light dry-pan warming on low heat for 1–2 minutes.',
    },
    {
        category: 'Murukku & Kodubale',
        href: '/categories/murukku',
        shelfLife: '25 days from preparation',
        container: 'Rigid airtight tin at room temperature',
        humidityTip: 'Refrigeration introduces condensation and softens rice flour spirals.',
        revival: 'Toast lightly in a warm dry pan or 100°C oven for 2 minutes.',
    },
    {
        category: 'Traditional Sweets & Bakery',
        href: '/categories/sweets',
        shelfLife: '20 days from preparation',
        container: 'Cool, dry tightly closed box',
        humidityTip: 'Keep separate from spicy mixtures so aromas stay clean.',
        revival: 'Store sealed at room temperature; avoid damp counters.',
    },
];

const FAQS = [
    {
        question: 'Should you refrigerate murukku or banana chips in Bengaluru monsoon?',
        answer:
            'No. Cold air introduces moisture and condensation, causing rice-flour murukku spirals and banana chips to soften quickly. Store them at room temperature in an airtight metal tin or glass jar with a tight rubber gasket.',
    },
    {
        question: 'How do you revive soft murukku or chips without chemical preservatives?',
        answer:
            'Warm the snacks lightly in a dry pan on low heat or in a preheated oven at 100°C for about 2 minutes, then let them cool completely before sealing them back in an airtight tin.',
    },
    {
        question: 'How long do BLR Snacks stay fresh?',
        answer:
            'Chips and mixtures retain peak crispness for 30 days, murukku for 25 days, and sweets are best enjoyed within 20 days from batch preparation.',
    },
];

export default function MonsoonStorageGuidePage() {
    const breadcrumbLd = buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Storage & Crispness Guide', path: '/guides/monsoon-storage-and-crispness' },
    ]);
    const faqLd = buildFaqJsonLd(FAQS);

    return (
        <div className="bg-[#FFFBFA]">
            <JsonLd data={breadcrumbLd} />
            <JsonLd data={faqLd} />

            <section className="relative overflow-hidden bg-[#14110F] text-white py-20 lg:py-24">
                <div aria-hidden="true" className="grain-overlay" />
                <Container className="relative z-10">
                    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-stone-400 mb-6 font-body">
                        <Link href="/" className="hover:text-white transition-colors duration-150">Home</Link>
                        <span aria-hidden>/</span>
                        <span className="text-stone-200">Storage &amp; Crispness Guide</span>
                    </nav>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-400 mb-3 font-body">
                        Bengaluru Kitchen Care
                    </p>
                    <h1 className="text-3xl sm:text-5xl font-bold font-display leading-[1.08] tracking-[-0.02em] max-w-3xl">
                        How to Store South Indian Snacks in Bengaluru Humidity
                    </h1>
                    <p className="mt-4 text-base text-stone-300 leading-relaxed max-w-2xl font-body">
                        Because small-batch snacks skip chemical preservatives and anti-caking agents, they react to monsoon air like homemade food. Use this reference table to keep every pack snapping cleanly.
                    </p>
                </Container>
            </section>

            <section className="py-14 lg:py-20 border-b border-stone-200 bg-white">
                <Container>
                    <h2 className="text-xl sm:text-2xl font-bold font-display text-stone-900 mb-5">
                        Shelf Life &amp; Humidity Storage Table
                    </h2>
                    <div className="overflow-x-auto rounded-2xl border border-stone-200">
                        <table className="w-full text-left text-xs sm:text-sm font-body border-collapse min-w-[680px]">
                            <thead className="bg-stone-50 border-b border-stone-200">
                                <tr>
                                    <th className="px-4 py-3 font-bold uppercase tracking-wider text-stone-700 text-[11px]">Category</th>
                                    <th className="px-4 py-3 font-bold uppercase tracking-wider text-stone-700 text-[11px]">Peak Shelf Life</th>
                                    <th className="px-4 py-3 font-bold uppercase tracking-wider text-stone-700 text-[11px]">Best Container</th>
                                    <th className="px-4 py-3 font-bold uppercase tracking-wider text-stone-700 text-[11px]">Monsoon Tip</th>
                                    <th className="px-4 py-3 font-bold uppercase tracking-wider text-stone-700 text-[11px]">Crunch Revival</th>
                                </tr>
                            </thead>
                            <tbody>
                                {STORAGE_TABLE.map((row) => (
                                    <tr key={row.category} className="border-b border-stone-200 last:border-b-0">
                                        <td className="px-4 py-3.5 font-semibold text-red-700">
                                            <Link href={row.href} className="hover:underline">
                                                {row.category}
                                            </Link>
                                        </td>
                                        <td className="px-4 py-3.5 text-stone-800">{row.shelfLife}</td>
                                        <td className="px-4 py-3.5 text-stone-700">{row.container}</td>
                                        <td className="px-4 py-3.5 text-stone-700">{row.humidityTip}</td>
                                        <td className="px-4 py-3.5 text-stone-700">{row.revival}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Container>
            </section>

            <section className="py-14 lg:py-20">
                <Container size="md">
                    <h2 className="text-xl sm:text-2xl font-bold font-display text-stone-900 mb-6">
                        Storage FAQ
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

                    <div className="mt-10 pt-6 border-t border-stone-200 flex flex-wrap gap-6 text-xs font-semibold text-red-700 font-body">
                        <Link href="/faq" className="hover:text-red-800 transition-colors duration-150">
                            Full FAQ →
                        </Link>
                        <Link href="/guides/palm-oil-free-south-indian-snacks" className="hover:text-red-800 transition-colors duration-150">
                            Palm-Oil-Free Snacks Guide →
                        </Link>
                        <Link href="/same-day-delivery-bangalore" className="hover:text-red-800 transition-colors duration-150">
                            Same-Day Bengaluru Delivery →
                        </Link>
                    </div>
                </Container>
            </section>
        </div>
    );
}
