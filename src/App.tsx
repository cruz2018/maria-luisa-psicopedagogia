import './index.css'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import ServicesSection from './components/ServicesSection'
import MethodSection from './components/MethodSection'
import TrustSection from './components/TrustSection'
import ContactSection from './components/ContactSection'
import WhatsAppButton from './components/WhatsAppButton'
import CookieBanner from './components/CookieBanner'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:text-white focus:text-sm focus:font-semibold"
        style={{ backgroundColor: 'var(--color-sage-500)' }}
      >
        Saltar al contenido principal
      </a>

      <Header />

      <main id="main-content">
        <HeroSection />
        <ServicesSection />
        <MethodSection />
        <TrustSection />
        <ContactSection />
      </main>

      <Footer />
      <WhatsAppButton />
      <CookieBanner />
    </>
  )
}
