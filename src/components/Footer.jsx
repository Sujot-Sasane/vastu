import { Link } from 'react-router-dom'
import { contact, social, disclaimer, guidanceDisclaimer } from '../data/contact'
import { servicePages } from '../data/servicePages'

const pagesNav = [
  ['/about-prashant-mane', 'About Prashant Mane'],
  ['/services', 'Services & Fees'],
  ['/vastu-course-online', 'Vastu Course'],
  ['/faq', 'FAQ'],
  ['/contact', 'Contact & Booking'],
  ['/privacy-policy', 'Privacy Policy'],
  ['/terms-and-refund', 'Terms & Refund'],
  ['/disclaimer', 'Disclaimer'],
]

const socialLabels = {
  googleBusiness: 'Google',
  instagram: 'Instagram',
  youtube: 'YouTube',
  facebook: 'Facebook',
  linkedin: 'LinkedIn',
  justdial: 'Justdial',
}

export default function Footer() {
  const profiles = Object.entries(social).filter(([, url]) => url)

  return (
    <footer className="bg-brown-900 text-ivory-100">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img src="/images/logo-mark.webp" alt="" width="64" height="64" className="h-16 w-16" loading="lazy" />
            <p className="mt-4 font-serif text-2xl text-ivory-50">{contact.brand}</p>
            <p className="mt-2 text-sm italic text-gold-300">{contact.tagline}</p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Services</p>
            <ul className="mt-4 space-y-2 text-base">
              {servicePages.map((p) => (
                <li key={p.slug}>
                  <Link to={`/${p.slug}`} className="hover:text-gold-300">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">SukhVastu</p>
            <ul className="mt-4 space-y-2 text-base">
              {pagesNav.map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="hover:text-gold-300">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">Contact</p>
            <address className="mt-4 space-y-2 text-base not-italic">
              <p className="text-ivory-50">{contact.brand}</p>
              {contact.streetAddress && <p>{contact.streetAddress}</p>}
              <p>
                {contact.location}
                {contact.postalCode && ` ${contact.postalCode}`}
              </p>
              <p>
                <a href={`tel:${contact.phoneTel}`} className="hover:text-gold-300">
                  {contact.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`https://wa.me/${contact.whatsappNumber}`} className="hover:text-gold-300">
                  WhatsApp us
                </a>
              </p>
              {contact.email && (
                <p>
                  <a href={`mailto:${contact.email}`} className="hover:text-gold-300">
                    {contact.email}
                  </a>
                </p>
              )}
            </address>
            {profiles.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-3 text-sm">
                {profiles.map(([key, url]) => (
                  <li key={key}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-gold-500/50 px-3 py-1 hover:text-gold-300"
                    >
                      {socialLabels[key]}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="gold-rule mt-12 opacity-40" />

        <div className="mt-8 space-y-2 text-sm text-ivory-100/85">
          <p>{guidanceDisclaimer}</p>
          <p>{disclaimer}</p>
          <p>
            © {new Date().getFullYear()} {contact.brand}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
