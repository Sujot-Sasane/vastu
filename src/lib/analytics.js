// GA4 via gtag. Loads only when VITE_GA_ID is set, so local dev and preview
// builds send nothing. Page views on route changes are covered by GA4's
// enhanced measurement (browser-history events), which is on by default.
const gaId = import.meta.env.VITE_GA_ID

export function initAnalytics() {
  if (!gaId || typeof window === 'undefined' || window.gtag) return
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', gaId)

  // Every tel: and WhatsApp link on the site is tracked from one listener.
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]')
    if (!a) return
    const href = a.getAttribute('href')
    if (href.startsWith('tel:')) track('click_call', { link_url: href })
    else if (href.includes('wa.me/')) track('click_whatsapp', { link_url: href.split('?')[0] })
  })
}

export function track(event, params = {}) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', event, { page_path: window.location.pathname, ...params })
  }
}

// First-touch UTM parameters, kept for the session so the inquiry form can
// attach them to the lead even after the visitor has moved between pages.
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign']

export function captureUtm() {
  try {
    const q = new URLSearchParams(window.location.search)
    if (UTM_KEYS.some((k) => q.get(k)) && !sessionStorage.getItem('utm')) {
      sessionStorage.setItem('utm', JSON.stringify(Object.fromEntries(UTM_KEYS.map((k) => [k, q.get(k) || '']))))
    }
  } catch {
    // storage unavailable (private mode) — leads simply arrive without UTM
  }
}

export function getUtm() {
  try {
    return JSON.parse(sessionStorage.getItem('utm')) || {}
  } catch {
    return {}
  }
}
