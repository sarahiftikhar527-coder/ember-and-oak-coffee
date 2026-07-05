import { ArrowRight } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import Steam from '../ui/Steam.jsx'

export default function CtaBanner() {
  return (
    <section className="container-shell pb-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-gold-500/20 bg-gradient-to-br from-espresso-800 to-espresso-950 px-8 py-16 text-center sm:px-16">
          <Steam className="absolute left-1/2 top-4 -translate-x-1/2 text-gold-500/40" size={48} />
          <h2 className="mt-10 text-3xl sm:text-4xl md:text-5xl">
            Stop by for your <span className="italic text-gold-500">first cup.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-400">
            Open seven days a week in the Riverside District. First-timers get a free tasting flight on request.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button to="/contact">
              Get Directions <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/menu" variant="outline">
              Browse Menu
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
