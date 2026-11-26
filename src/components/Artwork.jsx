import React from 'react'
export function Pin() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  )
}
export function Thread() {
  return (
    <svg className="thread" viewBox="0 0 400 90" aria-hidden="true">
      <path d="M-18 68C54 88 95 12 158 22c44 7 45 44 19 45-24 1-28-44 14-56 51-15 82 63 147 46 30-8 45-20 69-12" />
    </svg>
  )
}
export function Stamp({ name, city }) {
  return (
    <svg className="stamp" viewBox="0 0 110 110" aria-hidden="true">
      <defs>
        <path id="ring" d="M55 55m-40 0a40 40 0 1 1 80 0a40 40 0 1 1-80 0" />
      </defs>
      <circle cx="55" cy="55" r="54" fill="#690f18" />
      <circle
        cx="55"
        cy="55"
        r="50"
        fill="none"
        stroke="#e8c89a"
        strokeDasharray="2 4"
      />
      <text fill="#ffedce" fontSize="9.3" letterSpacing="2.1">
        <textPath href="#ring" textLength="250">
          {name.toUpperCase()} ✳ {city.toUpperCase()} ✳{' '}
        </textPath>
      </text>
      <g stroke="#ffedce" strokeWidth="2" fill="none" strokeLinecap="round">
        <path d="M35 52h34l-4 14q-11 13-25 0zM68 54q15-4 9 6-3 4-10 4M33 74h40M44 46q-5-5 0-10m9 10q-5-5 0-12m9 12q-5-5 0-10" />
      </g>
    </svg>
  )
}
