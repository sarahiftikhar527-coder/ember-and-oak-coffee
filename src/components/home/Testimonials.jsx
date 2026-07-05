import { Quote } from 'lucide-react'
import { testimonials } from '../../data/dummyData.js'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'

export default function Testimonials() {
  return (
    <section className="container-shell py-24">
      <SectionHeading eyebrow="Word on the street" title="What regulars say" align="center" />

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.id} delay={i * 0.1}>
            <div className="flex h-full flex-col rounded-2xl border border-cream-200/10 bg-espresso-800/40 p-7">
              <Quote className="h-6 w-6 text-gold-500/70" />
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-cream-200/90">"{t.quote}"</p>
              <div className="mt-6 border-t border-cream-200/10 pt-4">
                <p className="text-sm font-semibold text-cream-100">{t.name}</p>
                <p className="text-xs text-muted-500">{t.role}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
