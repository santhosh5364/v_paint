import { CONTACT, PRIMARY_PHONE, getMailtoLink, getWhatsAppLink } from '../data/contact'
import { EstimateForm } from '../components/EstimateForm'
import { ServiceMap } from '../components/ServiceMap'
import { FaqSection } from '../components/FaqSection'
import { Reveal } from '../components/Reveal'
import './ContactPage.css'

const WHATSAPP_MESSAGE = 'Hello Vetri Group, I would like a painting estimate.'

export function ContactPage() {
  const whatsappHref = getWhatsAppLink(WHATSAPP_MESSAGE)
  const mailtoHref = getMailtoLink()

  return (
    <>
      <section className="contact-page">
        <div className="contact-page__inner">
          <Reveal className="contact-page__intro">
            <p className="section-label">Estimation &amp; Contact</p>
            <h1>Request a painting estimate</h1>
            <p>
              Share a few details and we will continue on WhatsApp — or call / email us directly.
              Service available {CONTACT.serviceArea}.
            </p>

            <ul className="contact-page__details">
              <li>
                <span>Founder</span>
                <strong>{CONTACT.founder}</strong>
              </li>
              <li>
                <span>Phone</span>
                <strong className="contact-page__phones">
                  {CONTACT.phones.map(renderPhoneDetail)}
                </strong>
              </li>
              <li>
                <span>Email</span>
                <strong>
                  <a href={mailtoHref}>{CONTACT.email}</a>
                </strong>
              </li>
              <li>
                <span>Service area</span>
                <strong>{CONTACT.serviceArea}</strong>
              </li>
            </ul>

            <div className="contact-page__channels">
              <a className="button button--primary" href={`tel:${PRIMARY_PHONE.tel}`}>
                Call {PRIMARY_PHONE.display}
              </a>
              <a
                className="button button--outline"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
              >
                Open WhatsApp
              </a>
              <a className="button button--outline" href={mailtoHref}>
                Email Us
              </a>
            </div>
          </Reveal>

          <Reveal className="contact-page__form-wrap" delayClassName="reveal-delay-1">
            <EstimateForm />
          </Reveal>
        </div>
      </section>

      <ServiceMap />
      <FaqSection />
    </>
  )
}

function renderPhoneDetail(phone: (typeof CONTACT.phones)[number], index: number) {
  const separator = index === 0 ? null : <span key={`sep-${phone.tel}`}> · </span>

  return (
    <span key={phone.tel}>
      {separator}
      <a href={`tel:${phone.tel}`}>{phone.display}</a>
    </span>
  )
}
