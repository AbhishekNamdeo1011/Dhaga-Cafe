import React from 'react'
import cafe from '../cafes/active.js'
import Heading from '../components/Heading.jsx'
export default function Visit() {
  const { visit } = cafe
  const destination = encodeURIComponent(
    [cafe.name, ...visit.address].join(', '),
  )
  const directions =
    'https://www.google.com/maps/dir/?api=1&destination=' + destination
  return (
    <section id="visit" className="visit">
      <div>
        <Heading content={visit} />
        <div className="visitdetails">
          <address>
            {visit.address.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </address>
          <a href={'tel:' + visit.phone}>{visit.phoneDisplay}</a>
          <p>{visit.hours}</p>
          <a className="directions" href={directions}>
            {visit.directionsLabel}
          </a>
        </div>
      </div>
      <div className="map-frame">
        <iframe
          className="venue-map"
          title={visit.mapTitle}
          loading="lazy"
          src={'https://www.google.com/maps?output=embed&q=' + destination}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  )
}
