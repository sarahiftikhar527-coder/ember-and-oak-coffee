import PageHeader from '../components/ui/PageHeader.jsx'
import GalleryGrid from '../components/gallery/GalleryGrid.jsx'
import CtaBanner from '../components/home/CtaBanner.jsx'
import { galleryImages } from '../data/dummyData.js'

export default function Gallery() {
  return (
    <>
      <PageHeader
        eyebrow="Gallery"
        title="A look inside the roastery and cafe."
        description="From green bean deliveries to latte art on the bar — a few frames from a normal week at Ember & Oak."
      />

      <section className="container-shell pb-24">
        <GalleryGrid images={galleryImages} />
      </section>

      <CtaBanner />
    </>
  )
}
