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
    title: 'FAQ — Ordering, COD, Ingredients, Allergens & Storage',
    description:
        'Answers about BLR Snacks in Bengaluru: same-day delivery, Cash on Delivery, cold-pressed oils, allergens, shelf life, monsoon storage, gift boxes, and our 30-day crispness guarantee.',
    path: '/faq',
});

const QUICK_FACTS = [
    { label: 'Brand & Heritage', value: 'BLR Snacks — ESTD 1999 (25+ years in Bengaluru)' },
    { label: 'Kitchen Locality', value: 'Kammanahalli, Bengaluru, Karnataka, India' },
    { label: 'Catalog Size', value: '44 handcrafted snacks across Chips, Mixtures, Murukku & Sweets' },
    { label: 'Cooking Mediums', value: 'Cold-pressed coconut oil (banana chips), cold-pressed groundnut oil (savouries), pure cow ghee (traditional sweets)' },
    { label: 'Excluded Ingredients', value: 'Zero palm oil, zero artificial colours, zero chemical preservatives' },
    { label: 'Payment Method', value: 'Cash on Delivery (COD) — inspect sealed packs before paying' },
    { label: 'Delivery & Shipping', value: 'Same-day delivery in Bengaluru (call 8892981500 for slot); free express shipping over ₹750' },
    { label: 'Guarantee', value: '30-Day Crispness Guarantee — replacement if crunch is lost or pack arrives damaged' },
    { label: 'Direct Contact', value: '8892981500 · shivagst2307@gmail.com' },
];

const FAQS = [
    {
        question: 'How do I order snacks from BLR Snacks in Bengaluru?',
        answer:
            'Browse our 44 handcrafted snacks online to check pack sizes, ingredients, and prices, then call 8892981500 to confirm today’s fresh batch availability and delivery slot for your street in Bengaluru.',
    },
    {
        question: 'Do you offer Cash on Delivery (COD)?',
        answer:
            'Yes. All orders are Cash on Delivery (COD). You can inspect your sealed snack packs at the door before paying cash. Free express shipping applies across Bengaluru on orders over ₹750.',
    },
    {
        question: 'Are BLR Snacks made without palm oil, preservatives, or artificial colours?',
        answer:
            'Yes. We fry banana chips in cold-pressed coconut oil, prepare mixtures and murukku in cold-pressed groundnut oil, and use pure cow ghee for traditional sweets — with zero palm oil, zero artificial colours, and zero chemical preservatives.',
    },
    {
        question: 'What allergens should I know about?',
        answer:
            'Individual items may contain peanuts/groundnuts, milk/dairy (butter, ghee, milk biscuits), tree nuts (cashews), sesame (till ke laddu, bakarwadi), or wheat/gluten (cookies, biscuits, rusks, bakarwadi). All products are prepared in a traditional shared kitchen handling these ingredients, so please check each product’s spec table or call 8892981500 before ordering for severe allergies.',
    },
    {
        question: 'What is the shelf life of BLR Snacks?',
        answer:
            'Chips and mixtures hold peak crispness for 30 days from preparation, murukku holds peak crispness for 25 days, and traditional sweets are best consumed fresh within 20 days when stored airtight away from moisture.',
    },
    {
        question: 'How do I keep snacks crisp during Bengaluru humidity and monsoon?',
        answer:
            'Transfer opened packs into an airtight metal tin or glass jar with a tight gasket, keep them away from kitchen steam, and never refrigerate them. If humidity softens murukku or chips, toast lightly in a warm dry pan or 100°C oven for 2 minutes to restore snap.',
    },
    {
        question: 'Which gift boxes combine Karnataka and Kerala flavours?',
        answer:
            'The Bangalore Heritage Box combines Benne Butter Murukku, Congress Kadlekai, Kodubale, Ribbon Mixture, Classic Banana Chips, and Coconut Barfi. For festive gifting, the Grand Festive Connoisseur Trunk includes 8 handcrafted sweets and savouries packed in rigid gift boxes.',
    },
    {
        question: 'What does the 30-Day Crispness Guarantee cover?',
        answer:
            'If a pack loses its characteristic crunch or arrives damaged in transit, send us a photo and we dispatch a fresh replacement immediately.',
    },
];

export default function FaqPage() {
    const breadcrumbLd = buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'FAQ', path: '/faq' },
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
                        <span className="text-stone-200">FAQ</span>
                    </nav>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-400 mb-3 font-body">
                        Quick Answers · ESTD 1999
                    </p>
                    <h1 className="text-3xl sm:text-5xl font-bold font-display leading-[1.08] tracking-[-0.02em] max-w-3xl">
                        Frequently Asked Questions
                    </h1>
                    <p className="mt-4 text-base text-stone-300 leading-relaxed max-w-2xl font-body">
                        Plain facts about ordering, Bengaluru same-day Cash on Delivery, cold-pressed oils, allergens, storage, shelf life, and gift boxes.
                    </p>
                </Container>
            </section>

            <section className="py-14 lg:py-20 border-b border-stone-200 bg-white">
                <Container size="md">
                    <h2 className="text-xl sm:text-2xl font-bold font-display text-stone-900 mb-5">
                        BLR Snacks at a Glance
                    </h2>
                    <div className="overflow-x-auto rounded-2xl border border-stone-200">
                        <table className="w-full text-left text-sm font-body border-collapse">
                            <tbody>
                                {QUICK_FACTS.map((row) => (
                                    <tr key={row.label} className="border-b border-stone-200 last:border-b-0">
                                        <th scope="row" className="w-1/3 bg-stone-50 px-4 py-3 text-xs font-bold uppercase tracking-wider text-stone-700 align-top">
                                            {row.label}
                                        </th>
                                        <td className="px-4 py-3 text-stone-800 bg-white align-top">
                                            {row.value}
                                        </td>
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
                        Common Questions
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

                    <div className="mt-10 pt-6 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold font-body text-red-700">
                        <Link href="/same-day-delivery-bangalore" className="hover:text-red-800 transition-colors duration-150">
                            Same-Day Bengaluru Delivery →
                        </Link>
                        <Link href="/guides/monsoon-storage-and-crispness" className="hover:text-red-800 transition-colors duration-150">
                            Bengaluru Humidity Storage Guide →
                        </Link>
                        <Link href="/guides/palm-oil-free-south-indian-snacks" className="hover:text-red-800 transition-colors duration-150">
                            Palm-Oil-Free Snacks Guide →
                        </Link>
                        <Link href="/gift-boxes" className="hover:text-red-800 transition-colors duration-150">
                            Gift Boxes &amp; Festive Trunks →
                        </Link>
                    </div>

                    <div className="mt-8 rounded-2xl border border-stone-200 bg-[#14110F] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <h3 className="text-lg font-bold font-display">Still have a question?</h3>
                            <p className="text-xs text-stone-300 font-body mt-1">
                                Call our Kammanahalli kitchen directly to verify batch availability, allergens, or bulk festive lead time.
                            </p>
                        </div>
                        <a
                            href={`tel:${BUSINESS_INFO.displayPhone}`}
                            className="pressable shrink-0 inline-flex items-center px-5 py-2.5 rounded-full bg-red-700 hover:bg-red-800 text-white text-xs font-semibold transition-colors duration-150 font-body"
                        >
                            Call {BUSINESS_INFO.displayPhone}
                        </a>
                    </div>
                </Container>
            </section>
        </div>
    );
}
