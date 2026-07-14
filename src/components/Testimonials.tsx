import { TESTIMONIALS } from '../data/testimonials'
import { Reveal } from './Reveal'
import './Testimonials.css'

export function Testimonials() {
  return (
    <section className="testimonials" aria-labelledby="reviews-heading">
      <div className="testimonials__inner">
        <Reveal className="testimonials__intro">
          <p className="section-label">Customer voices</p>
          <h2 id="reviews-heading">Trusted by homeowners across the South</h2>
          <p>
            Sample reviews for layout — replace with your real Google / WhatsApp client feedback.
          </p>
        </Reveal>

        <ul className="testimonials__grid">
          {TESTIMONIALS.map(renderTestimonial)}
        </ul>
      </div>
    </section>
  )
}

function renderTestimonial(item: (typeof TESTIMONIALS)[number], index: number) {
  const delayClassName = `reveal-delay-${(index % 3) + 1}`
  const stars = '★★★★★'.slice(0, item.rating)

  return (
    <Reveal as="li" key={item.id} className="testimonials__card" delayClassName={delayClassName}>
      <blockquote>
        <p className="testimonials__stars" aria-label={`${item.rating} out of 5 stars`}>
          {stars}
        </p>
        <p className="testimonials__quote">“{item.quote}”</p>
        <footer>
          <strong>{item.name}</strong>
          <span>
            {item.place} · {item.service}
          </span>
        </footer>
      </blockquote>
    </Reveal>
  )
}
