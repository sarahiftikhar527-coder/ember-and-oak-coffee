import Button from '../components/ui/Button.jsx'
import Steam from '../components/ui/Steam.jsx'

export default function NotFound() {
  return (
    <section className="container-shell flex min-h-[70vh] flex-col items-center justify-center text-center">
      <Steam className="text-gold-500/60" size={48} />
      <p className="mt-4 font-display text-7xl text-gold-500 sm:text-8xl">404</p>
      <h1 className="mt-4 text-2xl text-cream-100 sm:text-3xl">This cup ran empty.</h1>
      <p className="mt-3 max-w-sm text-muted-400">
        The page you're looking for doesn't exist, or has been moved.
      </p>
      <Button to="/" className="mt-8">
        Back to Home
      </Button>
    </section>
  )
}
