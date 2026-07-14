import { useState } from 'react'
import { FAQS } from '../data/faqs'
import { Reveal } from './Reveal'
import './FaqSection.css'

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null)

  function handleToggle(id: string) {
    setOpenId((previous) => (previous === id ? null : id))
  }

  return (
    <section className="faq-section" aria-labelledby="faq-heading">
      <div className="faq-section__inner">
        <Reveal className="faq-section__intro">
          <p className="section-label">FAQ</p>
          <h2 id="faq-heading">Common questions before you book</h2>
          <p>Cost, timeline, brands, waterproofing, and where we work.</p>
        </Reveal>

        <div className="faq-section__list">
          {FAQS.map((item) => renderFaqRow(item, openId, handleToggle))}
        </div>
      </div>
    </section>
  )
}

function renderFaqRow(
  item: (typeof FAQS)[number],
  openId: string | null,
  onToggle: (id: string) => void,
) {
  return (
    <FaqItem key={item.id} item={item} isOpen={openId === item.id} onToggle={onToggle} />
  )
}

type FaqItemProps = {
  item: (typeof FAQS)[number]
  isOpen: boolean
  onToggle: (id: string) => void
}

function FaqItem({ item, isOpen, onToggle }: FaqItemProps) {
  function handleClick() {
    onToggle(item.id)
  }

  return (
    <Reveal className="faq-item">
      <h3>
        <button
          type="button"
          className="faq-item__button"
          aria-expanded={isOpen}
          onClick={handleClick}
        >
          <span>{item.question}</span>
          <span className="faq-item__icon" aria-hidden="true">
            {isOpen ? '−' : '+'}
          </span>
        </button>
      </h3>
      {isOpen ? <p className="faq-item__answer">{item.answer}</p> : null}
    </Reveal>
  )
}
