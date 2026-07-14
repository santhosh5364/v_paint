import { Link } from 'react-router-dom'
import { getWhatsAppLink } from '../data/contact'
import { Reveal } from './Reveal'
import './FinalCta.css'

const WHATSAPP_MESSAGE = 'Hello Vetri Group, I would like to discuss a painting project.'

export function FinalCta() {
  const whatsappHref = getWhatsAppLink(WHATSAPP_MESSAGE)

  return (
    <section className="final-cta">
      <Reveal className="final-cta__inner">
        <img
          className="final-cta__photo"
          src="/images/gallery-royal.jpg"
          alt=""
          width={1400}
          height={900}
          loading="lazy"
        />
        <div className="final-cta__content">
          <h2>Ready for a fresh finish?</h2>
          <p>Tell us about your space — we will help with ideas, scope, and a clear estimate.</p>
          <div className="final-cta__actions">
            <Link to="/contact" className="button button--primary">
              Request Estimate
            </Link>
            <a className="button button--ghost" href={whatsappHref} target="_blank" rel="noreferrer">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
