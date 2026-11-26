import React from 'react'
import cafe from '../cafes/active.js'
import { useState } from 'react'
import Brand from './Brand.jsx'
import { Pin } from './Artwork.jsx'
export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header>
      <div className="navwrap">
        <Brand />
        <nav
          id="nav"
          className={open ? 'open' : ''}
          aria-label={cafe.ui.nav}
          onClick={() => setOpen(false)}
        >
          {cafe.navigation.map(({ id, label }) => (
            <a key={id} href={'#' + id}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn location" href="#visit">
          <Pin />
          {cafe.ui.find}
        </a>
        <button
          className="toggle"
          aria-controls="nav"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? cafe.ui.close : cafe.ui.open}
        </button>
      </div>
    </header>
  )
}
