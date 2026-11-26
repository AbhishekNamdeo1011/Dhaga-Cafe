import React from 'react'
import cafe from '../cafes/active.js'
import Heading from '../components/Heading.jsx'
export default function Reservations() {
  return (
    <section id="reservation" className="editorial">
      <Heading content={cafe.reservations} />
      <div>
        <p className="body-copy">{cafe.reservations.description}</p>
        <a className="btn reserve-call" href={'tel:' + cafe.visit.phone}>
          {cafe.reservations.action}
        </a>
      </div>
    </section>
  )
}
