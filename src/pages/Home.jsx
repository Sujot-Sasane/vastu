import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import Marquee from '../components/Marquee'
import HowItWorks from '../components/HowItWorks'
import FAQ from '../components/FAQ'
import ContactForm from '../components/ContactForm'
import { VastuGrid } from '../components/VastuMotif'
import { servicePages } from '../data/servicePages'
import { problemAreas } from '../data/benefits'
import { whyChooseUs } from '../data/whyChooseUs'
import { contact } from '../data/contact'

export default function Home() {
  return (
    <>
      <Seo path="/" />
      <Hero />
      <Marquee />

      {/* Problems we help with */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <VastuGrid className="pointer-events-none absolute -right-32 top-1/2 h-[560px] w-[560px] -translate-y-1/2 text-gold-500/10" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Where We Help"
            title="Problems We Help With"
            subtitle="Vastu and astrology guidance for the areas of life that most often bring families and business owners to us."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {problemAreas.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05} className="h-full">
                <div className="h-full rounded-md border border-beige-300 bg-white/60 p-7">
                  <span className="font-serif text-3xl font-bold italic text-gold-500">0{i + 1}</span>
                  <h3 className="mt-2 font-serif text-2xl font-bold text-maroon">{item.title}</h3>
                  <p className="mt-2 text-base text-brown-800">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-ivory-100 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="What We Offer"
            title="Our Services"
            subtitle="Each service has its own page with what is included, the process and the fee."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicePages.map((service, i) => (
              <ServiceCard key={service.slug} service={service} delay={(i % 3) * 0.06} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-block rounded-full bg-maroon px-8 py-4 text-base font-bold text-ivory-50 hover:bg-copper"
            >
              View All Services &amp; Fees
            </Link>
          </div>
        </div>
      </section>

      {/* Factory owners: ₹199 audit call funnel */}
      <section className="bg-brown-900 py-16 text-ivory-50">
        <Reveal className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-5 text-center sm:px-8 lg:flex-row lg:text-left">
          <div className="flex-1">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-300">For office &amp; factory owners</p>
            <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              Is your workplace Vastu holding your business back?
            </h2>
            <p className="mt-3 text-ivory-100/90">
              A private 1-hour call that looks at you, your home and your factory together, and tells you which problem
              to take on first. Zero demolition.
            </p>
          </div>
          <a
            href={contact.auditCall.url}
            className="btn-shine shrink-0 rounded-full border border-gold-400 bg-gold-500 px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-brown-900 hover:bg-gold-300"
          >
            {contact.auditCall.label}
          </a>
        </Reveal>
      </section>

      {/* About Prashant */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <img
              src="/images/prashant-mane.webp"
              alt="Prashant Mane, Vastu and astrology consultant, at his office in Pune"
              width="600"
              height="564"
              loading="lazy"
              className="mx-auto w-full max-w-md rounded-md border-4 border-gold-200 shadow-xl"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <SectionHeading align="left" eyebrow="Meet Your Consultant" title="Prashant Mane" />
            <p className="mt-6 text-lg leading-relaxed text-brown-800">
              Founder of SukhVastu, with about {contact.experience} in Vastu Shastra and Vedic astrology and{' '}
              {contact.clientsGuided} homes, offices and factories guided. Prashant begins with the person and the
              family, then the home, then the workplace, and checks every remedy before trusting it.
            </p>
            <Link to="/about-prashant-mane" className="mt-6 inline-block font-bold text-copper hover:underline">
              Read Prashant&rsquo;s story &rarr;
            </Link>
          </Reveal>
        </div>
      </section>

      <HowItWorks />

      {/* Why choose us */}
      <section className="bg-brown-900 py-24 text-ivory-50 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Why SukhVastu" title="Why Choose Us" dark />
          <div className="mt-16 grid gap-px overflow-hidden rounded-sm border border-gold-500/25 bg-gold-500/10 sm:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="group bg-brown-900 p-8 transition-colors duration-500 hover:bg-brown-800">
                <h3 className="font-serif text-2xl text-gold-300">{item.title}</h3>
                <p className="mt-2 text-base text-ivory-100">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learn Vastu */}
      <section className="bg-ivory-100 py-16">
        <Reveal className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-5 text-center sm:px-8 lg:flex-row lg:text-left">
          <div className="flex-1">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-700">Learn Vastu</p>
            <h2 className="text-heading mt-3 font-serif text-3xl leading-tight sm:text-4xl">
              Learn Vastu Shastra online with Prashant Mane
            </h2>
            <p className="mt-3 text-brown-800">
              Live classes in English, Hindi and Marathi, from the 16 zones to Devta Vastu, with a certificate.
            </p>
          </div>
          <Link
            to="/vastu-course-online"
            className="shrink-0 rounded-full bg-maroon px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-ivory-50 hover:bg-copper"
          >
            See the course
          </Link>
        </Reveal>
      </section>

      <FAQ />

      {/* Final CTA with inquiry form */}
      <section className="bg-ivory-100 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Book a Consultation"
            title="Tell Us What You Need"
            subtitle={`Fill in the form, or call ${contact.phoneShort}. We reply within working hours.`}
          />
          <div className="mt-10 rounded-md border border-beige-300 bg-white/60 p-6 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}
