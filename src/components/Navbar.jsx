import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { servicePages } from '../data/servicePages'
import { contact } from '../data/contact'

const links = [
  { to: '/about-prashant-mane', label: 'About' },
  { to: '/services', label: 'Services & Fees', dropdown: true },
  { to: '/vastu-course-online', label: 'Vastu Course' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const menuRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
    setMenu(false)
  }

  useEffect(() => {
    if (!menu) return undefined
    const onDown = (e) => {
      if (!menuRef.current?.contains(e.target)) setMenu(false)
    }
    const onKey = (e) => e.key === 'Escape' && setMenu(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [menu])

  const solid = scrolled || open
  const linkTone = (isActive) =>
    solid
      ? isActive
        ? 'text-copper'
        : 'text-brown-800 hover:text-copper'
      : isActive
        ? 'text-gold-300'
        : 'text-ivory-100/90 hover:text-gold-300'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? 'bg-ivory-50/95 shadow-[0_1px_0_0_rgba(201,162,39,0.35)] backdrop-blur-md'
          : 'bg-gradient-to-b from-ink/85 via-ink/55 to-transparent backdrop-blur-[2px]'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-8 lg:px-12"
      >
        <Link to="/" className="flex items-center gap-3 leading-tight">
          <img src="/images/logo-mark.webp" alt="SukhVastu logo" width="44" height="44" className="h-11 w-11 rounded-md" />
          <span className="flex flex-col">
            <span
              className={`font-serif text-xl font-bold tracking-[0.04em] transition-colors duration-500 sm:text-2xl ${
                solid ? 'text-heading' : 'text-ivory-50'
              }`}
            >
              {contact.shortBrand}
            </span>
            <span
              className={`text-[11px] italic tracking-[0.08em] transition-colors duration-500 sm:text-xs ${
                solid ? 'text-gold-700' : 'text-gold-300'
              }`}
            >
              by {contact.consultant}
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) =>
            link.dropdown ? (
              <div
                key={link.to}
                ref={menuRef}
                className="relative"
                onMouseEnter={() => setMenu(true)}
                onMouseLeave={() => setMenu(false)}
              >
                <button
                  type="button"
                  aria-expanded={menu}
                  aria-haspopup="true"
                  onClick={() => setMenu((v) => !v)}
                  className={`flex items-center gap-1 text-base font-medium transition-colors duration-500 ${linkTone(
                    pathname === '/services' || servicePages.some((p) => pathname === `/${p.slug}`),
                  )}`}
                >
                  {link.label}
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                    <path d="M5.5 7.5 10 12l4.5-4.5" stroke="currentColor" strokeWidth="1.6" fill="none" />
                  </svg>
                </button>
                {menu && (
                  <div className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3">
                    <ul className="rounded-md border border-beige-300 bg-ivory-50 py-2 shadow-xl">
                      <li>
                        <Link to="/services" className="block px-5 py-2 font-bold text-copper hover:bg-cream-200">
                          All services &amp; fees
                        </Link>
                      </li>
                      {servicePages.map((p) => (
                        <li key={p.slug}>
                          <Link to={`/${p.slug}`} className="block px-5 py-2 text-brown-800 hover:bg-cream-200">
                            {p.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-base font-medium transition-colors duration-500 ${linkTone(isActive)}`
                }
              >
                {link.label}
              </NavLink>
            ),
          )}
          <Link
            to="/contact"
            className="rounded-full border border-gold-500 bg-maroon px-6 py-2.5 text-sm font-bold uppercase tracking-[0.12em] text-ivory-50 transition-colors hover:bg-gold-500 hover:text-brown-900"
          >
            Book Consultation
          </Link>
        </div>

        <button
          type="button"
          className="flex flex-col gap-1.5 p-2 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {[open ? 'translate-y-[7.5px] rotate-45' : '', open ? 'opacity-0' : '', open ? '-translate-y-[7.5px] -rotate-45' : ''].map(
            (state, i) => (
              <span
                key={i}
                className={`block h-[1.5px] w-6 transition-all duration-300 ${solid ? 'bg-brown-900' : 'bg-ivory-50'} ${state}`}
              />
            ),
          )}
        </button>
      </nav>

      <div
        className={`grid overflow-hidden bg-ivory-50 transition-[grid-template-rows] duration-300 lg:hidden ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="flex max-h-[75vh] flex-col overflow-y-auto px-5 pb-6 pt-2 sm:px-8">
            <NavLink to="/" end className="border-b border-beige-300/70 py-3 text-base text-brown-800">
              Home
            </NavLink>
            {links.map((link) => (
              <div key={link.to} className="border-b border-beige-300/70">
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `block py-3 text-base ${isActive ? 'text-copper' : 'text-brown-800'}`
                  }
                >
                  {link.label}
                </NavLink>
                {link.dropdown && (
                  <ul className="mb-3 grid grid-cols-2 gap-x-4 gap-y-1 pl-3">
                    {servicePages.map((p) => (
                      <li key={p.slug}>
                        <Link to={`/${p.slug}`} className="block py-1.5 text-sm text-brown-700">
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
