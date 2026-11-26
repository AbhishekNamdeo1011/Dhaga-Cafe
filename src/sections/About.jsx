import React from 'react'
import cafe from '../cafes/active.js'
import Heading from '../components/Heading.jsx'
export default function About() {
  return (
    <section id="about" className="editorial">
      <div>
        <Heading content={cafe.about} />
        <p className="body-copy">{cafe.about.description}</p>
      </div>
      <img className="venue-shot" loading="lazy" {...cafe.images.about} />
    </section>
  )
}
