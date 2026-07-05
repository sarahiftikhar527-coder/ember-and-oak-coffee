import { motion } from 'framer-motion'

// Reusable scroll-triggered reveal wrapper. Keeps animation timing consistent site-wide.
export default function Reveal({ children, className = '', delay = 0, y = 24, as = 'div' }) {
  const Comp = motion[as] || motion.div

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Comp>
  )
}
