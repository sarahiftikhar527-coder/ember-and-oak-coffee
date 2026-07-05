// Signature motif: rising steam wisps used across the site (hero, dividers, cup icon).
export default function Steam({ className = '', size = 40 }) {
  return (
    <svg
      viewBox="0 0 40 60"
      width={size}
      height={size * 1.5}
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 55C12 55 6 47 12 40C18 33 12 25 12 25"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        className="animate-steam1 origin-bottom text-cream-200/40"
      />
      <path
        d="M20 55C20 55 14 45 20 38C26 31 20 20 20 20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        className="animate-steam2 origin-bottom text-cream-200/50"
      />
      <path
        d="M28 55C28 55 22 47 28 40C34 33 28 25 28 25"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        className="animate-steam3 origin-bottom text-cream-200/40"
      />
    </svg>
  )
}
