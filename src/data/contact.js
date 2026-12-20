// Business facts (name, phone, website) — keep identical on the site, Google
// Business Profile, Justdial and social profiles. Change them only here.
export const contact = {
  brand: 'SukhVastu by Prashant Mane',
  shortBrand: 'SukhVastu',
  tagline: 'Abundance & Prosperity through Ancient Vedic Wisdom',
  subline: 'Vastu & Astro Consultation',
  consultant: 'Prashant Mane',
  consultantTitle: 'Vastu & Astrology Consultant',
  experience: '20 years',
  clientsGuided: '200+',
  phoneDisplay: '+91 70309 25038',
  phoneShort: '70309 25038',
  phoneTel: '+917030925038',
  whatsappNumber: '917030925038',
  // Set once info@ mailbox exists (Google Workspace / Zoho); hidden while empty.
  email: '',
  location: 'Pune, Maharashtra',
  // Street, PIN and hours are still to be confirmed by Prashant; hidden while empty.
  streetAddress: '',
  postalCode: '',
  hours: '',
  serviceArea: 'Pune, PCMC, Mumbai (on request), online across India and abroad',
  areasServed: ['Kothrud', 'Baner', 'Wakad', 'Hinjewadi', 'Hadapsar', 'Kharadi', 'Viman Nagar', 'PCMC'],
  languages: ['Marathi', 'Hindi', 'English'],
  // Factory / office audit call funnel.
  auditCall: {
    url: 'https://lp.sukhvastu.in/landing-page#apply',
    label: 'Book Your Factory Vastu Audit Call (₹199)',
  },
}

// Profile URLs for footer icons and schema sameAs. Add each one once it exists.
export const social = {
  googleBusiness: '',
  instagram: '',
  youtube: '',
  facebook: '',
  linkedin: '',
  justdial: '',
}

export const whatsappLink = (text) =>
  `https://wa.me/${contact.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const disclaimer =
  'Remedies, products, gemstones and energy balancing are charged separately.'

export const guidanceDisclaimer =
  'Vastu and astrology guidance is traditional advice and does not replace medical, legal or financial advice.'

export const brandLine = contact.tagline
