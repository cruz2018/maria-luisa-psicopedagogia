import { useState, type FormEvent } from 'react'
import { IconWhatsApp, IconMail, IconMapPin, IconPhone } from './icons'

const WHATSAPP_NUMBER = '34608628989'
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hola María Luisa, me gustaría recibir información sobre apoyo educativo.'
)

const cursos = [
  '1.º Primaria', '2.º Primaria', '3.º Primaria', '4.º Primaria',
  '5.º Primaria', '6.º Primaria',
  '1.º ESO', '2.º ESO', '3.º ESO', '4.º ESO',
  '1.º Bachillerato', '2.º Bachillerato', 'Otro',
]

const necesidades = [
  'Técnicas de estudio',
  'Apoyo escolar',
  'Organización y planificación',
  'Atención y concentración',
  'Orientación educativa',
  'Refuerzo educativo',
]

type FormData = {
  nombre: string
  telefono: string
  email: string
  edadAlumno: string
  cursoEscolar: string
  necesidades: string[]
  mensaje: string
}

type FormErrors = Partial<Record<keyof FormData, string>>

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.nombre.trim()) errors.nombre = 'El nombre es obligatorio.'
  if (!data.telefono.trim()) {
    errors.telefono = 'El teléfono es obligatorio.'
  } else if (!/^[+\d\s()-]{7,}$/.test(data.telefono.trim())) {
    errors.telefono = 'Introduce un teléfono válido.'
  }
  if (!data.email.trim()) {
    errors.email = 'El email es obligatorio.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = 'Introduce un email válido.'
  }
  if (!data.cursoEscolar) errors.cursoEscolar = 'Selecciona el curso escolar.'
  return errors
}

const EMPTY_FORM: FormData = {
  nombre: '',
  telefono: '',
  email: '',
  edadAlumno: '',
  cursoEscolar: '',
  necesidades: [],
  mensaje: '',
}

type SubmitState = 'idle' | 'success' | 'error'

