import CoverDetails from "./coverDetails"
import React from "react"
import { Link, withPrefix } from "gatsby"

export default function PostCardHome({ node }) {
  const { title, thumbnail, coverLogo, logoWidth, card } = node.frontmatter
  const path = `/${node.fields.slug.split("/").slice(2, -1).join("/")}`
  const image = path === "/typo"
    ? withPrefix("/img/typo/typo_covver.png")
    : thumbnail?.childImageSharp?.fluid?.src
  const variant = path.startsWith("/games/")
    ? "post-card-cover"
    : ["/pro", "/typo", "/projects"].includes(path)
      ? "post-card-square"
      : "post-card-wide"

  return (
    <article
      className={`post-card post ${variant} ${image ? "with-image" : "no-image"}`}
      style={image && {
        "--card-image": `url(${image})`,
      }}
    >
      <Link state={{ fromGallery: true }} to={path} className="post-card-link">
        <div className="post-card-content">
          <CoverDetails card={card} />
          {coverLogo ? (
            <img
              className="game-cover-logo"
              src={coverLogo.publicURL}
              alt={title}
              style={{ width: (logoWidth || 60) + "%" }}
            />
          ) : (
            <h2 className="post-card-title">{title}</h2>
          )}
        </div>
      </Link>
    </article>
  )
}
