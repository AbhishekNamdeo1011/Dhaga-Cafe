import React from 'react'
import cafe from '../cafes/active.js'
import Heading from '../components/Heading.jsx'
import { formatPrice } from '../cafes/prices.js'
export default function Featured() {
  const dishes = cafe.categories.flatMap((category) =>
    category.groups.flatMap((group) => group.items),
  )
  return (
    <section id="featured" className="menu-section featured">
      <Heading content={cafe.featured} />
      <div className="picks">
        {cafe.featured.items.map(({ dish, description }) => {
          const item = dishes.find((item) => item.name === dish)
          if (!item) return null
          return (
            <article key={dish}>
              <h3>{dish}</h3>
              <p>{description}</p>
              <strong>{formatPrice(item.price, cafe.currency)}</strong>
            </article>
          )
        })}
      </div>
    </section>
  )
}
