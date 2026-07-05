import { NavLink } from 'react-router-dom'
import { Coffee, Instagram, Facebook, Twitter } from 'lucide-react'
import { locationInfo } from '../../data/dummyData.js'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-cream-200/10 bg-espresso-950">
      <div className="container-shell grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 text-cream-100">
            <Coffee className="h-6 w-6 text-gold-500" strokeWidth={1.75} />
            <span className="font-display text-lg">Ember &amp; Oak</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-400">
            Small-batch roastery and neighborhood cafe, pouring slow-roasted, single-origin coffee since 2014.
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-200/15 text-cream-200/70 transition-colors hover:border-gold-500/50 hover:text-gold-400"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-500">Explore</h3>
          <ul className="mt-4 space-y-2.5">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} className="text-sm text-cream-200/80 transition-colors hover:text-gold-400">
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-500">Visit</h3>
          <p className="mt-4 text-sm leading-relaxed text-cream-200/80">{locationInfo.address}</p>
          <p className="mt-2 text-sm text-cream-200/80">{locationInfo.phone}</p>
          <p className="mt-1 text-sm text-cream-200/80">{locationInfo.email}</p>
        </div>

        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-500">Hours</h3>
          <ul className="mt-4 space-y-2.5">
            {locationInfo.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-4 text-sm text-cream-200/80">
                <span>{h.day}</span>
                <span className="text-muted-400">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream-200/10 py-6">
        <div className="container-shell flex flex-col items-center justify-between gap-3 text-xs text-muted-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Ember &amp; Oak Coffee Roasters. All rights reserved.</p>
          <p>Built with care, one roast at a time.</p>
        </div>
      </div>
    </footer>
  )
}
