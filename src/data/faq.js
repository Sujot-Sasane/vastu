// Answers use only facts from the brochure, the SEO brief and the factory
// landing page. Direction-specific questions (kitchen, bed, mandir...) are best
// answered by Prashant himself before they are added here.
export const faqGroups = [
  {
    topic: 'Consultations',
    items: [
      {
        q: 'Does Vastu need demolition or structural changes?',
        a: 'No. Recommendations are practical and work without breaking walls: placement, colour and element corrections, and Devta remedies where needed.',
      },
      {
        q: 'Online or site visit: which should I choose?',
        a: 'Site visits are available in Pune and PCMC, and on request elsewhere. Online consultations work from an accurate floor plan and compass directions on a video call. For a new purchase or a factory, a site visit is recommended.',
      },
      {
        q: 'What do I need to keep ready?',
        a: 'A floor plan (a clear photo is fine), the direction your main door faces, and a short note of the concerns you want to address. For Astro Vastu or Kundali, add date, time and place of birth.',
      },
      {
        q: 'Do you visit outside Pune?',
        a: 'Yes. We serve Pune and PCMC, Mumbai on request, factories across Maharashtra, and clients anywhere in India and abroad online.',
      },
      {
        q: 'Which languages do you consult in?',
        a: 'Marathi, Hindi and English.',
      },
      {
        q: 'I have already done Vastu with other consultants. Is this still useful?',
        a: 'Yes. Spaces change over time and earlier remedies are often moved or no longer correctly placed. We review what is already in place and look at the home and the decision pattern, which a single-site audit does not cover.',
      },
    ],
  },
  {
    topic: 'Vastu methods',
    items: [
      {
        q: 'What is the difference between Basic, Advanced and Devta Vastu?',
        a: 'They are three levels of residential Vastu. Basic covers the key zones and major corrections, Advanced goes through all 16 zones, and Devta Vastu adds remedies based on the 45 Devtas of the Vastu Purusha Mandala.',
      },
      {
        q: 'What is Devta Vastu?',
        a: 'A method based on the 45 Devtas of the Vastu Purusha Mandala. Each Devta governs part of the space and an area of life, and remedies are chosen for the Devta linked to your problem.',
      },
      {
        q: 'Is a south-facing home bad?',
        a: 'Not by itself. The entrance position within that side, the shape of the property and how the zones are used matter more than the facing direction alone.',
      },
    ],
  },
  {
    topic: 'Fees and payments',
    items: [
      {
        q: 'What is included in the consultation fee?',
        a: 'The fee covers the consultation itself. Remedies, products, gemstones and energy balancing are charged separately, so you always know what you are paying for.',
      },
      {
        q: 'How are remedies priced?',
        a: 'Separately from the consultation, and only if you choose to buy them. You will be told the cost before anything is ordered.',
      },
      {
        q: 'I am buying a property. Can you help me choose?',
        a: 'Yes. Property Selection includes up to 3 site visits for ₹25,000. If you later book full Vastu for that property, ₹10,000 is adjusted against it.',
      },
      {
        q: 'Do you work with businesses as well as homes?',
        a: 'Yes. Offices, shops and factories. Office Vastu starts at ₹55,000 and factory pricing is custom. Factory owners can start with a ₹199 one-hour audit call.',
      },
    ],
  },
  {
    topic: 'Learning Vastu',
    items: [
      {
        q: 'Can I learn Vastu and start my own practice?',
        a: 'Yes. We run certification programs from Basic Vastu Practitioner to Master Transformation Consultant. Group discounts are available for 3 or more participants.',
      },
    ],
  },
]

// Shorter list shown on the home page.
export const faqs = [
  faqGroups[0].items[0],
  faqGroups[0].items[1],
  faqGroups[0].items[2],
  faqGroups[1].items[0],
  faqGroups[2].items[0],
  faqGroups[2].items[2],
  faqGroups[3].items[0],
]

export const allFaqs = faqGroups.flatMap((g) => g.items)
