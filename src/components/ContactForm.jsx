import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { serviceOptions, propertyTypes, modeOptions, timeOptions } from '../data/formOptions'
import { contact, whatsappLink } from '../data/contact'
import { getUtm } from '../lib/analytics'

// Where leads are saved (e.g. a Google Apps Script web app writing to a Sheet;
// see docs/SETUP.md). Without it, the form still opens WhatsApp.
const leadEndpoint = import.meta.env.VITE_LEAD_ENDPOINT

const initialState = {
  name: '',
  phone: '',
  area: '',
  service: '',
  property: '',
  mode: '',
  time: '',
  message: '',
}

export default function ContactForm({ defaultService = '' }) {
  const [form, setForm] = useState({ ...initialState, service: defaultService })
  const [errors, setErrors] = useState({})
  const navigate = useNavigate()
  const { pathname } = useLocation()

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  function validate() {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    const digits = form.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
    if (!/^[6-9]\d{9}$/.test(digits)) next.phone = 'Please enter a valid 10-digit mobile number.'
    if (!form.service) next.service = 'Please choose a service.'
    setErrors(next)
    return Object.keys(next).length === 0 ? digits : null
  }

  function handleSubmit(e) {
    e.preventDefault()
    const mobile = validate()
    if (!mobile) return

    const lead = {
      ...form,
      phone: mobile,
      page: window.location.origin + pathname,
      submittedAt: new Date().toISOString(),
      ...getUtm(),
    }

    // Save first, without waiting: keepalive lets the request finish even as
    // the page changes. text/plain avoids a CORS preflight on Apps Script.
    if (leadEndpoint) {
      fetch(leadEndpoint, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(lead),
      }).catch(() => {})
    }

    const details = [
      `Name: ${form.name}`,
      `Mobile: ${mobile}`,
      form.area && `City / Area: ${form.area}`,
      `Service: ${form.service}`,
      form.property && `Property: ${form.property}`,
      form.mode && `Preferred mode: ${form.mode}`,
      form.time && `Preferred time: ${form.time}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n')
    const text = `Namaste, I would like to book a consultation with ${contact.shortBrand}.\n\n${details}`

    // Opened synchronously from the click so pop-up blockers allow it.
    window.open(whatsappLink(text), '_blank', 'noopener')
    navigate('/thank-you', { state: { whatsappText: text, name: form.name } })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" error={errors.name}>
          <input id="name" name="name" type="text" value={form.name} onChange={handleChange} autoComplete="name" className={inputClasses} aria-invalid={!!errors.name} />
        </Field>
        <Field label="Mobile number" htmlFor="phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            placeholder="10-digit mobile"
            value={form.phone}
            onChange={handleChange}
            autoComplete="tel"
            className={inputClasses}
            aria-invalid={!!errors.phone}
          />
        </Field>
        <Field label="City / Area" htmlFor="area">
          <input id="area" name="area" type="text" placeholder="e.g. Baner, Pune" value={form.area} onChange={handleChange} autoComplete="address-level2" className={inputClasses} />
        </Field>
        <Field label="Service" htmlFor="service" error={errors.service}>
          <Select id="service" value={form.service} onChange={handleChange} options={serviceOptions} placeholder="Select a service" invalid={!!errors.service} />
        </Field>
        <Field label="Property type" htmlFor="property">
          <Select id="property" value={form.property} onChange={handleChange} options={propertyTypes} placeholder="Select (optional)" />
        </Field>
        <Field label="Preferred mode" htmlFor="mode">
          <Select id="mode" value={form.mode} onChange={handleChange} options={modeOptions} placeholder="Select (optional)" />
        </Field>
        <Field label="Preferred time to call" htmlFor="time">
          <Select id="time" value={form.time} onChange={handleChange} options={timeOptions} placeholder="Select (optional)" />
        </Field>
      </div>

      <Field label="Message (size of property, concern)" htmlFor="message">
        <textarea id="message" name="message" rows={4} value={form.message} onChange={handleChange} className={inputClasses} />
      </Field>

      <button
        type="submit"
        className="w-full rounded-full border border-gold-500 bg-maroon px-8 py-4 text-sm font-bold uppercase tracking-[0.14em] text-ivory-50 transition-colors hover:bg-gold-500 hover:text-brown-900 sm:w-auto"
      >
        Send Inquiry
      </button>
      <p className="text-sm text-brown-700">
        Your details are used only to reply to your inquiry. WhatsApp opens with your message ready to send.
      </p>
    </form>
  )
}

const inputClasses =
  'w-full rounded-sm border border-beige-300 bg-white/80 px-4 py-3 text-brown-900 placeholder:text-brown-700/50 focus:border-gold-500 focus:outline-none aria-[invalid=true]:border-red-700'

function Select({ id, value, onChange, options, placeholder, invalid = false }) {
  return (
    <select id={id} name={id} value={value} onChange={onChange} className={inputClasses} aria-invalid={invalid}>
      <option value="">{placeholder}</option>
      {options.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
    </select>
  )
}

function Field({ label, htmlFor, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-bold text-brown-900">
        {label}
      </label>
      {children}
      {error && <p className="text-sm text-red-800">{error}</p>}
    </div>
  )
}
