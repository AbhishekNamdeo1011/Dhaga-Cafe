import React from 'react'
export default function Heading({ content }) {
  return (
    <div className="reveal">
      <p className="eyebrow">
        <i />
        {content.label}
      </p>
      <h2 className="display-title">
        {content.title} <em>{content.accent}</em>
      </h2>
    </div>
  )
}
