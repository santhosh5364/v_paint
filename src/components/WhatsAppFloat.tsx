import { getWhatsAppLink } from '../data/contact'
import './WhatsAppFloat.css'

const DEFAULT_MESSAGE = 'Hello Vetri Group, I would like a painting estimate.'

export function WhatsAppFloat() {
  const href = getWhatsAppLink(DEFAULT_MESSAGE)

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true" className="whatsapp-float__icon">
        <path
          fill="currentColor"
          d="M16.01 3C9.39 3 4 8.35 4 14.92c0 2.1.56 4.14 1.62 5.95L4 29l8.35-1.55a12.1 12.1 0 0 0 3.66.56h.01c6.62 0 12.01-5.35 12.01-11.92C28.03 8.35 22.63 3 16.01 3zm6.95 16.95c-.29.82-1.7 1.5-2.39 1.6-.62.08-1.4.12-2.26-.14-.52-.16-1.19-.38-2.05-.74-3.61-1.56-5.96-5.2-6.14-5.44-.18-.24-1.5-2-1.5-3.82s.95-2.71 1.29-3.08c.34-.37.74-.46 0.99-.46h.71c.23 0 .53-.09.83.64.29.74 1 2.44 1.09 2.62.09.18.15.39.03.63-.12.24-.18.39-.36.6-.18.21-.38.47-.54.63-.18.18-.36.37-.15.72.21.35.93 1.53 2 2.48 1.38 1.22 2.54 1.6 2.9 1.78.36.18.57.15.78-.09.21-.24.89-1.04 1.13-1.39.24-.35.47-.29.79-.18.32.12 2.04.96 2.39 1.13.35.18.58.26.67.41.09.15.09.85-.2 1.67z"
        />
      </svg>
    </a>
  )
}
