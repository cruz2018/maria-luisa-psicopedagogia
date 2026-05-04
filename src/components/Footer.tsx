import { IconMapPin, IconPhone, IconMail } from './icons'

const WHATSAPP_NUMBER = '34608628989'
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hola María Luisa, me gustaría recibir información sobre apoyo educativo.'
)

const footerLinks = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#metodo', label: 'Método' },
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      data-testid="footer"
      className="w-full"
      style={{
        backgroundColor: 'var(--color-ink-900)',
        color: 'var(--color-ink-300)',
      }}
      aria-label="Pie de página"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">

          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div>
              <p className="text-[16px] font-semibold" style={{ color: '#ffffff' }}>
                María Luisa Parrado
              </p>
              <p className="text-[12px] font-medium uppercase tracking-widest mt-1" style={{ color: 'var(--color-sage-400)' }}>
                Psicopedagoga
              </p>
            </div>
            <p className="text-[14px] leading-relaxed max-w-xs">
              Apoyo educativo personalizado para niños y adolescentes en Chiclana de la Frontera, Cádiz.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="footer-whatsapp-cta"
              className="inline-flex items-center gap-2 w-fit text-[13px] font-semibold transition-colors duration-200"
              style={{ color: 'var(--color-sage-400)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-sage-300)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-sage-400)')}
            >
              Hablar por WhatsApp
            </a>
          </div>

          {/* Nav */}
          <div className="flex flex-col gap-4">
            <p className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: '#ffffff' }}>
              Navegación
            </p>
            <nav aria-label="Navegación de pie de página">
              <ul className="flex flex-col gap-2.5">
                {footerLinks.map(({ href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="text-[14px] transition-colors duration-150"
                      style={{ color: 'var(--color-ink-300)' }}
                      onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#ffffff')}
                      onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-ink-300)')}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <p className="text-[13px] font-semibold uppercase tracking-wider" style={{ color: '#ffffff' }}>
              Contacto
            </p>
            <ul className="flex flex-col gap-3.5">
              <li className="flex items-start gap-3">
                <IconMapPin className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden style={{ color: 'var(--color-sage-400)' } as React.CSSProperties} />
                <span className="text-[14px]">Chiclana de la Frontera, Cádiz, España</span>
              </li>
              <li className="flex items-start gap-3">
                <IconPhone className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden style={{ color: 'var(--color-sage-400)' } as React.CSSProperties} />
                <a
                  href="tel:+34608628989"
                  className="text-[14px] transition-colors duration-150"
                  style={{ color: 'var(--color-ink-300)' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#ffffff')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-ink-300)')}
                >
                  +34 608 628 989
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconMail className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden style={{ color: 'var(--color-sage-400)' } as React.CSSProperties} />
                <a
                  href="mailto:info@marialuisaparrado.com"
                  className="text-[14px] transition-colors duration-150 break-all"
                  style={{ color: 'var(--color-ink-300)' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#ffffff')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-ink-300)')}
                >
                  info@marialuisaparrado.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px]"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p>
            © {year} María Luisa Parrado Orienta. Todos los derechos reservados.
          </p>
          <div className="flex gap-5">
            <a
              href="#"
              className="transition-colors duration-150"
              style={{ color: 'var(--color-ink-300)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#ffffff')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-ink-300)')}
            >
              Política de privacidad
            </a>
            <a
              href="#"
              className="transition-colors duration-150"
              style={{ color: 'var(--color-ink-300)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = '#ffffff')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-ink-300)')}
            >
              Aviso legal
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
