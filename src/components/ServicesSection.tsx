import {
  IconBookOpen,
  IconGraduationCap,
  IconTarget,
  IconBrain,
  IconCalendar,
  IconTrendingUp,
} from './icons'

const services = [
  {
    icon: IconBookOpen,
    title: 'Técnicas de estudio',
    description:
      'Aprendemos métodos y estrategias de estudio eficaces adaptadas a cada alumno: mapas mentales, resúmenes, esquemas y organización del material.',
  },
  {
    icon: IconGraduationCap,
    title: 'Apoyo escolar',
    description:
      'Refuerzo personalizado de las asignaturas escolares para superar dificultades, consolidar conceptos y mejorar el rendimiento académico.',
  },
  {
    icon: IconTarget,
    title: 'Orientación educativa',
    description:
      'Orientación y acompañamiento para tomar decisiones académicas acertadas, conocer el perfil de aprendizaje y descubrir el potencial del alumno.',
  },
  {
    icon: IconCalendar,
    title: 'Organización y planificación',
    description:
      'Aprendemos a gestionar el tiempo, crear rutinas de estudio y organizar tareas y exámenes para reducir el estrés y mejorar el rendimiento.',
  },
  {
    icon: IconBrain,
    title: 'Atención y concentración',
    description:
      'Trabajamos estrategias para mejorar el foco, reducir distracciones y mantener la concentración durante el estudio y en clase.',
  },
  {
    icon: IconTrendingUp,
    title: 'Refuerzo educativo',
    description:
      'Apoyo intensivo para alumnos con dificultades de aprendizaje, retrasos curriculares o necesidades educativas especiales.',
  },
]

export default function ServicesSection() {
  return (
    <section
      id="servicios"
      data-testid="services-section"
      className="w-full py-20 sm:py-24"
      style={{ backgroundColor: 'var(--color-stone)' }}
      aria-label="Servicios"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">

        <div className="text-center mb-14">
          <p
            className="text-[12px] font-semibold uppercase tracking-widest mb-3"
            style={{ color: 'var(--color-sage-500)' }}
          >
            Servicios
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15]"
            style={{ color: 'var(--color-ink-900)' }}
          >
            ¿En qué puedo ayudar<br className="hidden sm:block" /> a tu hijo o hija?
          </h2>
          <p
            className="mt-4 text-[16px] sm:text-[17px] leading-relaxed max-w-2xl mx-auto"
            style={{ color: 'var(--color-ink-500)' }}
          >
            Cada alumno es diferente. Por eso trabajo de forma personalizada,
            identificando las necesidades concretas de cada niño o adolescente
            para diseñar un plan de mejora a su medida.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              data-testid={`service-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
              className="flex flex-col gap-4 p-6 rounded-2xl transition-all duration-200"
              style={{
                backgroundColor: 'var(--color-cream)',
                border: '1px solid var(--color-stone-200)',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLElement
                el.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)'
                el.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLElement
                el.style.boxShadow = 'none'
                el.style.transform = 'none'
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: 'var(--color-sage-50)', color: 'var(--color-sage-500)' }}
              >
                <Icon className="w-5 h-5" aria-hidden />
              </div>
              <div>
                <h3
                  className="text-[16px] font-semibold mb-2"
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
            </article>
          ))}
        </div>

      </div>
    </section>
  )
}
