import { ArrowUpRight } from 'lucide-react'
import Reveal from '../ui/Reveal.jsx'

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export default function BlogCard({ post, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-cream-200/10 bg-espresso-800/40 transition-colors duration-300 hover:border-gold-500/30">
        <div className="aspect-[16/10] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-gold-500">
            <span>{post.category}</span>
            <span className="text-muted-600">•</span>
            <span className="text-muted-500">{post.readTime} read</span>
          </div>
          <h3 className="mt-3 text-xl leading-snug text-cream-100">{post.title}</h3>
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-400">{post.excerpt}</p>
          <div className="mt-5 flex items-center justify-between border-t border-cream-200/10 pt-4">
            <span className="text-xs text-muted-500">{formatDate(post.date)}</span>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-cream-200/85 transition-colors group-hover:text-gold-400">
              Read <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  )
}
