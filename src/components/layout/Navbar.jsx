import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Coffee } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const linkClass = ({ isActive }) =>
    `relative py-2 text-sm font-medium tracking-wide transition-colors ${
      isActive ? 'text-gold-400' : 'text-cream-200/80 hover:text-cream-100'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-espresso-900/90 shadow-lg shadow-black/20 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="container-shell flex h-20 items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2 text-cream-100" onClick={() => setOpen(false)}>
          <Coffee className="h-6 w-6 text-gold-500" strokeWidth={1.75} />
          <span className="font-display text-lg tracking-wide">Ember &amp; Oak</span>
        </NavLink>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:block">
          <NavLink to="/contact" className="btn-primary !py-2.5 !px-5 text-xs">
            Order Ahead
          </NavLink>
        </div>

        <button
          className="inline-flex items-center justify-center rounded-full p-2 text-cream-100 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-cream-200/10 bg-espresso-900/98 backdrop-blur-md md:hidden"
          >
            <div className="container-shell flex flex-col gap-1 py-4">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 text-base font-medium ${
                      isActive ? 'bg-gold-500/10 text-gold-400' : 'text-cream-200/85'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <NavLink to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2 justify-center">
                Order Ahead
              </NavLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
