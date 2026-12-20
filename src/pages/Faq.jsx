import Seo from '../components/Seo'
import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'
import { FaqList } from '../components/FAQ'
import { faqGroups } from '../data/faq'

export default function Faq() {
  return (
    <>
      <Seo path="/faq" />
      <PageHero
        path="/faq"
        eyebrow="Questions"
        title="Vastu & Astrology FAQ"
        lead="Answers to the questions we hear most often. Can't find yours? Call or WhatsApp us."
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-14 px-5 sm:px-8">
          {faqGroups.map((group) => (
            <div key={group.topic}>
              <h2 className="text-heading font-serif text-3xl">{group.topic}</h2>
              <div className="gold-rule mt-4 w-12" />
              <FaqList items={group.items} className="mt-6" />
            </div>
          ))}
        </div>
      </section>
      <CTASection lines={['Still have a question?', 'Ask Prashant directly.']} cta="Contact Us" />
    </>
  )
}
