import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingContact from './components/FloatingContact'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServicePage from './pages/ServicePage'
import Course from './pages/Course'
import Faq from './pages/Faq'
import Contact from './pages/Contact'
import ThankYou from './pages/ThankYou'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'
import { servicePages } from './data/servicePages'
import { legalPages } from './data/legal'
import { initAnalytics, captureUtm } from './lib/analytics'

function App() {
  useEffect(() => {
    captureUtm()
    initAnalytics()
  }, [])

  return (
    // pb-14 keeps the footer clear of the mobile sticky contact bar.
    <div className="flex min-h-screen flex-col pb-14 lg:pb-0">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-prashant-mane" element={<About />} />
          <Route path="/services" element={<Services />} />
          {servicePages.map((p) => (
            <Route key={p.slug} path={`/${p.slug}`} element={<ServicePage slug={p.slug} />} />
          ))}
          <Route path="/vastu-course-online" element={<Course />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/thank-you" element={<ThankYou />} />
          {Object.keys(legalPages).map((path) => (
            <Route key={path} path={path} element={<Legal path={path} />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  )
}

export default App
