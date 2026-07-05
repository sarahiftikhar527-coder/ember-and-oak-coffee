export default function Tag({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-gold-500/30 bg-gold-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-gold-400">
      {children}
    </span>
  )
}
