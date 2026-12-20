import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import CTASection from '../components/CTASection'
import { contact } from '../data/contact'

// Built from facts in the brief and the factory landing page. Prashant's own
// story (how he started, training, lineage, media and talks) should replace
// the "Approach" copy once he provides it (300–500 words or a voice note).
const approach = [
  {
    title: 'The person first',
    text: 'Owners who had already done Vastu with three, four or five consultants kept coming to Prashant still stuck in the same loop. So he began with the person and the family: how decisions are made, and where a pattern first started.',
  },
  {
    title: 'Then the home',
    text: 'Money earned at work has to reach the home and stay there. The home layout, and directions such as the south-east, are read before the workplace.',
  },
  {
    title: 'Then the workplace',
    text: 'Only then is the office or factory map read, so it is clear what to look for. Remedies are chosen from your own pattern, checked before they are trusted, and installed on site.',
  },
]

const methods = [
  'The 16-zone method and a 14-step Vastu audit',
  'Devta Vastu: the 45 Devtas of the Vastu Purusha Mandala',
  'Astro Vastu: Kundali read together with the space',
  'Classical texts: Mayamata, Manasara and Brihat Samhita',
  'Psychology-first diagnosis and dowsing checks of remedies',
  'Business-growth consulting background as a principal consultant',
]

const values = [
  'Practical remedies, with no demolition',
  'Ethical, openly listed fees; remedies charged separately',
  'Guidance, not promises: Vastu supports effort, it does not replace it',
]

export default function About() {
  return (
    <>
      <Seo path="/about-prashant-mane" />
      <PageHero
        path="/about-prashant-mane"
        eyebrow="Founder, SukhVastu"
        title="Prashant Mane — 20 Years in Vastu & Vedic Astrology"
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <img
              src="/images/prashant-mane.webp"
              alt="Prashant Mane, Vastu and astrology consultant, at his office in Pune"
              width="600"
              height="564"
              className="mx-auto w-full max-w-md rounded-md border-4 border-gold-200 shadow-xl"
            />
          </Reveal>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-brown-800">
            <p>
              Prashant Mane is a {contact.consultantTitle.toLowerCase()} based in Pune and the founder of{' '}
              {contact.brand}. Over about {contact.experience} he has guided {contact.clientsGuided} homes, offices
              and factories across Pune, PCMC and Maharashtra, and clients online across India and abroad.
            </p>
            <p>
              Prashant also has a consulting background as a principal consultant in business growth. That background
              shapes how he consults: he looks at how a family or a business actually runs, not only at the map, and he
              is clear that Vastu opens opportunities while execution, follow-up and cash control still matter.
            </p>
            <p>He consults in Marathi, Hindi and English.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory-100 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Approach" title="Person, Home, Then Workplace" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {approach.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08} className="h-full">
                <div className="h-full rounded-md border border-beige-300 bg-ivory-50 p-7">
                  <span className="font-serif text-3xl font-bold italic text-gold-500">0{i + 1}</span>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-maroon">{a.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-brown-800">{a.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 md:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Method" title="How Prashant Works" />
            <ul className="mt-8 space-y-3">
              {methods.map((m) => (
                <li key={m} className="flex gap-3 text-base text-brown-800">
                  <span className="text-gold-500" aria-hidden="true">✦</span>
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Values" title="What You Can Expect" />
            <ul className="mt-8 space-y-3">
              {values.map((v) => (
                <li key={v} className="flex gap-3 text-base text-brown-800">
                  <span className="text-gold-500" aria-hidden="true">✦</span>
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CTASection lines={['Book a Consultation', 'with Prashant.']} cta="Book Consultation" />
    </>
  )
}
