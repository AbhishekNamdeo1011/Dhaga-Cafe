import React from 'react'
import cafe from '../cafes/active.js'
import Heading from '../components/Heading.jsx'
export default function Guests() {
  const { guests } = cafe
  if (!guests) return null
  return (
    <section id="testimonials" className="editorial guest">
      <Heading content={guests} />
      <div className="rating">
        <strong>
          {guests.score}
          <span> / {guests.scale}</span>
        </strong>
        <p>{guests.count}</p>
        <small>{guests.source}</small>
      </div>
    </section>
  )
}
