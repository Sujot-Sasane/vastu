import { Link } from 'react-router-dom'
import Reveal from './Reveal'
import { CompassMark } from './VastuMotif'
import { breadcrumbs } from '../data/seo'

// Dark page header shared by every inner page: breadcrumbs, the page's one H1,
// and an optional lead paragraph and actions.
export default function PageHero({ path, eyebrow, title, lead, children }) {
  const trail = breadcrumbs(path)

  return (
    <section className="relative overflow-hidden bg-brown-900 pb-16 pt-32 text-ivory-50 sm:pb-24 sm:pt-40">
      <CompassMark className="pointer-events-none absolute -right-20 -top-10 h-72 w-72 text-gold-300/25 sm:h-96 sm:w-96" />
      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        {trail.length > 1 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center justify-center gap-x-2 text-sm text-ivory-100/75">
              {trail.map(([href, name], i) => (
                <li key={href} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {i < trail.length - 1 ? (
                    <Link to={href} className="hover:text-gold-300">
                      {name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-gold-300">
                      {name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Reveal>
          {eyebrow && <span className="text-xs uppercase tracking-[0.3em] text-gold-300">{eyebrow}</span>}
          <h1 className="mt-4 text-balance font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <div className="gold-rule mx-auto mt-6 w-16" />
          {lead && <p className="mx-auto mt-6 max-w-2xl text-balance text-lg text-ivory-100">{lead}</p>}
          {children && <div className="mt-9">{children}</div>}
        </Reveal>
      </div>
    </section>
  )
}
