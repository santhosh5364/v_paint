import { Link } from 'react-router-dom'
import type { ServiceItem } from '../data/services'
import { Reveal } from './Reveal'

type ServiceTileProps = {
  service: ServiceItem
  index: number
}

export function ServiceTile({ service, index }: ServiceTileProps) {
  const delayClassName = `reveal-delay-${(index % 3) + 1}`

  return (
    <Reveal as="li" className="service-tile" delayClassName={delayClassName}>
      <Link to={`/services#${service.id}`} className="service-tile__link">
        <span className="service-tile__media">
          <img src={service.image} alt="" loading="lazy" width={640} height={420} />
        </span>
        <span className="service-tile__body">
          <span
            className="service-tile__chip"
            style={{ backgroundColor: service.accent }}
            aria-hidden="true"
          />
          <h3>{service.title}</h3>
          <p>{service.summary}</p>
          <span className="service-tile__arrow" aria-hidden="true">
            →
          </span>
        </span>
      </Link>
    </Reveal>
  )
}
