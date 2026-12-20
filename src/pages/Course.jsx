import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CertificationCard from '../components/CertificationCard'
import { BookButton, WhatsappButton } from '../components/Buttons'
import { FaqList } from '../components/FAQ'
import { course } from '../data/course'
import { certifications, certificationNote } from '../data/packages'

const courseFaqs = [
  {
    q: 'Do I need any background in Vastu or astrology?',
    a: 'No. The course starts from the basics of the 16 zones and builds up to the full audit and Devta Vastu.',
  },
  {
    q: 'Are the classes live or recorded?',
    a: 'Classes are live online every Thursday, in English, Hindi and Marathi.',
  },
  {
    q: 'Do I get a certificate?',
    a: 'Yes. A certificate is given on completion of the program.',
  },
  {
    q: 'Can I start my own practice after the course?',
    a: 'Yes. The certification programs are designed for people who want to consult, and the Master program includes mentorship.',
  },
  { q: 'Are group discounts available?', a: 'Yes, for 3 or more participants.' },
]

export default function Course() {
  const { workshop } = course

  return (
    <>
      <Seo path="/vastu-course-online" />
      <PageHero
        path="/vastu-course-online"
        eyebrow="Online · Live · Certificate"
        title="Learn Vastu Shastra Online — Live Course by Prashant Mane"
        lead="A practical course for anyone who wants to understand Vastu properly, or build a practice of their own."
      >
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          {workshop ? (
            <a
              href={workshop.url}
              className="btn-shine inline-flex w-full items-center justify-center rounded-full border border-gold-400 bg-gold-500 px-8 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-brown-900 sm:w-auto"
            >
              Register for {workshop.price} workshop
            </a>
          ) : (
            <BookButton to="/contact">Ask about the next batch</BookButton>
          )}
          <WhatsappButton text="Hi, I want details of the Vastu course and the next batch." />
        </div>
        {workshop?.nextBatch && (
          <p className="mt-6 text-gold-300">
            Next batch:{' '}
            {new Date(workshop.nextBatch).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        )}
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 md:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Curriculum" title="What You Will Learn" />
            <ul className="mt-8 space-y-3">
              {course.curriculum.map((c) => (
                <li key={c} className="flex gap-3 text-base text-brown-800">
                  <span className="text-gold-500" aria-hidden="true">✦</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Format" title="How It Runs" />
            <ul className="mt-8 space-y-3">
              {course.format.map((c) => (
                <li key={c} className="flex gap-3 text-base text-brown-800">
                  <span className="text-gold-500" aria-hidden="true">✦</span>
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-8 font-bold text-brown-900">Who it is for</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {course.audience.map((a) => (
                <li key={a} className="rounded-full bg-cream-200 px-4 py-1.5 text-sm text-brown-800">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ivory-100 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Certification"
            title="Certification Programs"
            subtitle="Build your own practice under the guidance of Prashant Mane."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((program, i) => (
              <CertificationCard key={program.id} program={program} delay={i * 0.08} />
            ))}
          </div>
          <Reveal className="mt-8 text-center">
            <p className="text-base italic text-brown-800">{certificationNote}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <SectionHeading eyebrow="Questions" title="Course FAQs" />
          <FaqList items={courseFaqs} className="mt-10" />
        </div>
      </section>
    </>
  )
}
