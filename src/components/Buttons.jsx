import { Link } from 'react-router-dom'
import { IconWhatsapp } from './icons'
import { whatsappLink } from '../data/contact'

const base =
  'inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold uppercase tracking-[0.14em] transition-colors sm:w-auto'

export function BookButton({ to = '/contact', children = 'Book Consultation', className = '' }) {
  return (
    <Link
      to={to}
      className={`${base} btn-shine border border-gold-400 bg-gold-500 text-brown-900 hover:bg-gold-300 ${className}`}
    >
      {children}
    </Link>
  )
}

export function WhatsappButton({ text, children = 'WhatsApp Now', className = '' }) {
  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noreferrer"
      className={`${base} bg-[#1f8f4a] text-white hover:bg-[#187a3e] ${className}`}
    >
      <IconWhatsapp className="h-5 w-5" />
      {children}
    </a>
  )
}
