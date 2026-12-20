// Single source of truth for SEO. Used at runtime (Seo.jsx) and at build time
// (scripts/prerender.mjs) so static HTML and the live app never disagree.
import { allFaqs, faqs } from './faq.js'
import { contact, social } from './contact.js'
import { servicePages } from './servicePages.js'
import { course } from './course.js'
import { certifications } from './packages.js'

// The live domain. Override with VITE_SITE_URL in the host's env settings.
export const siteUrl = (
  globalThis.process?.env?.VITE_SITE_URL ||
  import.meta.env?.VITE_SITE_URL ||
  'https://www.sookhvastu.com'
).replace(/\/$/, '')

export const absUrl = (path) => `${siteUrl}${path === '/' ? '/' : path}`

export const pages = {
  '/': {
    title: 'Vastu Consultant in Pune | SukhVastu by Prashant Mane',
    description:
      "Vastu & astrology consultant in Pune with 20 years' experience. Home, office & factory Vastu, Kundali, numerology. Call 70309 25038.",
  },
  '/about-prashant-mane': {
    title: 'About Prashant Mane | Vastu & Astrology Expert, Pune',
    description:
      'Prashant Mane, founder of SukhVastu: 20 years in Vastu and Vedic astrology, 200+ homes, offices and factories guided in Pune and Maharashtra.',
    crumb: 'About',
  },
  '/services': {
    title: 'Vastu, Astrology & Numerology Fees in Pune | SukhVastu',
    description:
      'Transparent fees: home Vastu from ₹20,000, office Vastu from ₹55,000, Kundali ₹5,000, numerology from ₹1,100, aura scanning ₹5,100, combo packages.',
    crumb: 'Services & Fees',
  },
  ...Object.fromEntries(
    servicePages.map((p) => [
      `/${p.slug}`,
      { title: p.title, description: p.description, crumb: p.name, parent: '/services' },
    ]),
  ),
  '/vastu-course-online': {
    title: 'Online Vastu Course with Certificate | SukhVastu',
    description:
      'Learn Vastu Shastra online with Prashant Mane: live classes, 16 zones, 14-step audit, Devta Vastu, certificate. English, Hindi and Marathi.',
    crumb: 'Vastu Course',
  },
  '/faq': {
    title: 'Vastu & Astrology FAQ | SukhVastu by Prashant Mane',
    description:
      'Answers on Vastu without demolition, online vs site visit, Devta Vastu, fees, remedies and the Vastu course from SukhVastu, Pune.',
    crumb: 'FAQ',
  },
  '/contact': {
    title: 'Book a Vastu Consultation in Pune | Call 70309 25038',
    description:
      'Book your Vastu, astrology or numerology consultation with SukhVastu by Prashant Mane, Pune. Call or WhatsApp 70309 25038.',
    crumb: 'Contact',
  },
  '/thank-you': {
    title: 'Thank You | SukhVastu by Prashant Mane',
    description: 'Thank you for contacting SukhVastu. We will reply shortly.',
    noindex: true,
  },
  '/privacy-policy': {
    title: 'Privacy Policy | SukhVastu by Prashant Mane',
    description: 'How SukhVastu collects, uses and protects the details you share with us.',
    crumb: 'Privacy Policy',
  },
  '/terms-and-refund': {
    title: 'Terms & Refund Policy | SukhVastu by Prashant Mane',
    description: 'Terms of consultation, booking, payment and refund at SukhVastu.',
    crumb: 'Terms & Refund',
  },
  '/disclaimer': {
    title: 'Disclaimer | SukhVastu by Prashant Mane',
    description: 'Vastu and astrology guidance is traditional advice and does not replace professional advice.',
    crumb: 'Disclaimer',
  },
}

export const notFound = {
  title: 'Page not found | SukhVastu by Prashant Mane',
  description: 'The page you are looking for does not exist.',
}

const sameAs = Object.values(social).filter(Boolean)

