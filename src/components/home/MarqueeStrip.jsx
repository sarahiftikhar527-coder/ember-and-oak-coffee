const items = [
  'Single-Origin', 'Direct Trade', 'Small-Batch Roasted', 'Since 2014',
  'Fresh Daily', 'No Compromise',
]

export default function MarqueeStrip() {
  const loop = [...items, ...items]

  return (
    <div className="overflow-hidden border-y border-cream-200/10 bg-espresso-800/60 py-4">
      <div className="flex w-max animate-marquee gap-10">
        {loop.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-mono text-xs uppercase tracking-[0.25em] text-muted-500"
          >
            {item}
            <span className="text-gold-500">•</span>
          </span>
        ))}
      </div>
    </div>
  )
}
