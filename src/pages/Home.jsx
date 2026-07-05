import Hero from '../components/home/Hero.jsx'
import MarqueeStrip from '../components/home/MarqueeStrip.jsx'
import FeaturedMenu from '../components/home/FeaturedMenu.jsx'
import StoryTeaser from '../components/home/StoryTeaser.jsx'
import StatsStrip from '../components/home/StatsStrip.jsx'
import Testimonials from '../components/home/Testimonials.jsx'
import CtaBanner from '../components/home/CtaBanner.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeStrip />
      <FeaturedMenu />
      <StoryTeaser />
      <StatsStrip />
      <Testimonials />
      <CtaBanner />
    </>
  )
}
