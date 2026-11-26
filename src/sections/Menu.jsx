import React from 'react'
import cafe from '../cafes/active.js'
import Heading from '../components/Heading.jsx'
import { useState } from 'react'
import { formatPrice } from '../cafes/prices.js'
export default function Menu() {
  const [selected, select] = useState(cafe.categories[0])
  if (!selected) return null
  const scan = cafe.images.printedMenu?.[selected.scan]
  return (
    <section id="menu" className="menu-section">
      <Heading content={cafe.menu} />
      <div
        className="filters flex flex-wrap gap-2"
        role="group"
        aria-label={cafe.ui.categories}
      >
        {cafe.categories.map((category) => (
          <button
            key={category.label}
            aria-pressed={selected === category}
            onClick={() => select(category)}
          >
            {category.label}
          </button>
        ))}
      </div>
      <div key={selected.label} className="menu-spread">
        <div className="dish-groups">
          {selected.groups.map((group) => (
            <div key={group.name}>
              <h3>{group.name}</h3>
              <dl>
                {group.items.map(({ name, price }) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{formatPrice(price, cafe.currency)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        {scan && (
          <details className="print-menu">
            <summary>{cafe.ui.print}</summary>
            <img
              loading="lazy"
              src={scan}
              alt={cafe.ui.printedAlt + ' · ' + selected.label}
            />
          </details>
        )}
      </div>
    </section>
  )
}
