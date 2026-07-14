import { Link } from 'react-router-dom'
import { Reveal } from './Reveal'
import './WorkShowcase.css'

export function WorkShowcase() {
  return (
    <section className="work-showcase" aria-labelledby="showcase-heading">
      <div className="work-showcase__inner">
        <Reveal className="work-showcase__copy">
          <p className="section-label">Selected finish</p>
          <h2 id="showcase-heading">From rough wall to refined colour</h2>
          <p>
            A sample transformation story — preparation on one side, a polished emerald feature
            finish on the other. Your real project gallery can replace these examples.
          </p>
          <Link to="/gallery" className="button button--outline">
            Browse all ideas
          </Link>
        </Reveal>

        <Reveal className="work-showcase__frame" delayClassName="reveal-delay-1">
          <img
            src="/images/showcase-finish.jpg"
            alt="Example painted living space with emerald feature wall"
            width={1400}
            height={800}
            loading="lazy"
          />
          <div className="work-showcase__caption">
            <span>Example finish</span>
            <span>Putty · Paint · Accent wall</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
