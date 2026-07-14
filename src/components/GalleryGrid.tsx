import type { CSSProperties } from 'react'
import { useState } from 'react'
import { GALLERY_IDEAS, type GalleryIdea } from '../data/gallery'
import { Reveal } from './Reveal'
import './GalleryGrid.css'

type GalleryGridProps = {
  limited?: boolean
}

export function GalleryGrid({ limited = false }: GalleryGridProps) {
  const [activeId, setActiveId] = useState<string | null>(null)
  const ideas = limited ? GALLERY_IDEAS.slice(0, 4) : GALLERY_IDEAS
  const activeIdea = ideas.find((idea) => idea.id === activeId) ?? null

  function handleClose() {
    setActiveId(null)
  }

  return (
    <section className="gallery-grid" aria-labelledby="gallery-heading">
      <div className="gallery-grid__inner">
        <Reveal className="gallery-grid__intro">
          <p className="section-label">Painting Ideas</p>
          <h2 id="gallery-heading">Example rooms &amp; finish stories</h2>
          <p>
            Sample visuals for living rooms, wood polish, texture, Royal Play, kitchens, exteriors,
            and more — replace with your real project photos anytime.
          </p>
        </Reveal>

        <ul className="gallery-grid__list">
          {ideas.map((idea, index) => (
            <GalleryCard key={idea.id} idea={idea} index={index} onSelect={setActiveId} />
          ))}
        </ul>
      </div>

      {activeIdea ? <GalleryFocus idea={activeIdea} onClose={handleClose} /> : null}
    </section>
  )
}

type GalleryCardProps = {
  idea: GalleryIdea
  index: number
  onSelect: (id: string) => void
}

function GalleryCard({ idea, index, onSelect }: GalleryCardProps) {
  const delayClassName = `reveal-delay-${(index % 3) + 1}`
  const style = {
    '--c1': idea.palette[0],
    '--c2': idea.palette[1],
    '--c3': idea.palette[2],
  } as CSSProperties

  function handleSelect() {
    onSelect(idea.id)
  }

  return (
    <Reveal as="li" className="gallery-card" delayClassName={delayClassName}>
      <button type="button" className="gallery-card__button" style={style} onClick={handleSelect}>
        <img
          className="gallery-card__photo"
          src={idea.image}
          alt=""
          loading="lazy"
          width={720}
          height={960}
        />
        <span className="gallery-card__wash" aria-hidden="true" />
        <span className="gallery-card__chips" aria-hidden="true">
          <i style={{ background: idea.palette[0] }} />
          <i style={{ background: idea.palette[1] }} />
          <i style={{ background: idea.palette[2] }} />
        </span>
        <span className="gallery-card__meta">
          <span className="gallery-card__room">{idea.room}</span>
          <span className="gallery-card__title">{idea.title}</span>
        </span>
      </button>
    </Reveal>
  )
}

type GalleryFocusProps = {
  idea: GalleryIdea
  onClose: () => void
}

function GalleryFocus({ idea, onClose }: GalleryFocusProps) {
  return (
    <div className="gallery-focus" role="dialog" aria-modal="true" aria-label={idea.title}>
      <button type="button" className="gallery-focus__backdrop" onClick={onClose} aria-label="Close" />
      <div className="gallery-focus__panel">
        <img className="gallery-focus__photo" src={idea.image} alt="" width={960} height={720} />
        <div className="gallery-focus__copy">
          <p className="section-label">{idea.room}</p>
          <h3>{idea.title}</h3>
          <p>{idea.note}</p>
          <div className="gallery-focus__palette" aria-hidden="true">
            {idea.palette.map(renderPaletteDot)}
          </div>
          <button type="button" className="button button--dark" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

function renderPaletteDot(color: string) {
  return <span key={color} style={{ backgroundColor: color }} />
}
