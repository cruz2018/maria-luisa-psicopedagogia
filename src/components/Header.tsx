import { useState } from 'react'
import { IconMenu, IconX } from './icons'

const WHATSAPP_NUMBER = '34608628989'
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hola María Luisa, me gustaría recibir información sobre apoyo educativo.'
)

const navLinks = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#metodo', label: 'Método' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      data-testid="header"
      className="sticky top-0 z-50 w-full bg-cream/95 backdrop-blur-sm border-b border-stone-200"
      style={{ borderColor: 'var(--color-stone-200)' }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 sm:h-18">
          <a
            href="#inicio"
            className="flex flex-col leading-tight group"
            aria-label="María Luisa Parrado Orienta – inicio"
          >
            <span className="text-[15px] font-semibold text-ink-900 tracking-tight transition-colors duration-200 group-hover:text-sage-600"
              style={{ color: 'var(--color-ink-900)' }}>
              María Luisa Parrado
            </span>
            <span className="text-[12px] font-medium uppercase tracking-widest"
              style={{ color: 'var(--color-sage-500)' }}>
              Psicopedagoga
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Navegación principal">
            {navLinks.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="text-[14px] font-medium transition-colors duration-200"
                style={{ color: 'var(--color-ink-500)' }}
                onMouseEnter={e => ((e.target as HTMLElement).style.color = 'var(--color-ink-900)')}
                onMouseLeave={e => ((e.target as HTMLElement).style.color = 'var(--color-ink-500)')}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="header-whatsapp-cta"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-semibold text-white transition-all duration-200"
              style={{ backgroundColor: 'var(--color-sage-500)' }}
              onMouseEnter={e => ((e.target as HTMLElement).style.backgroundColor = 'var(--color-sage-600)')}
              onMouseLeave={e => ((e.target as HTMLElement).style.backgroundColor = 'var(--color-sage-500)')}
            >
              Hablar por WhatsApp
            </a>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            data-testid="mobile-menu-toggle"
            className="md:hidden p-2 rounded-lg transition-colors duration-150"
            style={{ color: 'var(--color-ink-700)' }}
            onClick={() => setMenuOpen(v => !v)}
          >
            {menuOpen ? <IconX className="w-5 h-5" /> : <IconMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          data-testid="mobile-menu"
          className="md:hidden border-t px-5 py-4 flex flex-col gap-1"
          style={{ borderColor: 'var(--color-stone-200)', backgroundColor: 'var(--color-cream)' }}
        >
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="block py-2.5 text-[15px] font-medium"
              style={{ color: 'var(--color-ink-700)' }}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="mobile-whatsapp-cta"
            className="mt-3 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-[14px] font-semibold text-white"
            style={{ backgroundColor: 'var(--color-sage-500)' }}
            onClick={() => setMenuOpen(false)}
          >
            Hablar por WhatsApp
          </a>
        </div>
      )}
    </header>
  )
}
