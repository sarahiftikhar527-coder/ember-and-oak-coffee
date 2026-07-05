import PageHeader from '../components/ui/PageHeader.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import StatsStrip from '../components/home/StatsStrip.jsx'
import CtaBanner from '../components/home/CtaBanner.jsx'
import { teamMembers } from '../data/dummyData.js'

const values = [
  {
    title: 'Traceable sourcing',
    text: 'Every bag lists farm, altitude, and process. If we can\'t trace it, we don\'t buy it.',
  },
  {
    title: 'Roasted to taste, not to spec',
    text: 'We chase flavor over darkness. Every batch gets cupped before it leaves the roastery.',
  },
  {
    title: 'People over throughput',
    text: 'Fair pricing for farmers, fair wages for staff. Slower growth, better coffee.',
  },
]

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A decade of chasing the perfect roast curve."
        description="Ember & Oak is a small-batch roastery and neighborhood cafe built around one idea: coffee tastes better when you can trace every step of how it got to your cup."
      />

      <section className="container-shell grid grid-cols-1 items-center gap-12 pb-24 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <p className="text-base leading-relaxed text-cream-200/85">
            We started in 2014 with a two-kilo drum roaster in a garage and a
            table at the Saturday farmers market. The first year was mostly
            mistakes — scorched batches, inconsistent grinds, a lot of coffee
            poured down the drain. But the questions we were asking felt
            right, and neighbors kept coming back.
          </p>
          <p className="mt-4 text-base leading-relaxed text-cream-200/85">
            Today we roast every lot in-house, buy direct from eighteen farms
            across four countries, and run a cafe where the person pulling
            your shot probably helped taste-test the roast profile that
            morning. We're bigger than we were, but the goal hasn't moved: the
            best possible cup, and an honest account of where it came from.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="order-1 lg:order-2">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-cream-200/10">
            <img
              src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop"
              alt="Cozy corner of the Ember and Oak cafe"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </section>

      <StatsStrip />

      <section className="container-shell py-24">
        <SectionHeading eyebrow="What we stand for" title="The principles behind every cup" align="center" />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-cream-200/10 bg-espresso-800/40 p-7">
                <span className="font-mono text-xs text-gold-500">0{i + 1}</span>
                <h3 className="mt-3 text-xl text-cream-100">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-400">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-shell py-24">
        <SectionHeading eyebrow="The team" title="The people behind the bar" align="center" />
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {teamMembers.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.1} className="text-center">
              <div className="mx-auto aspect-square w-40 overflow-hidden rounded-full border border-cream-200/10 sm:w-48">
                <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-5 text-lg text-cream-100">{p.name}</h3>
              <p className="text-sm text-gold-500">{p.role}</p>
              <p className="mt-2 text-sm text-muted-400">{p.bio}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
