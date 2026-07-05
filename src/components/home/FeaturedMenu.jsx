import { ArrowUpRight } from 'lucide-react'
import { menuItems } from '../../data/dummyData.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'

const featured = menuItems.filter((i) => i.tags.includes('signature') || i.tags.includes('fan favorite')).slice(0, 4)

export default function FeaturedMenu() {
  return (
    <section className="container-shell py-24">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading eyebrow="On the bar" title="Crowd favorites" />
        <Button to="/menu" variant="outline" className="shrink-0">
          Full Menu <ArrowUpRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {featured.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.08}>
            <div className="group flex items-start justify-between gap-4 rounded-2xl border border-cream-200/10 bg-espresso-800/40 p-6 transition-colors duration-300 hover:border-gold-500/30 hover:bg-espresso-800/70">
              <div>
                <h3 className="text-xl text-cream-100">{item.name}</h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-400">{item.desc}</p>
              </div>
              <span className="shrink-0 font-mono text-lg text-gold-500">${item.price.toFixed(2)}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
