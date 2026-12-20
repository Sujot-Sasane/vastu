import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import PricingTable from '../components/PricingTable'
import ServiceJumpNav from '../components/ServiceJumpNav'
import ServiceCard from '../components/ServiceCard'
import PackageCard from '../components/PackageCard'
import CTASection from '../components/CTASection'
import { disclaimer } from '../data/contact'
import { pricingSections } from '../data/pricing'
import { packages } from '../data/packages'
import { servicePages } from '../data/servicePages'

export default function Services() {
  return (
    <>
      <Seo path="/services" />
      <PageHero
        path="/services"
        eyebrow="Transparent & Detailed"
        title="Services & Consultation Fees"
        lead="Clear, upfront fees for Vastu, astrology, numerology and aura healing in Pune and online. Choose a service to see what is included."
      />

      <ServiceJumpNav />

      <section id="services" className="scroll-mt-32 bg-ivory-100 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Services" title="Choose a Service" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicePages.map((service, i) => (
              <ServiceCard key={service.slug} service={service} delay={(i % 3) * 0.06} />
            ))}
          </div>
        </div>
      </section>

      <section id="fees" className="scroll-mt-32 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Fees" title="Consultation Fees" subtitle={disclaimer} />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {pricingSections.map((section, i) => (
              <div key={section.title} className={i === 0 ? 'lg:col-span-2' : ''}>
                <PricingTable section={section} id={section.title.toLowerCase().replace(/[^a-z]+/g, '-')} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="scroll-mt-32 bg-ivory-100 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Curated for You"
            title="Combo Packages"
            subtitle="Multiple services, thoughtfully combined at a single consultancy fee."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {packages.map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} dark={i % 2 === 1} delay={i * 0.08} />
            ))}
          </div>
          <p className="mt-12 text-center text-base text-brown-800">
            Want to learn Vastu yourself? See the{' '}
            <Link to="/vastu-course-online" className="font-bold text-copper hover:underline">
              Vastu course and certification programs
            </Link>
            .
          </p>
        </div>
      </section>

      <CTASection lines={['Every Space Holds Energy.', 'Let Us Help You Balance It.']} cta="Book Consultation" />
    </>
  )
}
