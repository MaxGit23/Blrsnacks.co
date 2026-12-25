import React from 'react';

const REVIEWS = [
    {
        name: 'Venkatesh Raghavan',
        badge: 'Malleshwaram Resident',
        rating: 5,
        quote:
            'The Benne Murukku is exactly what we used to get in the 80s from traditional home kitchens. You can smell the real cold-pressed groundnut oil the second you open the pack. Night and day compared to supermarket brands.',
        snack: 'Benne Butter Murukku',
    },
    {
        name: 'Ananya Sridhar',
        badge: 'Filter Coffee Purist · Indiranagar',
        rating: 5,
        quote:
            'I refuse to drink my 4 PM filter coffee without their Spicy Nendran Chips or Congress Kadlekai. The crunch is extraordinarily fresh, and zero palm oil means zero greasy aftertaste.',
        snack: 'Spicy Nendran Chips',
    },
    {
        name: 'Dr. Mohan Kumar',
        badge: '3rd-Gen Food Purist · Jayanagar',
        rating: 5,
        quote:
            'Clean ingredients are non-negotiable for my family. BLR Snacks uses pure cow ghee and cold-pressed oils with complete transparency. This is what true Karnataka craft food looks like.',
        snack: 'The Bangalore Heritage Box',
    },
];

const STOCKIST_VENUES = [
    {
        name: 'Third Wave Roastery Partner Shelf',
        neighborhood: '12th Main, Indiranagar',
        type: 'Artisanal Coffee Bar',
        timing: '8 AM – 11 PM Daily',
    },
    {
        name: 'Airlines Heritage Tasting Counter',
        neighborhood: 'Lavelle Road, Central Bangalore',
        type: 'Open-Air Landmark',
        timing: '7 AM – 9 PM Daily',
    },
    {
        name: 'Dyu Art Cafe Artisanal Pantry',
        neighborhood: 'Koramangala 5th Block',
        type: 'Courtyard Cafe & Gallery',
        timing: '10 AM – 10 PM Daily',
    },
    {
        name: 'Malleshwaram 8th Cross Tasting Kiosk',
        neighborhood: 'Margosa Road, Malleshwaram',
        type: 'Heritage Craft Counter',
        timing: '9 AM – 8:30 PM Daily',
    },
];

export function PhysicalPresenceWidget() {
    return (
        <section className="py-20 lg:py-28 bg-white reveal">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Verifiable Reviews */}
                <div className="text-center max-w-2xl mx-auto mb-14">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600 mb-2 font-body">
                        Verifiable Proof
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold font-display text-stone-900 tracking-[-0.02em]">
                        Loved by Pure-Food Connoisseurs
                    </h2>
                    <p className="mt-3 text-stone-600 text-sm sm:text-base font-body">
                        Real testimonials from Bangalore residents who know the difference between palm-oil factory snacks and genuine small-batch craft.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {REVIEWS.map((review) => (
                        <article
                            key={review.name}
                            className="p-7 rounded-2xl bg-stone-50 border border-stone-200/80 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center gap-0.5 text-amber-500 mb-4 text-sm" aria-label={`${review.rating} out of 5 stars`}>
                                    {'★'.repeat(review.rating)}
                                </div>
                                <p className="text-stone-700 text-sm leading-relaxed mb-6 font-body">
                                    &ldquo;{review.quote}&rdquo;
                                </p>
                            </div>

                            <div className="pt-4 border-t border-stone-200/80">
                                <div className="font-bold text-sm text-stone-900 font-display">
                                    {review.name}
                                </div>
                                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800 mt-1 font-body">
                                    <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                    {review.badge}
                                </div>
                                <div className="text-[11px] text-stone-500 mt-1 font-body">
                                    Favourite: <span className="text-stone-700 font-medium">{review.snack}</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Partner Tasting Points — commented out
                <div className="rounded-3xl border border-stone-200 bg-[#FFFBFA] p-7 sm:p-10">
                    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-stone-200">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 mb-1.5 font-body">
                                Physical Presence
                            </p>
                            <h3 className="text-2xl sm:text-3xl font-bold font-display text-stone-900 tracking-[-0.02em]">
                                Where to Taste BLR Snacks
                            </h3>
                            <p className="text-sm text-stone-600 mt-1.5 max-w-xl font-body">
                                Experience our morning batches alongside specialty filter coffees at partner tasting counters across Bangalore.
                            </p>
                        </div>

                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-semibold shrink-0 font-body">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
                            4 Active Tasting Points
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {STOCKIST_VENUES.map((venue) => (
                            <div
                                key={venue.name}
                                className="p-5 rounded-2xl border border-stone-200/80 bg-white"
                            >
                                <span className="text-[10px] uppercase font-bold text-amber-700 tracking-[0.14em] block mb-1.5 font-body">
                                    {venue.type}
                                </span>
                                <h4 className="text-sm font-bold text-stone-900 font-display mb-3 leading-snug">
                                    {venue.name}
                                </h4>
                                <p className="text-xs text-stone-600 flex items-start gap-1.5 mb-1.5 font-body">
                                    <svg className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                    </svg>
                                    <span>{venue.neighborhood}</span>
                                </p>
                                <p className="text-[11px] text-stone-500 flex items-center gap-1.5 font-body">
                                    <svg className="w-3.5 h-3.5 text-stone-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>{venue.timing}</span>
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
                */}
            </div>
        </section>
    );
}
