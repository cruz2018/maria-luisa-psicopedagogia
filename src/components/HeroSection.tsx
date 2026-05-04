import heroImg from '../assets/images/maria_luisa_hero_01.png'
import { IconCheckCircle, IconArrowRight, IconWhatsApp } from './icons'

const WHATSAPP_NUMBER = '34608628989'
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hola María Luisa, me gustaría recibir información sobre apoyo educativo.'
)

const trustIndicators = [
  'Licenciada en Psicopedagogía',
  'Atención personalizada',
  'Técnicas de estudio',
  'Apoyo escolar',
]

export default function HeroSection() {
  return (
    <section
      id="inicio"
      data-testid="hero-section"
      className="w-full"
      style={{ backgroundColor: 'var(--color-cream)' }}
      aria-label="Presentación"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left: text content */}
          <div className="flex-1 flex flex-col items-start gap-6 text-left order-1">

            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12px] font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: 'var(--color-sage-50)',
                color: 'var(--color-sage-600)',
                border: '1px solid var(--color-sage-200)',
              }}
            >
              Psicopedagoga · Chiclana de la Frontera
            </div>

            {/* Headline */}
            <h1
              className="text-4xl sm:text-5xl font-bold leading-[1.1] tracking-tight"
              style={{ color: 'var(--color-ink-900)' }}
            >
              Apoyo educativo para mejorar la forma de estudiar
            </h1>

            {/* Subtitle */}
            <p
              className="text-lg sm:text-xl leading-relaxed max-w-lg"
              style={{ color: 'var(--color-ink-500)' }}
            >
              Técnicas de estudio, orientación educativa y apoyo escolar personalizado
              para niños y adolescentes en Chiclana.
            </p>

            {/* Trust indicators */}
            <ul
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 mt-1"
              aria-label="Indicadores de confianza"
            >
              {trustIndicators.map(indicator => (
                <li
                  key={indicator}
                  className="flex items-center gap-2.5 text-[14px] font-medium"
                  style={{ color: 'var(--color-ink-700)' }}
                >
                  <IconCheckCircle
                    className="w-4 h-4 flex-shrink-0"
                    aria-hidden
                    style={{ color: 'var(--color-sage-500)' } as React.CSSProperties}
                  />
                  {indicator}
                </li>
              ))}
            </ul>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-2 w-full sm:w-auto">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hero-cta-whatsapp"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl text-[15px] font-semibold text-white transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
                style={{ backgroundColor: 'var(--color-sage-500)' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-sage-600)')}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-sage-500)')}
              >
                <IconWhatsApp className="w-5 h-5" aria-hidden />
                Hablar por WhatsApp
              </a>

              <a
                href="#contacto"
                data-testid="hero-cta-contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-semibold transition-all duration-200"
                style={{
                  color: 'var(--color-ink-900)',
                  backgroundColor: 'transparent',
                  border: '1.5px solid var(--color-ink-100)',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.backgroundColor = 'var(--color-stone)'
                  el.style.borderColor = 'var(--color-stone-300)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.backgroundColor = 'transparent'
                  el.style.borderColor = 'var(--color-ink-100)'
                }}
              >
                Solicitar información
                <IconArrowRight className="w-4 h-4" aria-hidden />
              </a>
            </div>
          </div>

          {/* Right: hero image */}
          <div className="flex-1 flex justify-center lg:justify-end w-full order-2">
            <div
              className="relative w-full max-w-md lg:max-w-lg rounded-2xl overflow-hidden shadow-sm"
              style={{
                backgroundColor: 'var(--color-stone)',
                border: '1px solid var(--color-stone-200)',
              }}
            >
              <img
                src={heroImg}
                alt="Psicopedagoga ayudando a una alumna en un entorno de estudio tranquilo"
                loading="eager"
                data-testid="hero-image"
                className="w-full h-auto object-cover object-center rounded-2xl"
                style={{ display: 'block' }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
