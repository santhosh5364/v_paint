import { Link } from 'react-router-dom'
import { SERVICES } from '../data/services'
import { Reveal } from './Reveal'
import { ServiceTile } from './ServiceTile'
import './ServiceList.css'

type ServiceListProps = {
  showAllLink?: boolean
  limited?: boolean
}

export function ServiceList({ showAllLink = false, limited = false }: ServiceListProps) {
  const items = limited ? SERVICES.slice(0, 6) : SERVICES

  return (
    <section className="service-list" aria-labelledby="services-heading">
      <div className="service-list__inner">
        <Reveal className="service-list__intro">
          <p className="section-label">Our Services</p>
          <h2 id="services-heading">Crafted finishes for every surface</h2>
          <p className="service-list__lead">
            From putty and painting to Royal Play designs — one team for preparation, protection,
            and lasting beauty.
          </p>
        </Reveal>

        <ul className="service-list__grid">
          {items.map((service, index) => (
            <ServiceTile key={service.id} service={service} index={index} />
          ))}
        </ul>

        {showAllLink ? (
          <Reveal className="service-list__more">
            <Link to="/services" className="button button--outline">
              View all services
            </Link>
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}
