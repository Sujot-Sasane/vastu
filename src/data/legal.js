// Plain-language legal pages (needed for Google Ads, Meta Ads and Razorpay).
// DRAFT: Prashant should confirm the refund and rescheduling terms, and a
// lawyer should review before paid ads or online payments go live.
import { contact, guidanceDisclaimer } from './contact.js'

const reach = `${contact.phoneDisplay} (call or WhatsApp)${contact.email ? ` or ${contact.email}` : ''}`

export const legalPages = {
  '/privacy-policy': {
    title: 'Privacy Policy',
    updated: '20 December 2026',
    sections: [
      {
        heading: 'Who we are',
        body: [`This website is run by ${contact.brand}, ${contact.location}. You can reach us on ${reach}.`],
      },
      {
        heading: 'What we collect',
        body: [
          'When you send an inquiry, we collect the details you enter: your name, mobile number, city or area, the service you are interested in, property type, preferred mode and time, and your message. We also record the page you sent it from and, if present, the campaign source of the link you arrived by.',
          'For astrology and numerology consultations, you may share your date, time and place of birth. For Vastu, you may share floor plans and photos of your property.',
        ],
      },
      {
        heading: 'How we use it',
        body: [
          'Only to reply to your inquiry, provide the consultation you book, send related follow-ups, and improve our service. We do not sell or rent your details to anyone.',
        ],
      },
      {
        heading: 'Where it is stored',
        body: [
          'Inquiries are stored in a private spreadsheet or customer-management tool accessible only to us. Conversations on WhatsApp are subject to WhatsApp’s own privacy policy.',
        ],
      },
      {
        heading: 'Analytics and cookies',
        body: [
          'We use Google Analytics to understand how visitors use the site, for example which pages are read and when the call or WhatsApp buttons are used. Google Analytics uses cookies. You can block cookies in your browser settings without losing access to the site.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          `Under the Digital Personal Data Protection Act, 2023, you can ask to see, correct or delete the personal data we hold about you, or withdraw consent. Contact us on ${reach} and we will act on your request.`,
        ],
      },
    ],
  },
  '/terms-and-refund': {
    title: 'Terms & Refund Policy',
    updated: '20 December 2026',
    sections: [
      {
        heading: 'Consultations',
        body: [
          'Fees listed on this website are for the consultation described. Remedies, products, gemstones and energy-balancing items are charged separately and only if you choose to buy them.',
          'Site visits outside Pune and PCMC, and factory or industrial consultations, are quoted separately and may include travel.',
        ],
      },
      {
        heading: 'Booking and payment',
        body: [
          'A booking is confirmed once the agreed fee or advance is received. Payment details are shared on WhatsApp or through a secure payment link.',
        ],
      },
      {
        heading: 'Rescheduling and cancellation',
        body: [
          'If you need to reschedule, please tell us as early as possible and we will offer another slot.',
          'Fees for consultations that have already taken place are not refundable. If you cancel before the consultation, contact us and we will refund or adjust the amount as agreed at the time of booking.',
        ],
      },
      {
        heading: 'Course fees',
        body: ['Course and certification fees, instalment options and refund terms are shared at the time of enrolment.'],
      },
      {
        heading: 'Nature of guidance',
        body: [guidanceDisclaimer],
      },
    ],
  },
  '/disclaimer': {
    title: 'Disclaimer',
    updated: '20 December 2026',
    sections: [
      {
        heading: 'Traditional guidance',
        body: [
          guidanceDisclaimer,
          'Vastu, astrology, numerology and energy work can support your efforts, but results depend on many factors, including your own decisions and actions. We do not promise or guarantee any particular outcome.',
          'Please continue to consult qualified doctors, lawyers, financial advisers and other professionals for decisions in their areas.',
        ],
      },
    ],
  },
}
