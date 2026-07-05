import Reveal from '../ui/Reveal.jsx'

export default function MenuItemCard({ item, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <div className="group flex items-start justify-between gap-4 border-b border-dashed border-cream-200/15 py-5">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-lg text-cream-100 sm:text-xl">{item.name}</h3>
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gold-500/30 bg-gold-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-gold-400"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-400">{item.desc}</p>
        </div>
        <span className="shrink-0 whitespace-nowrap font-mono text-lg text-gold-500">
          ${item.price.toFixed(2)}
        </span>
      </div>
    </Reveal>
  )
}
