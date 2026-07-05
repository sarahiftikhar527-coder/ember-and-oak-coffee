import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'

export default function GalleryGrid({ images }) {
  const [active, setActive] = useState(null)

  return (
    <>
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {images.map((img, i) => (
          <Reveal key={img.id} delay={Math.min(i * 0.05, 0.3)} className="break-inside-avoid">
            <button
              onClick={() => setActive(img)}
              className="group block w-full overflow-hidden rounded-2xl border border-cream-200/10"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  img.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
                }`}
              />
            </button>
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-espresso-950/92 p-6 backdrop-blur-sm"
            onClick={() => setActive(null)}
          >
            <motion.img
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              src={active.src}
              alt={active.alt}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <button
              onClick={() => setActive(null)}
              aria-label="Close image"
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-cream-200/20 text-cream-100 hover:border-gold-500/50 hover:text-gold-400"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
