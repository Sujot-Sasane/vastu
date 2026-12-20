import { useLocation } from 'react-router-dom'
import { servicePageBySlug } from '../data/servicePages'

// Pre-filled WhatsApp message for the page the visitor is on.
export default function useWhatsappText() {
  const { pathname } = useLocation()
  return (
    servicePageBySlug[pathname.slice(1)]?.whatsappText ??
    (pathname === '/vastu-course-online'
      ? 'Hi, I want details of the Vastu course.'
      : 'Hi, I want to book a Vastu consultation.')
  )
}
