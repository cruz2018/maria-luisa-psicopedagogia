import { IconStar, IconShield, IconCheckCircle } from './icons'

const credentials = [
  'Licenciada en Psicopedagogía',
  'Formación especializada en dificultades de aprendizaje',
  'Experiencia con niños y adolescentes de todas las edades',
  'Atención personalizada y seguimiento continuo',
  'Comunicación directa y transparente con las familias',
  'Sesiones en un entorno tranquilo y de confianza',
]

const testimonials = [
  {
    quote:
      'Mi hijo llegó a María Luisa sin saber cómo estudiar y completamente desmotivado. En pocos meses ganó confianza, organizó su tiempo y sus notas mejoraron mucho.',
    author: 'Madre de alumno de 3.º ESO',
    stars: 5,
  },
  {
    quote:
      'Por fin alguien que entendió el problema real de mi hija. María Luisa no solo trabajó las técnicas, sino también la autoestima y las ganas de aprender.',
    author: 'Padre de alumna de Primaria',
    stars: 5,
  },
  {
    quote:
      'Muy profesional y cercana. Nos explicaba cada semana cómo iba nuestra hija y qué trabajaban juntas. Notamos el cambio desde el primer mes.',
    author: 'Madre de alumna de 2.º ESO',
    stars: 5,
  },
]

export default function TrustSection() {
  return (
    <section
      id="sobre-mi"
      data-testid="trust-section"
      className="w-full py-20 sm:py-24"
      style={{ backgroundColor: 'var(--color-stone)' }}
      aria-label="Sobre mí y confianza"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">

        <div className="text-center mb-14">
          <p
            className="text-[12px] font-semibold uppercase tracking-widest mb-3"
            style={{ color: 'var(--color-sage-500)' }}
          >
            Sobre mí
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15]"
            style={{ color: 'var(--color-ink-900)' }}
          >
            Por qué confiar en mí
          </h2>
          <p
            className="mt-4 text-[16px] sm:text-[17px] leading-relaxed max-w-2xl mx-auto"
            style={{ color: 'var(--color-ink-500)' }}
          >
            Soy María Luisa Parrado, psicopedagoga en Chiclana de la Frontera.
            Llevo años ayudando a familias a entender mejor a sus hijos y a
            encontrar juntos el camino hacia el éxito académico y personal.
          </p>
        </div>

        {/* Two columns: credentials + testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* Credentials */}
          <div
            className="p-7 rounded-2xl"
            style={{
              backgroundColor: 'var(--color-cream)',
              border: '1px solid var(--color-stone-200)',
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'var(--color-sage-50)', color: 'var(--color-sage-500)' }}
              >
                <IconShield className="w-5 h-5" aria-hidden />
              </div>
              <h3
                className="text-[17px] font-semibold"
                style={{ color: 'var(--color-ink-900)' }}
              >
                Formación y compromiso
              </h3>
            </div>
            <ul className="flex flex-col gap-3.5">
              {credentials.map(item => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-[14px]"
                  style={{ color: 'var(--color-ink-700)' }}
                >
                  <IconCheckCircle
                    className="w-4 h-4 flex-shrink-0 mt-0.5"
                    aria-hidden
                    style={{ color: 'var(--color-sage-500)' } as React.CSSProperties}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Testimonials */}
          <div className="flex flex-col gap-5">
            {testimonials.map(({ quote, author, stars }) => (
              <figure
                key={author}
                data-testid={`testimonial-${author.replace(/\s+/g, '-').toLowerCase()}`}
                className="p-6 rounded-2xl"
                style={{
                  backgroundColor: 'var(--color-cream)',
                  border: '1px solid var(--color-stone-200)',
                }}
              >
                <div className="flex gap-0.5 mb-3" aria-label={`${stars} estrellas de 5`}>
                  {Array.from({ length: stars }).map((_, i) => (
                    <IconStar
                      key={i}
                      className="w-4 h-4"
                      aria-hidden
                      style={{ color: '#f59e0b' } as React.CSSProperties}
                    />
                  ))}
                </div>
                <blockquote
                  className="text-[14px] leading-relaxed mb-3 italic"
                  style={{ color: 'var(--color-ink-700)' }}
                >
                  "{quote}"
                </blockquote>
                <figcaption
                  className="text-[13px] font-semibold"
                  style={{ color: 'var(--color-ink-500)' }}
                >
                  — {author}
                </figcaption>
              </figure>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
