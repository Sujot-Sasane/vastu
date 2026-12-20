import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Seo from '../components/Seo'
import { WhatsappButton } from '../components/Buttons'
import { contact } from '../data/contact'
import { track } from '../lib/analytics'

export default function ThankYou() {
  const { state } = useLocation()

  // The GA4 conversion fires here, and only after a real form submission.
  useEffect(() => {
    if (state?.whatsappText) track('form_submit')
  }, [state])

  return (
    <section className="flex min-h-[75vh] items-center justify-center px-5 pb-20 pt-32 text-center">
      <Seo path="/thank-you" />
      <div className="max-w-xl">
        <h1 className="text-heading font-serif text-4xl sm:text-5xl">
          Thank you{state?.name ? `, ${state.name}` : ''}
        </h1>
        <div className="gold-rule mx-auto mt-6 w-16" />
        <p className="mt-6 text-lg text-brown-800">
          Your inquiry has reached {contact.brand}. If WhatsApp did not open, tap the button below to send your
          details. You can also call {contact.phoneDisplay}.
        </p>
        <p className="mt-4 text-base text-brown-700">
          To help us guide you faster, share a photo of your floor plan, the main-door direction and your city on
          WhatsApp.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <WhatsappButton text={state?.whatsappText}>Send on WhatsApp</WhatsappButton>
          <Link to="/" className="font-bold text-copper hover:underline">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  )
}
