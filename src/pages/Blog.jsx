import { useState } from 'react'
import PageHeader from '../components/ui/PageHeader.jsx'
import BlogCard from '../components/blog/BlogCard.jsx'
import CtaBanner from '../components/home/CtaBanner.jsx'
import { blogPosts } from '../data/dummyData.js'

const categories = ['All', ...new Set(blogPosts.map((p) => p.category))]

export default function Blog() {
  const [active, setActive] = useState('All')

  const visible = active === 'All' ? blogPosts : blogPosts.filter((p) => p.category === active)

  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title="Notes on coffee, brewing, and sourcing."
        description="Short reads from our roasters and baristas — brewing guides, farm visits, and the occasional opinion about milk."
      />

      <section className="container-shell pb-24">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                active === cat
                  ? 'border-gold-500 bg-gold-500 text-espresso-950'
                  : 'border-cream-200/15 text-cream-200/75 hover:border-gold-500/50 hover:text-gold-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post, i) => (
            <BlogCard key={post.id} post={post} delay={Math.min(i * 0.06, 0.3)} />
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
