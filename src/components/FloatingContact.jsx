import { Link } from 'react-router-dom'
import { contact, whatsappLink } from '../data/contact'
import { IconWhatsapp } from './icons'
import useWhatsappText from '../lib/useWhatsappText'

const phoneIcon = (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" strokeLinejoin="round" />
  </svg>
)

// Mobile: sticky bottom bar with three equal buttons (Call · WhatsApp · Book).
// Desktop: floating WhatsApp + Call buttons.
export default function FloatingContact() {
  const text = useWhatsappText()

  return (
    <>
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-gold-500/50 bg-brown-900 pb-[env(safe-area-inset-bottom)] text-ivory-50 lg:hidden"
      >
        <a href={`tel:${contact.phoneTel}`} className="flex h-14 items-center justify-center gap-2 text-sm font-bold">
          {phoneIcon}
          Call
        </a>
        <a
          href={whatsappLink(text)}
          target="_blank"
          rel="noreferrer"
          className="flex h-14 items-center justify-center gap-2 bg-[#1f8f4a] text-sm font-bold text-white"
        >
          <IconWhatsapp className="h-5 w-5" />
          WhatsApp
        </a>
        <Link to="/contact" className="flex h-14 items-center justify-center bg-gold-500 text-sm font-bold text-brown-900">
          Book
        </Link>
      </nav>

      <div className="fixed bottom-6 right-6 z-40 hidden flex-col gap-3 lg:flex">
        <a
          href={whatsappLink(text)}
          target="_blank"
          rel="noreferrer"
          className="relative flex h-14 items-center gap-2 rounded-full bg-[#1f8f4a] px-5 text-base font-bold text-white shadow-lg transition-transform hover:scale-105"
          aria-label="Chat on WhatsApp"
        >
          <span className="absolute inset-0 -z-10 rounded-full bg-[#1f8f4a] [animation:ring_2s_ease-out_infinite] motion-reduce:hidden" />
          <IconWhatsapp className="h-6 w-6" />
          WhatsApp
        </a>
        <a
          href={`tel:${contact.phoneTel}`}
          className="flex h-14 items-center justify-center gap-2 rounded-full bg-brown-900 px-5 text-base font-bold text-ivory-50 shadow-lg ring-1 ring-gold-400 transition-transform hover:scale-105"
          aria-label={`Call ${contact.phoneDisplay}`}
        >
          {phoneIcon}
          Call
        </a>
      </div>
    </>
  )
}
