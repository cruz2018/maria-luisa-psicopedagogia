import { useState, useEffect } from 'react'
import { IconCookie, IconX } from './icons'

const STORAGE_KEY = 'ml-cookies-accepted'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) {
      const timer = setTimeout(() => setVisible(true), 800)
      return () => clearTimeout(timer)
    }
  }, [])

  function accept() {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    setVisible(false)
  }

  function dismiss() {
    localStorage.setItem(STORAGE_KEY, 'dismissed')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Aviso de cookies"
      data-testid="cookie-banner"
      className="fixed bottom-0 left-0 right-0 z-40 p-4 sm:p-5"
      style={{ pointerEvents: 'none' }}
    >
      <div
        className="max-w-xl mx-auto rounded-2xl px-5 py-4 flex items-start gap-4 shadow-lg"
        style={{
          backgroundColor: 'var(--color-cream)',
          border: '1px solid var(--color-stone-300)',
          pointerEvents: 'auto',
        }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
          style={{ backgroundColor: 'var(--color-sage-50)', color: 'var(--color-sage-500)' }}
        >
          <IconCookie className="w-4 h-4" aria-hidden />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-[13px] leading-relaxed" style={{ color: 'var(--color-ink-700)' }}>
            Usamos cookies propias para mejorar tu experiencia. Al continuar navegando aceptas
            nuestra{' '}
            <a
              href="#"
              className="underline underline-offset-2 transition-colors duration-150"
              style={{ color: 'var(--color-sage-600)' }}
            >
              política de cookies
            </a>
            .
          </p>
          <div className="flex gap-2.5 mt-3 flex-wrap">
            <button
              type="button"
              data-testid="cookie-accept"
              onClick={accept}
              className="px-4 py-1.5 rounded-lg text-[13px] font-semibold text-white transition-colors duration-150"
              style={{ backgroundColor: 'var(--color-sage-500)' }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-sage-600)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.backgroundColor = 'var(--color-sage-500)')}
            >
              Aceptar
            </button>
            <button
              type="button"
              data-testid="cookie-dismiss"
              onClick={dismiss}
              className="px-4 py-1.5 rounded-lg text-[13px] font-medium transition-colors duration-150"
              style={{
                color: 'var(--color-ink-500)',
                backgroundColor: 'var(--color-stone)',
                border: '1px solid var(--color-stone-300)',
              }}
            >
              Solo esenciales
            </button>
          </div>
        </div>

        <button
          type="button"
          aria-label="Cerrar aviso de cookies"
          data-testid="cookie-close"
          onClick={dismiss}
          className="flex-shrink-0 p-1 rounded-lg transition-colors duration-150"
          style={{ color: 'var(--color-ink-300)' }}
          onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-ink-700)')}
          onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = 'var(--color-ink-300)')}
        >
          <IconX className="w-4 h-4" aria-hidden />
        </button>
      </div>
    </div>
  )
}
