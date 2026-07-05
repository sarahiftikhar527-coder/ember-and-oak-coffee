import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader.jsx'
import ContactForm from '../components/contact/ContactForm.jsx'
import FaqAccordion from '../components/contact/FaqAccordion.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { locationInfo } from '../data/dummyData.js'

const infoCards = [
  { icon: MapPin, label: 'Address', value: locationInfo.address },
  { icon: Phone, label: 'Phone', value: locationInfo.phone },
  { icon: Mail, label: 'Email', value: locationInfo.email },
]

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="We'd love to hear from you."
        description="Questions about wholesale, private events, or just want to tell us about your visit — the form below reaches our team directly."
      />

      <section className="container-shell grid grid-cols-1 gap-12 pb-24 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <div className="space-y-4">
            {infoCards.map((c) => (
              <div
                key={c.label}
                className="flex items-start gap-4 rounded-2xl border border-cream-200/10 bg-espresso-800/40 p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/10 text-gold-500">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-500">{c.label}</p>
                  <p className="mt-1 text-sm text-cream-200/90">{c.value}</p>
                </div>
              </div>
            ))}

            <div className="flex items-start gap-4 rounded-2xl border border-cream-200/10 bg-espresso-800/40 p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-500/10 text-gold-500">
                <Clock className="h-5 w-5" />
              </div>
              <div className="w-full">
                <p className="text-xs uppercase tracking-wide text-muted-500">Hours</p>
                <ul className="mt-1.5 space-y-1">
                  {locationInfo.hours.map((h) => (
                    <li key={h.day} className="flex justify-between text-sm text-cream-200/90">
                      <span>{h.day}</span>
                      <span className="text-muted-400">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-cream-200/10">
              <img
                src="https://images.unsplash.com/photo-1442550528053-c431ecb55509?q=80&w=900&auto=format&fit=crop"
                alt="Map placeholder showing the cafe neighborhood"
                className="h-full w-full object-cover grayscale"
              />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-cream-200/10 bg-espresso-800/40 p-7 sm:p-9">
            <h2 className="text-2xl text-cream-100">Send us a message</h2>
            <p className="mt-2 text-sm text-muted-400">
              Fields marked required help us route your message faster.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-shell pb-24">
        <SectionHeading eyebrow="Good to know" title="Frequently asked questions" align="center" />
        <div className="mx-auto mt-12 max-w-2xl">
          <FaqAccordion />
        </div>
      </section>
    </>
  )
}