const person = {
  '@type': 'Person',
  '@id': `${siteUrl}/#prashant-mane`,
  name: contact.consultant,
  jobTitle: contact.consultantTitle,
  image: `${siteUrl}/images/prashant-mane.webp`,
  url: absUrl('/about-prashant-mane'),
  worksFor: { '@id': `${siteUrl}/#business` },
  knowsAbout: ['Vastu Shastra', 'Devta Vastu', 'Vedic Astrology', 'Numerology', 'Aura Scanning'],
  ...(sameAs.length && { sameAs }),
}

const business = {
  '@type': ['LocalBusiness', 'ProfessionalService'],
  '@id': `${siteUrl}/#business`,
  name: contact.brand,
  slogan: contact.tagline,
  description: pages['/'].description,
  url: absUrl('/'),
  telephone: contact.phoneTel,
  ...(contact.email && { email: contact.email }),
  image: `${siteUrl}/og-image.png`,
  logo: `${siteUrl}/images/logo-full.webp`,
  priceRange: '₹1,100 – ₹1,85,000',
  address: {
    '@type': 'PostalAddress',
    ...(contact.streetAddress && { streetAddress: contact.streetAddress }),
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    ...(contact.postalCode && { postalCode: contact.postalCode }),
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Pune' },
    { '@type': 'City', name: 'Pimpri-Chinchwad' },
    { '@type': 'Country', name: 'India' },
  ],
  availableLanguage: contact.languages,
  founder: { '@id': person['@id'] },
  knowsAbout: ['Vastu Shastra', 'Astrology', 'Numerology', 'Aura Scanning', 'Chakra Balancing'],
  sameAs: [...sameAs, `https://wa.me/${contact.whatsappNumber}`],
}

const website = {
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  url: absUrl('/'),
  name: contact.brand,
  publisher: { '@id': business['@id'] },
}

const faqPage = (list) => ({
  '@type': 'FAQPage',
  mainEntity: list.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

export function breadcrumbs(path) {
  const trail = [['/', 'Home']]
  const p = pages[path]
  if (p?.parent) trail.push([p.parent, pages[p.parent].crumb])
  if (p?.crumb) trail.push([path, p.crumb])
  return trail
}

const breadcrumbList = (path) => ({
  '@type': 'BreadcrumbList',
  itemListElement: breadcrumbs(path).map(([href, name], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absUrl(href),
  })),
})

const service = (p) => ({
  '@type': 'Service',
  name: p.h1,
  serviceType: p.name,
  description: p.description,
  url: absUrl(`/${p.slug}`),
  provider: { '@id': business['@id'] },
  areaServed: business.areaServed,
  ...(p.offer && {
    offers: {
      '@type': 'Offer',
      name: p.offer.name,
      price: p.offer.price,
      priceCurrency: 'INR',
    },
  }),
})

const courseLd = {
  '@type': 'Course',
  name: 'Vastu Shastra Practitioner Certification',
  description: pages['/vastu-course-online'].description,
  provider: { '@id': business['@id'] },
  inLanguage: ['en', 'hi', 'mr'],
  teaches: course.curriculum,
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: 'online',
    instructor: { '@id': person['@id'] },
  },
  offers: certifications.map((c) => ({
    '@type': 'Offer',
    name: c.name,
    price: Number(c.price.replace(/[^\d]/g, '')),
    priceCurrency: 'INR',
    category: 'Paid',
  })),
}

export const jsonLd = {
  '/': [business, person, website, faqPage(faqs)],
  '/about-prashant-mane': [business, person, breadcrumbList('/about-prashant-mane')],
  '/services': [business, breadcrumbList('/services')],
  ...Object.fromEntries(
    servicePages.map((p) => [
      `/${p.slug}`,
      [business, service(p), faqPage(p.faqs), breadcrumbList(`/${p.slug}`)],
    ]),
  ),
  '/vastu-course-online': [business, courseLd, breadcrumbList('/vastu-course-online')],
  '/faq': [business, faqPage(allFaqs), breadcrumbList('/faq')],
  '/contact': [business, breadcrumbList('/contact')],
  '/privacy-policy': [breadcrumbList('/privacy-policy')],
  '/terms-and-refund': [breadcrumbList('/terms-and-refund')],
  '/disclaimer': [breadcrumbList('/disclaimer')],
}
