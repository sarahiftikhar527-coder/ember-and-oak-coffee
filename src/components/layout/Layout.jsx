import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import useScrollToTop from '../../hooks/useScrollToTop.js'

export default function Layout() {
  useScrollToTop()

  return (
    <div className="relative flex min-h-screen flex-col">
      <div className="grain-overlay" />
      <Navbar />
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
