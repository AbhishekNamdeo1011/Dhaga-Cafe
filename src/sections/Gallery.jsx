import React from 'react'
import cafe from '../cafes/active.js'
import Heading from '../components/Heading.jsx'
export default function Gallery() {
  return (
    <section id="gallery" className="menu-section">
      <Heading content={cafe.gallery} />
      <div className="venue-grid">
        {cafe.images.gallery.map(({ src, alt, caption }) => (
          <figure key={src}>
            <img src={src} alt={alt} loading="lazy" />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
