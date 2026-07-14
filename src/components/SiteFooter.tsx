import { Link } from 'react-router-dom'
import { CONTACT } from '../data/contact'
import { BrandLogo } from './BrandLogo'
import './BrandLogo.css'
import './SiteFooter.css'

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <div className="site-footer__logo-wrap">
            <BrandLogo size="md" />
          </div>
          <p className="site-footer__name">{CONTACT.companyName}</p>
          <p className="site-footer__founder">Founder — {CONTACT.founder}</p>
          <p className="site-footer__tagline">Colours that transform spaces</p>
          <p className="site-footer__area">{CONTACT.serviceArea}</p>
        </div>
        <div className="site-footer__links">
          <Link to="/services">Services</Link>
          <Link to="/gallery">Painting Ideas</Link>
          <Link to="/contact">Get Estimate</Link>
          {CONTACT.phones.map(renderPhoneLink)}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
        <p className="site-footer__copy">© {year} Vetri Group. All rights reserved.</p>
      </div>
    </footer>
  )
}

function renderPhoneLink(phone: (typeof CONTACT.phones)[number]) {
  return (
    <a key={phone.tel} href={`tel:${phone.tel}`}>
      {phone.display}
    </a>
  )
}
