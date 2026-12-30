import React from "react"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

export default function GalleryHeader({ post }) {
  const { title, description, thumbnail } = post.frontmatter
  const image = getImage(thumbnail)
  return (
    <>
      {image && (
        <div className="post-content-image gallery-cover">
          <GatsbyImage image={image} className="kg-image" alt={title} loading="eager" />
        </div>
      )}
      <header className="post-content-header">
        <h1 className="post-content-title">{title}</h1>
        {description && <p className="post-content-excerpt">{description}</p>}
      </header>
    </>
  )
}
