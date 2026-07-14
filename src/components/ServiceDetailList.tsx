import type { CSSProperties } from 'react'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SERVICES } from '../data/services'
import { Reveal } from './Reveal'
import './ServiceDetailList.css'

export function ServiceDetailList() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      return
    }

    const target = document.getElementById(location.hash.slice(1))
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.hash])

  return (
    <section className="service-detail-list" aria-labelledby="service-detail-heading">
      <div className="service-detail-list__inner">
        <Reveal className="service-detail-list__intro">
          <p className="section-label">Services in detail</p>
          <h1 id="service-detail-heading">Everything your surfaces need</h1>
          <p>
            Explore each offering with sample visuals — from foundational putty work to Royal Play
            designs and clear painting estimation.
          </p>
        </Reveal>

        <div className="service-detail-list__items">
          {SERVICES.map(renderServiceDetail)}
        </div>
      </div>
    </section>
  )
}

function renderServiceDetail(service: (typeof SERVICES)[number], index: number) {
  const delayClassName = `reveal-delay-${(index % 3) + 1}`
  const style = { '--accent': service.accent } as CSSProperties
  const isReversed = index % 2 === 1
  const cardClassName = isReversed
    ? 'service-detail__card service-detail__card--reverse'
    : 'service-detail__card'

  return (
    <Reveal
      key={service.id}
      as="article"
      id={service.id}
      className="service-detail"
      delayClassName={delayClassName}
    >
      <div className={cardClassName} style={style}>
        <div className="service-detail__media">
          <img src={service.image} alt="" loading="lazy" width={880} height={620} />
        </div>
        <div className="service-detail__copy">
          <span className="service-detail__index">{String(index + 1).padStart(2, '0')}</span>
          <h2>{service.title}</h2>
          <p className="service-detail__summary">{service.summary}</p>
          <p className="service-detail__body">{service.detail}</p>
        </div>
      </div>
    </Reveal>
  )
}
