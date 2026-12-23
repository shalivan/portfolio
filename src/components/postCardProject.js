import CoverDetails from "./coverDetails"
import React from "react"
import { Link } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

export default function PostCardProject({ node }) {
  const { title, card, thumbnail, thumbnailPosition } = node.frontmatter
  const image = getImage(thumbnail)
  const path = `/${node.fields.slug.split("/").slice(2, -1).join("/")}`

  return (
    <article className={`post-card post-card-large-project post ${image ? "with-image" : "no-image"}`}>
      <Link state={{ fromGallery: true }} to={path} className="post-card-link">
        {image && (
          <GatsbyImage className="project-image" image={image} objectPosition={thumbnailPosition} alt="" loading="lazy" />
        )}
        <div className="post-card-content">
          {card ? <CoverDetails card={card} /> : <h2 className="post-card-title">{title}</h2>}
        </div>
      </Link>
    </article>
  )
}
