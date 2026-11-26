import React from 'react'
import cafe from '../cafes/active.js'
export default function Brand() {
  return (
    <a
      className="brand"
      href="#top"
      aria-label={cafe.name + ' — ' + cafe.ui.home}
    >
      <img src={cafe.images.logo} alt="" />
    </a>
  )
}
