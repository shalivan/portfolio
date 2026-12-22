import React from "react"

export default function CoverDetails({ card }) {
  if (!card) return null

  return (
    <div className="cover-details">
      <span className="cover-category">{card.category}</span>
      <div className="cover-credit">
        <span>{card.index && `${card.index}/ `}{card.role}</span>
        <span>{card.studio}</span>
      </div>
      <span className="cover-year">{card.year}</span>
    </div>
  )
}
