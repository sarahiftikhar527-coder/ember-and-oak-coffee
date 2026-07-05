import { stats } from '../../data/dummyData.js'
import Reveal from '../ui/Reveal.jsx'

export default function StatsStrip() {
  return (
    <section className="border-y border-cream-200/10 bg-espresso-800/30">
      <div className="container-shell grid grid-cols-2 gap-8 py-14 sm:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.08} className="text-center sm:text-left">
            <p className="font-display text-4xl text-gold-500 sm:text-5xl">{s.value}</p>
            <p className="mt-2 text-sm text-muted-400">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
