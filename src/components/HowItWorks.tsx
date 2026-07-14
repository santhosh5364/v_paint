import { Reveal } from './Reveal'
import './HowItWorks.css'

const STEPS = [
  {
    number: '01',
    title: 'Visit',
    text: 'We understand your space, surface condition, and the finish you want.',
  },
  {
    number: '02',
    title: 'Estimate',
    text: 'You receive a clear scope, materials view, and fair timeline.',
  },
  {
    number: '03',
    title: 'Finish',
    text: 'Skilled application — putty, polish, texture, or designer coats — done right.',
  },
] as const

export function HowItWorks() {
  return (
    <section className="how-it-works" aria-labelledby="process-heading">
      <div className="how-it-works__inner">
        <Reveal className="how-it-works__intro">
          <p className="section-label">How it works</p>
          <h2 id="process-heading">Simple process. Lasting finish.</h2>
        </Reveal>
        <ol className="how-it-works__steps">
          {STEPS.map(renderStep)}
        </ol>
      </div>
    </section>
  )
}

function renderStep(step: (typeof STEPS)[number], index: number) {
  const delayClassName = `reveal-delay-${index + 1}`

  return (
    <Reveal as="li" key={step.number} className="how-it-works__step" delayClassName={delayClassName}>
      <span className="how-it-works__number">{step.number}</span>
      <h3>{step.title}</h3>
      <p>{step.text}</p>
    </Reveal>
  )
}
