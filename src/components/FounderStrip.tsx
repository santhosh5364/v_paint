import { CONTACT } from '../data/contact'
import { Reveal } from './Reveal'
import './FounderStrip.css'

export function FounderStrip() {
  return (
    <section className="founder-strip" aria-labelledby="founder-heading">
      <div className="founder-strip__inner">
        <Reveal className="founder-strip__visual">
          <div className="founder-strip__panel">
            <img
              className="founder-strip__photo"
              src="/images/gallery-texture.jpg"
              alt=""
              width={640}
              height={800}
              loading="lazy"
            />
            <span className="founder-strip__initials">PV</span>
          </div>
        </Reveal>
        <Reveal className="founder-strip__copy" delayClassName="reveal-delay-1">
          <p className="section-label">About the Founder</p>
          <h2 id="founder-heading">{CONTACT.founder}</h2>
          <p>
            {CONTACT.companyName} is led with an engineer’s eye for detail and a craftsman’s pride
            in finish. Every project starts with clear preparation, honest estimation, and finishes
            that feel as good as they look. Service available {CONTACT.serviceArea}.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
