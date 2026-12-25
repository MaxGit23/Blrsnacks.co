const ITEMS = [
  'Cold-Pressed Groundnut Oil',
  'Wood-Fired Small Batches',
  'Hand-Shaped Daily',
  'Zero Palm Oil',
  'No Artificial Colours',
  'Same-Day Bangalore Delivery',
  '30-Day Crispness Guarantee',
];

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {ITEMS.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-300 whitespace-nowrap font-body"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" aria-hidden="true" />
          {item}
        </span>
      ))}
    </div>
  );
}

/**
 * Continuous craft marquee strip (marketing surface only).
 * Pure CSS GPU translateX, pauses on hover, freezes under reduced motion.
 */
export function CraftMarquee() {
  return (
    <div
      role="region"
      aria-label="Our craft standards"
      className="marquee-shell w-full overflow-hidden bg-[#14110F] border-y border-white/10 py-3.5 select-none"
    >
      <div className="marquee-track flex w-max">
        <MarqueeTrack />
        <MarqueeTrack hidden />
      </div>
    </div>
  );
}
