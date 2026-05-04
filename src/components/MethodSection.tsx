import { IconClipboard, IconUsers, IconHeart, IconTrendingUp } from './icons'

const steps = [
  {
    number: '01',
    icon: IconClipboard,
    title: 'Evaluación inicial',
    description:
      'Realizamos una primera sesión de evaluación para conocer el perfil del alumno, sus dificultades, sus fortalezas y los objetivos a conseguir.',
  },
  {
    number: '02',
    icon: IconUsers,
    title: 'Plan personalizado',
    description:
      'Diseñamos un plan de trabajo adaptado específicamente a las necesidades del alumno, con objetivos claros y actividades acordes a su ritmo.',
  },
  {
    number: '03',
    icon: IconHeart,
    title: 'Sesiones individuales',
    description:
      'Trabajamos en sesiones individuales en un entorno de confianza y calma, donde el alumno puede aprender sin presión ni juicio.',
  },
  {
    number: '04',
    icon: IconTrendingUp,
    title: 'Seguimiento y resultados',
    description:
      'Evaluamos el progreso de forma continua y ajustamos el plan cuando es necesario, manteniendo a las familias informadas en todo momento.',
  },
]

export default function MethodSection() {
  return (
    <section
      id="metodo"
      data-testid="method-section"
      className="w-full py-20 sm:py-24"
      style={{ backgroundColor: 'var(--color-cream)' }}
      aria-label="Método de trabajo"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: text */}
          <div>
            <p
              className="text-[12px] font-semibold uppercase tracking-widest mb-3"
              style={{ color: 'var(--color-sage-500)' }}
            >
              Método
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] mb-5"
              style={{ color: 'var(--color-ink-900)' }}
            >
              Un proceso cercano, estructurado y eficaz
            </h2>
            <p
              className="text-[16px] sm:text-[17px] leading-relaxed"
              style={{ color: 'var(--color-ink-500)' }}
            >
              Mi forma de trabajar combina rigor psicopedagógico con un trato
              humano y cercano. Cada alumno recibe la atención que necesita,
              sin comparaciones ni presión, avanzando a su propio ritmo.
            </p>
            <p
              className="mt-4 text-[16px] sm:text-[17px] leading-relaxed"
              style={{ color: 'var(--color-ink-500)' }}
            >
              El objetivo no es solo mejorar las notas, sino que el alumno
              adquiera herramientas propias para estudiar mejor de forma
              autónoma e independiente.
            </p>
          </div>

          {/* Right: steps */}
          <div className="flex flex-col gap-5">
            {steps.map(({ number, icon: Icon, title, description }) => (
              <div
                key={number}
                data-testid={`method-step-${number}`}
                className="flex gap-5 p-5 rounded-2xl"
                style={{
                  backgroundColor: 'var(--color-stone)',
                  border: '1px solid var(--color-stone-200)',
                }}
              >
                <div className="flex-shrink-0 flex flex-col items-center gap-1.5 pt-0.5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: 'var(--color-sage-50)', color: 'var(--color-sage-500)' }}
                  >
                    <Icon className="w-4.5 h-4.5" aria-hidden />
                  </div>
                  <span
                    className="text-[11px] font-bold"
                    style={{ color: 'var(--color-sage-400)' }}
                    aria-hidden="true"
                  >
                    {number}
                  </span>
                </div>
                <div>
                  <h3
                    className="text-[15px] font-semibold mb-1.5"
                    style={{ color: 'var(--color-ink-900)' }}
                  >
                    {title}
                  </h3>
                  <p
                    className="text-[14px] leading-relaxed"
                    style={{ color: 'var(--color-ink-500)' }}
                  >
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
