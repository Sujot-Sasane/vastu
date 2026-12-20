import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import PricingTable from '../components/PricingTable'
import ContactForm from '../components/ContactForm'
import { FaqList } from '../components/FAQ'
import { BookButton, WhatsappButton } from '../components/Buttons'
import { servicePageBySlug } from '../data/servicePages'
import { contact, disclaimer } from '../data/contact'

export default function ServicePage({ slug }) {
  const page = servicePageBySlug[slug]
  const path = `/${slug}`
  const auditCall = page.cta === 'auditCall'

  return (
    <>
      <Seo path={path} />
      <PageHero path={path} eyebrow={`${page.name} · Pune`} title={page.h1} lead={page.lead}>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          {auditCall ? (
            <a
              href={contact.auditCall.url}
              className="btn-shine inline-flex w-full items-center justify-center rounded-full border border-gold-400 bg-gold-500 px-8 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-brown-900 hover:bg-gold-300 sm:w-auto"
            >
              {contact.auditCall.label}
            </a>
          ) : (
            <BookButton to="#inquiry" />
          )}
          <WhatsappButton text={page.whatsappText} />
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-5 px-5 text-lg leading-relaxed text-brown-800 sm:px-8">
          {page.intro.map((para) => (
            <Reveal key={para.slice(0, 24)}>
              <p>{para}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ivory-100 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 sm:px-8 md:grid-cols-2">
          <ListCard title="Who it is for" items={page.forWho} />
          <ListCard title="Problems it addresses" items={page.problems} />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Deliverables" title="What’s Included" />
          <ul className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            {page.included.map((item) => (
              <li key={item} className="flex gap-3 rounded-md border border-beige-300 bg-white/60 p-5 text-base text-brown-800">
                <span className="mt-1 text-gold-500" aria-hidden="true">
                  ✦
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ivory-100 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Process" title="How It Works" />
          <ol className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {page.process.map((step, i) => (
              <li key={step.title} className="rounded-md border border-beige-300 bg-ivory-50 p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brown-900 font-serif text-lg text-gold-300">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-serif text-xl font-bold text-maroon">{step.title}</h3>
                <p className="mt-2 text-base text-brown-800">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="fees" className="scroll-mt-24 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading eyebrow="Fees" title="Fees & Packages" subtitle={disclaimer} />
          <div className="mt-10 grid gap-6">
            {page.fees.map((section) => (
              <PricingTable key={section.title} section={section} />
            ))}
          </div>
          {page.feeNote && (
            <p className="mt-6 rounded-md border border-gold-500/40 bg-gold-200/30 p-5 text-base text-brown-800">
              {page.feeNote}
            </p>
          )}
          <p className="mt-6 text-center text-base text-brown-800">
            See all fees and combo packages on the{' '}
            <Link to="/services" className="font-bold text-copper hover:underline">
              services &amp; fees page
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-ivory-100 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <SectionHeading eyebrow="Questions" title={`${page.name}: FAQs`} />
          <FaqList items={page.faqs} className="mt-10" />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-center text-sm font-bold uppercase tracking-[0.2em] text-gold-700">Related</p>
          <ul className="mt-6 flex flex-wrap justify-center gap-3">
            {page.related.map((s) => (
              <li key={s}>
                <Link
                  to={`/${s}`}
                  className="block rounded-full border border-gold-500 px-5 py-2 text-base text-brown-900 hover:bg-brown-900 hover:text-ivory-50"
                >
                  {servicePageBySlug[s].name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/vastu-course-online"
                className="block rounded-full border border-gold-500 px-5 py-2 text-base text-brown-900 hover:bg-brown-900 hover:text-ivory-50"
              >
                Vastu Course
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section id="inquiry" className="scroll-mt-24 bg-ivory-100 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <SectionHeading eyebrow="Book" title={`Book ${page.name}`} subtitle={`Or call ${contact.phoneShort}.`} />
          <div className="mt-10 rounded-md border border-beige-300 bg-white/60 p-6 sm:p-10">
            <ContactForm defaultService={page.name} />
          </div>
        </div>
      </section>
    </>
  )
}

function ListCard({ title, items }) {
  return (
    <Reveal className="h-full">
      <div className="h-full rounded-md border border-beige-300 bg-ivory-50 p-7 sm:p-9">
        <h2 className="text-heading font-serif text-3xl">{title}</h2>
        <div className="gold-rule my-5 w-12" />
        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-relaxed text-brown-800">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  )
}
