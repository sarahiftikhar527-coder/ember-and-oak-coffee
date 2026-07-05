import { ArrowUpRight } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'
import Button from '../ui/Button.jsx'

export default function StoryTeaser() {
  return (
    <section className="container-shell py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative order-2 lg:order-1">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-cream-200/10">
            <img
              src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?q=80&w=900&auto=format&fit=crop"
              alt="Barista pulling an espresso shot behind the bar"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden rounded-2xl border border-cream-200/10 bg-espresso-900 p-5 shadow-xl sm:block">
            <p className="font-display text-3xl text-gold-500">12yrs</p>
            <p className="text-xs text-muted-500">roasting experience</p>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <span className="eyebrow">Our story</span>
          <h2 className="mt-3 text-3xl leading-tight sm:text-4xl md:text-5xl">
            Started in a garage, still obsessed with the roast curve.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-400">
            Ember & Oak began in 2014 as a single drum roaster and a folding
            table at the farmers market. Today we roast for our own cafe and
            thirty neighborhood accounts, but the questions we ask about every
            batch haven't changed.
          </p>
          <div className="mt-8">
            <Button to="/about" variant="outline">
              Read Our Full Story <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
