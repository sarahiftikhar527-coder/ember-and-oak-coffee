import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import Button from '../ui/Button.jsx'
import Steam from '../ui/Steam.jsx'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-shell grid min-h-[calc(100vh-5rem)] grid-cols-1 items-center gap-12 py-16 lg:grid-cols-2 lg:py-0">
        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            <MapPin className="h-3.5 w-3.5" /> Riverside District Roastery
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-5 text-5xl leading-[1.05] sm:text-6xl md:text-7xl"
          >
            Coffee, roasted
            <br />
            <span className="italic text-gold-500">slowly</span> and on
            <br />
            purpose.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-muted-400"
          >
            We buy direct from eighteen farms, roast in small batches, and pour
            every cup like it's the only one we're making today.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button to="/menu">
              View Menu <ArrowRight className="h-4 w-4" />
            </Button>
            <Button to="/about" variant="outline">
              Our Story
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg"
        >
          <div className="absolute inset-0 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-gradient-to-br from-gold-500/25 via-rust-500/10 to-transparent blur-2xl" />
          <div className="relative h-full w-full overflow-hidden rounded-[3rem] border border-cream-200/10 shadow-2xl shadow-black/40">
            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000&auto=format&fit=crop"
              alt="Latte art in a ceramic cup on a wooden table"
              className="h-full w-full object-cover"
            />
          </div>
          <Steam className="absolute -top-8 left-1/2 -translate-x-1/2 text-cream-100" size={56} />
        </motion.div>
      </div>

      <div className="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-rust-500/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-gold-500/10 blur-[100px]" />
    </section>
  )
}
