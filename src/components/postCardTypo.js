import CoverDetails from "./coverDetails"
import React from "react"
import { Link } from "gatsby"

export default function PostCardTypo({ node }) {
  const { title, thumbnail, card } = node.frontmatter
  const src = thumbnail?.publicURL
  const path = `/${node.fields.slug.split("/").slice(2, -1).join("/")}`

  return (
    <article className={`post-card post-card-large-typo post ${src ? "with-image" : "no-image"}`}>
      <Link state={{ fromGallery: true }} to={path} className="post-card-link">
        {src ? (
          <img
            className="typo-logo"
            src={src}
            loading="lazy"
            decoding="async"
            alt={title}
          />
        ) : (
          <div className="post-card-content">
            <h2 className="post-card-title">{title}</h2>
          </div>
        )}
        {src && card && (
          <div className="post-card-content">
            <CoverDetails card={card} />
          </div>
        )}
      </Link>
    </article>
  )
}
