import React from 'react'
import cafe from '../cafes/active.js'
import Heading from '../components/Heading.jsx'
export default function Visit() {
  const { visit } = cafe
  return (
    <section id="visit" className="visit">
      <Heading content={visit} />
      <div className="visitdetails">
        <address>
          {visit.address.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </address>
        <a href={'tel:' + visit.phone}>{visit.phoneDisplay}</a>
        <p>{visit.hours}</p>
      </div>
    </section>
  )
}
