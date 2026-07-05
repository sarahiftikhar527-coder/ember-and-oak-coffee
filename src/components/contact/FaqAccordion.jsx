import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../../data/dummyData.js'

export default function FaqAccordion() {
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null)

  return (
    <div className="divide-y divide-cream-200/10 border-y border-cream-200/10">
      {faqs.map((f) => {
        const open = openId === f.id
        return (
          <div key={f.id}>
            <button
              onClick={() => setOpenId(open ? null : f.id)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              aria-expanded={open}
            >
              <span className="text-base text-cream-100 sm:text-lg">{f.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-gold-500 transition-transform duration-300 ${
                  open ? 'rotate-180' : ''
                }`}
              />
            </button>
            <div
              className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
                open ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-xl text-sm leading-relaxed text-muted-400">{f.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
