import Reveal from './Reveal.jsx'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}) {
  return (
    <Reveal className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <span className="eyebrow mb-3">{eyebrow}</span>}
      <h2 className={`mt-2 text-3xl leading-tight sm:text-4xl md:text-5xl ${light ? 'text-cream-100' : ''}`}>
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted-400 sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  )
}
