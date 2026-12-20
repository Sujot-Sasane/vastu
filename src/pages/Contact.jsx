import Seo from '../components/Seo'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import ContactForm from '../components/ContactForm'
import { IconWhatsapp } from '../components/icons'
import { contact } from '../data/contact'

export default function Contact() {
  return (
    <>
      <Seo path="/contact" />
      <PageHero
        path="/contact"
        eyebrow="Get In Touch"
        title="Book Your Consultation with SukhVastu"
        lead={`Call or WhatsApp ${contact.phoneShort}, or send the form and we will get back to you.`}
      />

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-16 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div className="space-y-9">
              <ContactBlock label="Call">
                <a href={`tel:${contact.phoneTel}`} className="font-serif text-2xl text-brown-900 hover:text-copper">
                  {contact.phoneDisplay}
                </a>
              </ContactBlock>

              <ContactBlock label="WhatsApp">
                <a
                  href={`https://wa.me/${contact.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-serif text-2xl text-brown-900 hover:text-copper"
                >
                  <IconWhatsapp className="h-5 w-5 text-[#1f8f4a]" />
                  {contact.phoneDisplay}
                </a>
              </ContactBlock>

              {contact.email && (
                <ContactBlock label="Email">
                  <a href={`mailto:${contact.email}`} className="font-serif text-2xl text-brown-900 hover:text-copper">
                    {contact.email}
                  </a>
                </ContactBlock>
              )}

              <ContactBlock label="Office">
                <address className="font-serif text-2xl not-italic text-brown-900">
                  {contact.streetAddress && (
                    <>
                      {contact.streetAddress}
                      <br />
                    </>
                  )}
                  {contact.location}
                  {contact.postalCode && ` ${contact.postalCode}`}
                </address>
              </ContactBlock>

              {contact.hours && (
                <ContactBlock label="Hours">
                  <p className="text-lg text-brown-800">{contact.hours}</p>
                </ContactBlock>
              )}

              <ContactBlock label="Areas served">
                <p className="text-lg text-brown-800">{contact.areasServed.join(', ')}, and more.</p>
                <p className="mt-1 text-base text-brown-700">{contact.serviceArea}.</p>
              </ContactBlock>

              <ContactBlock label="Languages">
                <p className="text-lg text-brown-800">{contact.languages.join(', ')}</p>
              </ContactBlock>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-md border border-beige-300 bg-white/60 p-6 sm:p-10">
              <h2 className="text-heading font-serif text-3xl">Send an Inquiry</h2>
              <p className="mb-8 mt-2 text-base text-brown-800">
                We save your inquiry and open WhatsApp with your details ready to send.
              </p>
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}

function ContactBlock({ label, children }) {
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.15em] text-gold-700">{label}</p>
      <div className="mt-2">{children}</div>
    </div>
  )
}
