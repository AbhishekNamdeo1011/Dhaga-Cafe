import React from 'react'
import cafe from '../cafes/active.js'
import { Stamp, Thread } from '../components/Artwork.jsx'
export default function Hero() {
  const { hero, images } = cafe
  return (
    <>
      <section className="hero" id="cafe">
        <div className="intro">
          <div className="eyebrow">
            <i />
            {hero.label}
          </div>
          <h1>
            {hero.title}
            <br />
            <em>{hero.accent}</em>
          </h1>
          <p>{hero.description}</p>
          <div className="actions flex flex-wrap items-center gap-7">
            <a className="btn" href="#menu">
              {hero.menuLink}
            </a>
            <a className="textlink" href="#visit">
              {hero.visitLink}
            </a>
          </div>
          <Thread />
        </div>
        <figure className="hero-photo">
          <img
            fetchPriority="high"
            src={images.hero.src}
            alt={images.hero.alt}
          />
          <figcaption>
            <span className="line" />
            {images.hero.caption}
          </figcaption>
          <Stamp name={cafe.name} city={cafe.city} />
        </figure>
      </section>
      <div className="ribbon" aria-hidden="true">
        <div>
          {Array.from({ length: 4 }, (_, repeat) =>
            hero.ribbon.map((label, index) => (
              <React.Fragment key={repeat + '-' + index}>
                <span>{label}</span>
                <b>✳</b>
              </React.Fragment>
            )),
          )}
        </div>
      </div>
    </>
  )
}
