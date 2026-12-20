import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import TiltCard from './TiltCard'
import { IconVastu, IconAstrology, IconAura, IconNumerology, IconBusinessGrowth } from './icons'

const iconMap = {
  vastu: IconVastu,
  astrology: IconAstrology,
  'aura-healing': IconAura,
  numerology: IconNumerology,
  'business-growth': IconBusinessGrowth,
}

export default function ServiceCard({ service, delay = 0 }) {
  const Icon = iconMap[service.icon] ?? IconVastu
  const price = service.fromPrice.startsWith('₹') ? `From ${service.fromPrice}` : service.fromPrice

  return (
    <Reveal delay={delay} className="h-full">
      <TiltCard>
        <Link
          to={`/${service.slug}`}
          className="group flex h-full flex-col gap-4 rounded-md border border-beige-300 bg-ivory-50 p-7 transition-all hover:-translate-y-1 hover:border-gold-500 hover:shadow-lg"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brown-900 text-gold-300">
            <Icon className="h-8 w-8" />
          </span>
          <h3 className="font-serif text-2xl font-bold text-maroon">{service.name}</h3>
          <p className="text-base leading-relaxed text-brown-800">{service.summary}</p>
          <div className="mt-auto flex items-baseline justify-between gap-3 border-t border-beige-300 pt-4">
            <span className="font-serif text-xl font-bold text-copper">{price}</span>
            <span className="text-sm font-bold text-gold-700 group-hover:underline">Learn more &rarr;</span>
          </div>
        </Link>
      </TiltCard>
    </Reveal>
  )
}
