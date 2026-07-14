import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { CONTACT, getWhatsAppLink } from '../data/contact'
import { BrandLogo } from './BrandLogo'
import './BrandLogo.css'
import './Hero.css'

const WHATSAPP_MESSAGE = 'Hello Vetri Group, I am interested in your painting services.'

const SWATCH_COLORS = ['#1a2a6c', '#e85d04', '#d62828', '#f4a261'] as const

export function Hero() {
  const whatsappHref = getWhatsAppLink(WHATSAPP_MESSAGE)

  return (
    <section className="hero" aria-labelledby="hero-brand">
      <div className="hero__atmosphere" aria-hidden="true">
        <img
          className="hero__photo"
          src="/images/hero-living.jpg"
          alt=""
          width={1920}
          height={1080}
        />
        <div className="hero__scrim" />
        <div className="hero__wash hero__wash--one" />
        <div className="hero__wash hero__wash--two" />
        <div className="hero__stroke" />
        <div className="hero__swatches">{SWATCH_COLORS.map(renderSwatch)}</div>
      </div>

      <div className="hero__content">
        <div className="hero__logo-wrap">
          <BrandLogo size="lg" />
        </div>
        <h1 id="hero-brand" className="visually-hidden">
          {CONTACT.companyName}
        </h1>
        <p className="hero__eyebrow">Founded by {CONTACT.founder}</p>
        <p className="hero__headline">Colours that transform spaces</p>
        <p className="hero__support">
          Putty and painting, wood polish, texture, Royal Play, waterproofing, estimation, and
          painting ideas — serving {CONTACT.serviceArea}.
        </p>
        <div className="hero__actions">
          <Link to="/contact" className="button button--primary">
            Get Estimate
          </Link>
          <a
            className="button button--ghost"
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  )
}

function renderSwatch(color: string) {
  const style = { '--swatch': color } as CSSProperties
  return <span key={color} style={style} />
}
