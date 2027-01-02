import Link from 'next/link';
import { generateSeoMetadata } from '@/lib/seo';
import { ScrollRevealWrapper } from './ScrollRevealWrapper';
import { AnimatedStats } from './AnimatedStats';
import { CuratedVaults } from '@/components/bundles/CuratedVaults';
import { PhysicalPresenceWidget } from '@/components/home/PhysicalPresenceWidget';
import { CraftShowcaseHero } from '@/components/home/CraftShowcaseHero';
import { CraftMarquee } from '@/components/home/CraftMarquee';
import { ScrollManifesto } from '@/components/home/ScrollManifesto';
import { ProductCarousel } from '@/components/products/ProductCarousel';
import { DEMO_PRODUCTS } from '@/lib/mock-products';

export const metadata = generateSeoMetadata({
  title: 'Small-Batch South Indian Craft Snacks',
  description:
    'Cold-pressed, wood-fired, hand-shaped. Artisanal South Indian snacks crafted fresh daily in Bangalore. Zero preservatives, zero compromise.',
  path: '/',
});

const categories = [
  {
    image: '/hero/chips.webp',
    name: 'Chips',
    slug: 'chips',
    tagline: 'Kettle-crisp, cold-pressed',
    count: '10 varieties',
  },
  {
    image: '/hero/special-mixture.webp',
    name: 'Mixtures',
    slug: 'mixtures',
    tagline: 'Hand-blended, small-batch',
    count: '12+ blends',
  },
  {
    image: '/hero/murukku.webp',
    name: 'Murukku',
    slug: 'murukku',
    tagline: 'Hand-pressed, single-origin',
    count: 'Fresh daily',
  },
  {
    image: '/hero/till-ke-laddu.webp',
    name: 'Sweets',
    slug: 'sweets',
    tagline: 'Jaggery-set, wood-fired',
    count: 'Classic treats',
  },
];