export default function ContactSection() {
  const [form, setForm] = useState<FormData>(EMPTY_FORM)
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({})
  const [submitState, setSubmitState] = useState<SubmitState>('idle')

  function handleChange(field: keyof FormData, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
    if (touched[field]) {
      const newErrors = validate({ ...form, [field]: value })
      setErrors(prev => ({ ...prev, [field]: newErrors[field] }))
    }
  }

  function handleNecesidadToggle(need: string) {
    setForm(prev => ({
      ...prev,
      necesidades: prev.necesidades.includes(need)
        ? prev.necesidades.filter(n => n !== need)
        : [...prev.necesidades, need],
    }))
  }

  function handleBlur(field: keyof FormData) {
    setTouched(prev => ({ ...prev, [field]: true }))
    const newErrors = validate(form)
    setErrors(prev => ({ ...prev, [field]: newErrors[field] }))
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const allTouched = Object.keys(form).reduce(
      (acc, k) => ({ ...acc, [k]: true }),
      {} as Partial<Record<keyof FormData, boolean>>
    )
    setTouched(allTouched)
    const newErrors = validate(form)
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    // Simulate a successful submission (replace with real API call)
    setSubmitState('success')
    setForm(EMPTY_FORM)
    setTouched({})
    setErrors({})
  }

  const inputBase =
    'w-full px-4 py-3 rounded-xl text-[14px] outline-none transition-all duration-150 border'
  const inputStyle = (field: keyof FormData) => ({
    borderColor: errors[field] ? '#ef4444' : 'var(--color-stone-300)',
    backgroundColor: 'var(--color-cream)',
    color: 'var(--color-ink-900)',
  })

  return (
    <section
      id="contacto"
      data-testid="contact-section"
      className="w-full py-20 sm:py-24"
      style={{ backgroundColor: 'var(--color-cream)' }}
      aria-label="Contacto"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12">

        <div className="text-center mb-14">
          <p
            className="text-[12px] font-semibold uppercase tracking-widest mb-3"
            style={{ color: 'var(--color-sage-500)' }}
          >
            Contacto
          </p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15]"
            style={{ color: 'var(--color-ink-900)' }}
          >
            Da el primer paso hoy
          </h2>
          <p
            className="mt-4 text-[16px] sm:text-[17px] leading-relaxed max-w-xl mx-auto"
            style={{ color: 'var(--color-ink-500)' }}
          >
            Cuéntame la situación de tu hijo o hija y buscamos juntos la mejor forma de ayudarle.
            Sin compromiso.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Contact info */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div
              className="p-6 rounded-2xl flex flex-col gap-5"
              style={{
                backgroundColor: 'var(--color-stone)',
                border: '1px solid var(--color-stone-200)',
              }}
            >
              <h3
                className="text-[16px] font-semibold"
                style={{ color: 'var(--color-ink-900)' }}
              >
                Información de contacto
              </h3>

              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-3.5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: 'var(--color-sage-50)', color: 'var(--color-sage-500)' }}
                  >
                    <IconMapPin className="w-4 h-4" aria-hidden />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold" style={{ color: 'var(--color-ink-900)' }}>
                      Ubicación
                    </p>
                    <p className="text-[13px]" style={{ color: 'var(--color-ink-500)' }}>
                      Chiclana de la Frontera, Cádiz
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: 'var(--color-sage-50)', color: 'var(--color-sage-500)' }}
                  >
                    <IconPhone className="w-4 h-4" aria-hidden />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold" style={{ color: 'var(--color-ink-900)' }}>
                      Teléfono / WhatsApp
                    </p>
                    <a
                      href="tel:+34608628989"
                      className="text-[13px] transition-colors duration-150"
                      style={{ color: 'var(--color-sage-600)' }}
                    >
                      +34 608 628 989
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: 'var(--color-sage-50)', color: 'var(--color-sage-500)' }}
                  >
                    <IconMail className="w-4 h-4" aria-hidden />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold" style={{ color: 'var(--color-ink-900)' }}>
                      Email
                    </p>
                    <a
                      href="mailto:info@marialuisaparrado.com"
                      className="text-[13px] transition-colors duration-150 break-all"
                      style={{ color: 'var(--color-sage-600)' }}
                    >
                      info@marialuisaparrado.com
                    </a>
                  </div>
                </div>
              </div>

              <div
                className="pt-4 border-t"
                style={{ borderColor: 'var(--color-stone-200)' }}
              >
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-whatsapp-cta"
                  className="flex items-center justify-center gap-2.5 w-full py-3 rounded-xl text-[14px] font-semibold text-white transition-all duration-200"
                  style={{ backgroundColor: 'var(--color-sage-500)' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-sage-600)')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-sage-500)')}
                >
                  <IconWhatsApp className="w-5 h-5" aria-hidden />
                  Hablar por WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitState === 'success' ? (
              <div
                data-testid="contact-form-success"
                className="flex flex-col items-center justify-center gap-4 py-16 text-center rounded-2xl"
                style={{
                  backgroundColor: 'var(--color-sage-50)',
                  border: '1px solid var(--color-sage-200)',
                }}
                role="alert"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'var(--color-sage-100)', color: 'var(--color-sage-600)' }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                    className="w-7 h-7" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="text-[20px] font-bold" style={{ color: 'var(--color-ink-900)' }}>
                  ¡Mensaje enviado!
                </h3>
                <p className="text-[15px] max-w-sm" style={{ color: 'var(--color-ink-500)' }}>
                  Gracias por ponerte en contacto. Te responderé a la mayor brevedad posible.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitState('idle')}
                  className="mt-2 px-5 py-2.5 rounded-xl text-[14px] font-medium transition-colors duration-150"
                  style={{
                    backgroundColor: 'var(--color-cream)',
                    color: 'var(--color-ink-700)',
                    border: '1px solid var(--color-stone-300)',
                  }}
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form
                data-testid="contact-form"
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5"
              >
                {/* Row: Nombre + Teléfono */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-nombre"
                      className="text-[13px] font-semibold"
                      style={{ color: 'var(--color-ink-700)' }}
                    >
                      Nombre <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-nombre"
                      data-testid="field-nombre"
                      type="text"
                      autoComplete="name"
                      placeholder="Tu nombre"
                      value={form.nombre}
                      onChange={e => handleChange('nombre', e.target.value)}
                      onBlur={() => handleBlur('nombre')}
                      aria-required="true"
                      aria-invalid={!!errors.nombre}
                      aria-describedby={errors.nombre ? 'error-nombre' : undefined}
                      className={inputBase}
                      style={inputStyle('nombre')}
                    />
                    {errors.nombre && (
                      <p id="error-nombre" role="alert" className="text-[12px]" style={{ color: '#ef4444' }}>
                        {errors.nombre}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-telefono"
                      className="text-[13px] font-semibold"
                      style={{ color: 'var(--color-ink-700)' }}
                    >
                      Teléfono <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-telefono"
                      data-testid="field-telefono"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+34 600 000 000"
                      value={form.telefono}
                      onChange={e => handleChange('telefono', e.target.value)}
                      onBlur={() => handleBlur('telefono')}
                      aria-required="true"
                      aria-invalid={!!errors.telefono}
                      aria-describedby={errors.telefono ? 'error-telefono' : undefined}
                      className={inputBase}
                      style={inputStyle('telefono')}
                    />
                    {errors.telefono && (
                      <p id="error-telefono" role="alert" className="text-[12px]" style={{ color: '#ef4444' }}>
                        {errors.telefono}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-[13px] font-semibold"
                    style={{ color: 'var(--color-ink-700)' }}
                  >
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    data-testid="field-email"
                    type="email"
                    autoComplete="email"
                    placeholder="tu@email.com"
                    value={form.email}
                    onChange={e => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={inputBase}
                    style={inputStyle('email')}
                  />
                  {errors.email && (
                    <p id="error-email" role="alert" className="text-[12px]" style={{ color: '#ef4444' }}>
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Row: Edad + Curso */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-edad"
                      className="text-[13px] font-semibold"
                      style={{ color: 'var(--color-ink-700)' }}
                    >
                      Edad del alumno
                    </label>
                    <input
                      id="contact-edad"
                      data-testid="field-edad"
                      type="text"
                      placeholder="Ej: 12 años"
                      value={form.edadAlumno}
                      onChange={e => handleChange('edadAlumno', e.target.value)}
                      className={inputBase}
                      style={inputStyle('edadAlumno')}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-curso"
                      className="text-[13px] font-semibold"
                      style={{ color: 'var(--color-ink-700)' }}
                    >
                      Curso escolar <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="contact-curso"
                      data-testid="field-curso"
                      value={form.cursoEscolar}
                      onChange={e => handleChange('cursoEscolar', e.target.value)}
                      onBlur={() => handleBlur('cursoEscolar')}
                      aria-required="true"
                      aria-invalid={!!errors.cursoEscolar}
                      aria-describedby={errors.cursoEscolar ? 'error-curso' : undefined}
                      className={inputBase}
                      style={{ ...inputStyle('cursoEscolar'), appearance: 'auto' }}
                    >
                      <option value="">Selecciona el curso</option>
                      {cursos.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {errors.cursoEscolar && (
                      <p id="error-curso" role="alert" className="text-[12px]" style={{ color: '#ef4444' }}>
                        {errors.cursoEscolar}
                      </p>
                    )}
                  </div>
                </div>

                {/* Necesidades */}
                <fieldset>
                  <legend
                    className="text-[13px] font-semibold mb-3"
                    style={{ color: 'var(--color-ink-700)' }}
                  >
                    ¿Qué necesita mejorar?
                  </legend>
                  <div
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                    data-testid="field-necesidades"
                  >
                    {necesidades.map(need => (
                      <label
                        key={need}
                        className="flex items-center gap-3 cursor-pointer p-3 rounded-xl transition-colors duration-150"
                        style={{
                          backgroundColor: form.necesidades.includes(need)
                            ? 'var(--color-sage-50)'
                            : 'var(--color-stone)',
                          border: `1px solid ${form.necesidades.includes(need) ? 'var(--color-sage-200)' : 'var(--color-stone-200)'}`,
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={form.necesidades.includes(need)}
                          onChange={() => handleNecesidadToggle(need)}
                          className="rounded"
                          style={{ accentColor: 'var(--color-sage-500)' }}
                          aria-label={need}
                        />
                        <span
                          className="text-[13px] font-medium"
                          style={{ color: 'var(--color-ink-700)' }}
                        >
                          {need}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                {/* Mensaje */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-mensaje"
                    className="text-[13px] font-semibold"
                    style={{ color: 'var(--color-ink-700)' }}
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="contact-mensaje"
                    data-testid="field-mensaje"
                    placeholder="Cuéntame brevemente la situación de tu hijo o hija..."
                    rows={4}
                    value={form.mensaje}
                    onChange={e => handleChange('mensaje', e.target.value)}
                    className={`${inputBase} resize-none`}
                    style={inputStyle('mensaje')}
                  />
                </div>

                <p className="text-[12px]" style={{ color: 'var(--color-ink-300)' }}>
                  <span aria-hidden="true">*</span> Campos obligatorios. Tus datos se tratarán con total confidencialidad.
                </p>

                <button
                  type="submit"
                  data-testid="contact-form-submit"
                  className="w-full sm:w-auto sm:self-start py-3.5 px-8 rounded-xl text-[15px] font-semibold text-white transition-all duration-200 shadow-sm hover:shadow-md active:scale-[0.98]"
                  style={{ backgroundColor: 'var(--color-sage-500)' }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-sage-600)')}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-sage-500)')}
                >
                  Enviar solicitud
                </button>

                {submitState === 'error' && (
                  <p role="alert" className="text-[13px]" style={{ color: '#ef4444' }}>
                    Ha ocurrido un error. Por favor, inténtalo de nuevo.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
