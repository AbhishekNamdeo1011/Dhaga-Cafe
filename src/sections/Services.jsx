import React from 'react'
import cafe from '../cafes/active.js'
import Heading from '../components/Heading.jsx'
export default function Services() {
  return (
    <section id="services" className="editorial services">
      <Heading content={cafe.services} />
      <div className="service-list">
        {cafe.services.items.map(({ name, description }) => (
          <div key={name}>
            <h3>{name}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
