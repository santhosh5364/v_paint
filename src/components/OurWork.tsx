import { Link } from 'react-router-dom'
import { PROJECTS } from '../data/projects'
import { Reveal } from './Reveal'
import './OurWork.css'

type OurWorkProps = {
  limited?: boolean
}

export function OurWork({ limited = false }: OurWorkProps) {
  const projects = limited ? PROJECTS.slice(0, 6) : PROJECTS

  return (
    <section className="our-work" aria-labelledby="work-heading">
      <div className="our-work__inner">
        <Reveal className="our-work__intro">
          <p className="section-label">Our Work</p>
          <h2 id="work-heading">Recent finishes across TN &amp; Kerala</h2>
          <p>
            Sample project stories you can replace with your real site photos. Show customers the
            quality of putty, polish, texture, and exterior work.
          </p>
        </Reveal>

        <ul className="our-work__grid">
          {projects.map(renderProject)}
        </ul>

        {limited ? (
          <Reveal className="our-work__more">
            <Link to="/gallery" className="button button--outline">
              See painting ideas &amp; projects
            </Link>
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}

function renderProject(project: (typeof PROJECTS)[number], index: number) {
  const delayClassName = `reveal-delay-${(index % 3) + 1}`

  return (
    <Reveal as="li" key={project.id} className="our-work__card" delayClassName={delayClassName}>
      <article>
        <div className="our-work__media">
          <img src={project.image} alt="" loading="lazy" width={720} height={540} />
          <span className="our-work__category">{project.category}</span>
        </div>
        <div className="our-work__body">
          <h3>{project.title}</h3>
          <p className="our-work__place">{project.location}</p>
          <p>{project.note}</p>
        </div>
      </article>
    </Reveal>
  )
}
