import { CONTACT } from '../data/contact'
import { Reveal } from './Reveal'
import './ServiceMap.css'

const MAP_SRC =
  'https://maps.google.com/maps?q=Tamil%20Nadu%20Kerala&z=6&output=embed'

export function ServiceMap() {
  return (
    <section className="service-map" aria-labelledby="map-heading">
      <div className="service-map__inner">
        <Reveal className="service-map__copy">
          <p className="section-label">Service area</p>
          <h2 id="map-heading">{CONTACT.serviceArea}</h2>
          <p>
            Homes and commercial painting across both states. Call or WhatsApp for a visit and
            estimate near you.
          </p>
          <ul className="service-map__cities">
            <li>Chennai</li>
            <li>Coimbatore</li>
            <li>Madurai</li>
            <li>Trichy</li>
            <li>Salem</li>
            <li>Kochi</li>
            <li>Thiruvananthapuram</li>
            <li>&amp; more across TN &amp; Kerala</li>
          </ul>
        </Reveal>

        <Reveal className="service-map__frame" delayClassName="reveal-delay-1">
          <iframe
            title="Service area map — Tamil Nadu and Kerala"
            src={MAP_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>
      </div>
    </section>
  )
}
