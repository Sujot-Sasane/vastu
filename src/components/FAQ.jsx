import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { faqs } from '../data/faq'

export default function FAQ({ items = faqs, title = 'Frequently Asked Questions', eyebrow = 'Questions', className = '' }) {
  return (
    <section className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <FaqList items={items} className="mt-12" />
      </div>
    </section>
  )
}

export function FaqList({ items, className = '' }) {
  return (
    <Reveal className={`divide-y divide-beige-300 rounded-md border border-beige-300 bg-white/70 ${className}`}>
      {items.map((item) => (
        <details key={item.q} className="group p-5 sm:p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-brown-900">
            {item.q}
            <span className="shrink-0 text-2xl text-copper transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="mt-3 text-base leading-relaxed text-brown-800">{item.a}</p>
        </details>
      ))}
    </Reveal>
  )
}
