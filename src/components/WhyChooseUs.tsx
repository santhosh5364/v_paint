import { Link } from 'react-router-dom'
import { PAINT_BRANDS, TRUST_POINTS } from '../data/trust'
import { Reveal } from './Reveal'
import './WhyChooseUs.css'

export function WhyChooseUs() {
  return (
    <section className="why-choose" aria-labelledby="why-heading">
      <div className="why-choose__inner">
        <Reveal className="why-choose__intro">
          <p className="section-label">Why Vetri Group</p>
          <h2 id="why-heading">Built for trust, finished for lasting colour</h2>
          <p>
            Industry-ready painting support — engineer-led planning, premium materials, and service
            across Tamil Nadu and Kerala.
          </p>
        </Reveal>

        <ul className="why-choose__grid">
          {TRUST_POINTS.map(renderTrustPoint)}
        </ul>

        <Reveal className="why-choose__brands">
          <p className="why-choose__brands-label">Trusted paint brands we work with</p>
          <ul className="why-choose__brand-list">
            {PAINT_BRANDS.map(renderBrand)}
          </ul>
          <Link to="/contact" className="button button--outline">
            Talk about your project
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function renderTrustPoint(point: (typeof TRUST_POINTS)[number], index: number) {
  const delayClassName = `reveal-delay-${(index % 3) + 1}`

  return (
    <Reveal as="li" key={point.id} className="why-choose__card" delayClassName={delayClassName}>
      <span className="why-choose__index">{String(index + 1).padStart(2, '0')}</span>
      <h3>{point.title}</h3>
      <p>{point.text}</p>
    </Reveal>
  )
}

function renderBrand(brand: string) {
  return (
    <li key={brand} className="why-choose__brand">
      {brand}
    </li>
  )
}
