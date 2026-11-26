import React from 'react'
import cafe from '../cafes/active.js'
export default function Brand() {
  return (
    <a
      className="brand flex items-center gap-3"
      href="#top"
      aria-label={cafe.name + ' — ' + cafe.ui.home}
    >
      <img src={cafe.images.logo} alt="" />
      <span>{cafe.name}</span>
    </a>
  )
}
