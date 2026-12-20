import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { servicePages } from '../data/servicePages'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-5 pb-20 pt-32 text-center">
      <Seo path="/404" missing />
      <div className="max-w-2xl">
        <h1 className="text-heading font-serif text-4xl sm:text-5xl">Page not found</h1>
        <p className="mt-4 text-lg text-brown-800">
          The page you are looking for does not exist. These may help:
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {servicePages.slice(0, 6).map((p) => (
            <li key={p.slug}>
              <Link
                to={`/${p.slug}`}
                className="block rounded-full border border-gold-500 px-4 py-2 text-base text-brown-900 hover:bg-brown-900 hover:text-ivory-50"
              >
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="/"
          className="mt-8 inline-block rounded-full bg-maroon px-8 py-4 text-base font-bold text-ivory-50 hover:bg-copper"
        >
          Back to Home
        </Link>
      </div>
    </section>
  )
}
