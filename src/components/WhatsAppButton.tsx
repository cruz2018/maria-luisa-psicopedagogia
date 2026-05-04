import { IconWhatsApp } from './icons'

const WHATSAPP_NUMBER = '34608628989'
const WHATSAPP_MESSAGE = encodeURIComponent(
  'Hola María Luisa, me gustaría recibir información sobre apoyo educativo.'
)

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="whatsapp-floating-button"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full text-white text-[13px] font-semibold shadow-lg transition-all duration-200 hover:shadow-xl active:scale-95"
      style={{
        backgroundColor: '#25d366',
        boxShadow: '0 4px 20px rgba(37, 211, 102, 0.35)',
      }}
      onMouseEnter={e => ((e.currentTarget as HTMLElement).style.backgroundColor = '#20b859')}
      onMouseLeave={e => ((e.currentTarget as HTMLElement).style.backgroundColor = '#25d366')}
    >
      <IconWhatsApp className="w-5 h-5 flex-shrink-0" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
