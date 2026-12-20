import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import { legalPages } from '../data/legal'

export default function Legal({ path }) {
  const page = legalPages[path]

  return (
    <>
      <Seo path={path} />
      <PageHero path={path} title={page.title} lead={`Last updated ${page.updated}`} />
      <article className="mx-auto max-w-3xl space-y-10 px-5 py-16 sm:px-8 sm:py-24">
        {page.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-heading font-serif text-3xl">{s.heading}</h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-brown-800">
              {s.body.map((para) => (
                <p key={para.slice(0, 32)}>{para}</p>
              ))}
            </div>
          </section>
        ))}
      </article>
    </>
  )
}
