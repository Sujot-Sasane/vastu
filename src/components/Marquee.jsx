import { servicePages } from '../data/servicePages'

// Slow-scrolling strip of the service areas. Pure CSS; stops for reduced motion.
export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-gold-500/40 bg-brown-900 py-4" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-12 whitespace-nowrap">
        {[...servicePages, ...servicePages].map((s, i) => (
          <span key={i} className="flex items-center gap-12 font-serif text-lg italic text-gold-300">
            {s.name}
            <span className="not-italic text-gold-500">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
