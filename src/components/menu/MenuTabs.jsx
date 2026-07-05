export default function MenuTabs({ categories, active, onChange }) {
  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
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
  )
}