const steps = [
  {
    number: '01',
    title: 'Explore the Collection',
    description:
      'Browse 44+ handcrafted varieties — chips, mixtures, murukku, and sweets made fresh every morning.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'We Deliver Same Day',
    description:
      'Your snacks leave our kitchen and reach your door within hours — never a warehouse, always fresh.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Pay When It Arrives',
    description:
      'No online payments. Inspect your order, then pay cash. Our quality speaks before your wallet opens.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
];

const SIGNATURE_SLUGS = [
  'spicy-nendran-chips',
  'benne-butter-murukku',
  'kerala-spicy-mixture',
  'kodubale',
  'coconut-barfi',
  'till-ke-laddu',
];

const signatureProducts = SIGNATURE_SLUGS
  .map((slug) => DEMO_PRODUCTS.find((p) => p.slug === slug))
  .filter((p): p is (typeof DEMO_PRODUCTS)[number] => Boolean(p));

export default function Home() {
  return (
    <ScrollRevealWrapper>
      <div>
        {/* ═══ Hero: Full-Bleed Craft Showcase Slider (Smoothie Slider pattern) ═══ */}
        <CraftShowcaseHero />

        {/* ═══ Continuous Craft Standards Marquee ═══ */}
        <CraftMarquee />

        {/* ═══ Shop by Craft — Photo-Led Editorial Cards ═══ */}
        <section className="border-b border-stone-200 bg-[#FFFBFA] py-16 lg:py-24 reveal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-2 font-body">
                  The Collection
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display tracking-[-0.02em]">
                  Shop by Craft
                </h2>
              </div>
              <Link
                href="/categories"
                className="text-sm font-semibold text-red-600 hover:text-red-700 transition-colors cursor-pointer font-body"
              >
                All categories →
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {categories.map((cat, i) => (
                <Link
                  key={cat.slug}
                  href={`/products?category=${cat.slug}`}
                  id={`cat-${cat.slug}`}
                  className={`card-hover pressable group relative rounded-2xl overflow-hidden bg-stone-900 aspect-[4/5] cursor-pointer reveal reveal-delay-${i + 1}`}
                >
                  <div className="card-media-zoom absolute inset-0">
                    <img
                      src={cat.image}
                      alt={`${cat.name} — ${cat.tagline}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                    <div className="text-[11px] uppercase tracking-[0.16em] text-white/75 font-body mb-1">
                      {cat.count}
                    </div>
                    <div className="text-lg sm:text-xl font-bold font-display leading-tight">
                      {cat.name}
                    </div>
                    <div className="text-xs sm:text-sm text-white/80 font-body mt-0.5">
                      {cat.tagline}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ Signature Classics — Real Product Discovery Carousel ═══ */}
        <section className="py-16 lg:py-24 bg-white border-b border-stone-200 reveal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-2 font-body">
                  Fresh This Morning
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-display tracking-[-0.02em]">
                  Signature Classics
                </h2>
              </div>
              <Link
                href="/products"
                className="text-sm font-semibold text-red-700 hover:text-red-800 transition-colors cursor-pointer font-body"
              >
                Browse all 44+ snacks →
              </Link>
            </div>
            <ProductCarousel products={signatureProducts} label="Signature classic snacks" />
          </div>
        </section>

        {/* ═══ Scroll Manifesto + Anti-Positioning (Orvante pattern) ═══ */}
        <ScrollManifesto />

        {/* ═══ Curated Tasting Vaults (Bundles) ═══ */}
        <CuratedVaults />

        {/* ═══ How It Works ═══ */}
        <section id="how-it-works" className="py-20 lg:py-28 bg-white reveal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3 font-body">
                How It Works
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-stone-900 font-display tracking-[-0.02em]">
                Kitchen to Doorstep
              </h2>
              <p className="mt-3 text-stone-600 max-w-md mx-auto text-lg font-body">
                No warehouses. No middlemen. Three steps from our kitchen to your table.
              </p>
              <Link
                href="/same-day-delivery-bangalore"
                className="inline-block mt-3 text-xs font-semibold text-red-700 hover:text-red-800 transition-colors duration-150 font-body"
              >
                Same-day Bangalore delivery details →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {steps.map((item, index) => (
                <div key={item.number} className={`relative text-center reveal reveal-delay-${index + 1}`}>
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-red-50 border border-red-100 mb-6 text-red-600">
                    {item.icon}
                  </div>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-red-600 mb-2 font-body">
                    Step {item.number}
                  </div>
                  <h3 className="text-xl font-semibold text-stone-900 mb-2 font-display">
                    {item.title}
                  </h3>
                  <p className="text-stone-600 leading-relaxed font-body max-w-xs mx-auto">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ Why Bangalore Trusts BLR Snacks (Warm Cream Contrast Band) ═══ */}
        <section className="py-20 lg:py-28 bg-stone-50 border-y border-stone-200 reveal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-3 font-body">
                  Proven Craft
                </p>
                <h2 className="text-3xl md:text-4xl font-bold text-stone-900 leading-tight font-display tracking-[-0.02em]">
                  Why Bangalore
                  <br />
                  <span className="text-red-600">Trusts BLR Snacks</span>
                </h2>
                <p className="mt-5 text-stone-600 leading-relaxed text-lg font-body">
                  We don&rsquo;t sell snacks — we preserve a craft. Every murukku is hand-pressed.
                  Every chip is fried in cold-pressed groundnut oil. Every batch is made
                  fresh that morning. No factory lines, no shortcuts, no compromise.
                </p>
                <AnimatedStats />
              </div>

              <div className="relative reveal reveal-delay-2">
                <div className="bg-white rounded-3xl p-7 sm:p-9 border border-stone-200 shadow-sm">
                  <div className="space-y-6">
                    {[
                      { title: 'Cold-Pressed Oil', desc: '100% groundnut oil, stone-ground daily' },
                      { title: 'Hand-Shaped', desc: 'Every murukku pressed by hand, never extruded' },
                      { title: 'Wood-Fired', desc: 'Traditional small-batch process, never factory' },
                      { title: 'Same-Day Fresh', desc: 'Kitchen to your door within hours' },
                    ].map((item, idx) => (
                      <div
                        key={item.title}
                        className="flex items-start gap-4 pb-5 border-b border-stone-100 last:border-b-0 last:pb-0"
                      >
                        <span className="text-xs font-bold tabular-nums text-red-600 mt-1 font-body">
                          0{idx + 1}
                        </span>
                        <div>
                          <div className="font-semibold text-stone-900 font-body">{item.title}</div>
                          <div className="text-sm text-stone-500 font-body mt-0.5">{item.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ Physical Presence & Reviews ═══ */}
        <PhysicalPresenceWidget />

        {/* ═══ Freshness Guarantee Banner ═══ */}
        <section className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-emerald-900 py-12 reveal">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
              <div className="w-16 h-16 shrink-0 flex items-center justify-center bg-emerald-700/50 rounded-2xl border border-emerald-600/30">
                <svg className="w-8 h-8 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>
              </div>
              <div className="text-center md:text-left flex-1">
                <h3 className="text-xl font-bold text-white font-display mb-1">
                  30-Day Crispness Guarantee
                </h3>
                <p className="text-emerald-200/80 font-body">
                  Lost its crunch? Crushed in transit? We replace it — no questions, no fine print.
                  Just WhatsApp us a photo.
                </p>
              </div>
              <Link
                href="/products"
                className="pressable shrink-0 px-6 py-3 bg-white text-emerald-800 font-semibold rounded-xl hover:bg-emerald-50 transition-colors duration-200 shadow-lg cursor-pointer"
              >
                Shop with Confidence
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ CTA Banner ═══ */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 reveal">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 via-red-600 to-amber-600 px-8 md:px-16 py-14 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-display">
              Ready to Taste the <span className="text-amber-200">Difference</span>?
            </h2>
            <p className="text-white/80 mb-8 max-w-md mx-auto text-lg font-body">
              No preservatives. No palm oil. No shortcuts. Just the snacks
              Bangalore grew up on — made exactly like they should be.
            </p>
            <Link
              href="/products"
              id="cta-shop-btn"
              className="pressable inline-flex items-center px-8 py-4 bg-white text-red-600 font-semibold rounded-xl hover:bg-red-50 transition-colors duration-200 shadow-xl cursor-pointer"
            >
              Explore the Collection
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          </div>
        </section>
      </div>
    </ScrollRevealWrapper>
  );
}
