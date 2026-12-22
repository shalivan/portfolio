import React from "react"
import { graphql, Link, useStaticQuery, withPrefix } from "gatsby"
import PostCardBio from "./postCardBio"
import { profiles } from "../../siteConfig"

export default function Bio({ standalone = false }) {
  const { allMarkdownRemark, software } = useStaticQuery(graphql`
    query BioCards {
      software: allFile(
        filter: { sourceInstanceName: { eq: "uploads" }, relativeDirectory: { eq: "pro" }, name: { regex: "/^Soft_/" }, extension: { eq: "png" } }
        sort: { name: ASC }
      ) {
        nodes {
          name
          relativePath
        }
      }
      allMarkdownRemark(
        filter: { frontmatter: { templateKey: { eq: "bio-sub-page" } } }
        limit: 30
        sort: { frontmatter: { date: DESC } }
      ) {
        nodes {
          fields {
            slug
          }
          frontmatter {
            title
            card { category role studio year }
            thumbnailPosition
            thumbnail {
              childImageSharp {
                gatsbyImageData(width: 1920, layout: CONSTRAINED)
              }
            }
          }
        }
      }
    }
  `)

  return (
    <section id="bio" className="bio-section" aria-label="Bio">
      <div className="bio-panel">
        <div className="bio-grid">
          <div className="bio-copy bio-intro">
            <p>
              Researching space and environmental dynamics for real-time engines.
              Enthralled by Art, Culture, IP creation, and R&D, with a particular
              emphasis on Visual Arts, especially in areas like Spaces, Proceduralism,
              and Shading. Focused on contributing to unconventional projects and
              pushing creative boundaries. Recently diving deep into game development.
            </p>

            <hr />
            <h2>Awards</h2>
            <ul>
              <li>
                <a
                  href="https://awards.bafta.org/award/2015/games/game-innovation"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  BAFTA for <strong>“Game Innovation”</strong>
                </a>{" "}
                (2015). With additional nominations in the categories of{" "}
                <strong>“Debut Game”</strong> and <strong>“Original Property”</strong>
              </li>
              <li>VMAG for <strong>“Indie 2014”</strong> (2014)</li>
              <li>EDGE Award for <strong>“Best Visual Design”</strong></li>
              <li>Digital Dragons for <strong>“Best Visual Art”</strong></li>
            </ul>

          </div>
          <div className="bio-copy bio-credits">
            <h2>Credits</h2>
            <h3>Credited as Art Director</h3>
            <ul>
              <li><strong>Witchfire</strong> (2024): Art Director</li>
              <li><strong>The Vanishing of Ethan Carter</strong> (2015): Astronaut</li>
              <li><strong>Afterfall</strong> (2012): Art Director</li>
            </ul>

            <h3>Credited as Artist</h3>
            <ul>
              <li>NecroVisioN (2009): Artist</li>
              <li>Kholat (2015): Artist</li>
            </ul>

            <h3>Acknowledgments</h3>
            <ul>
              <li>Superhot (2016)</li>
              <li>Seven: The Days Long Gone (2017)</li>
              <li>MouseCraft (2014)</li>
            </ul>

          </div>
          <div className="bio-copy bio-tools">
            <h2>Software</h2>
            <div className="bio-software">
                {software.nodes.map(({ name, relativePath }) => (
                  <img
                    key={name}
                    src={withPrefix("/img/" + relativePath)}
                    alt={name.slice(5).replace(/_/g, " ")}
                    loading="lazy"
                  />
                ))}
            </div>

          </div>
        </div>
      </div>
      <div className="post-feed">
        {allMarkdownRemark.nodes.map(node => (
          <PostCardBio key={node.fields.slug} node={node} />
        ))}
      </div>

      {standalone && (
        <div className="bio-copy bio-contact">
          <h2>Contact</h2>
          <p>
            You can contact me on{" "}
            <a href={profiles.LinkedIn}>LinkedIn</a>{" "}
            and <a href={profiles.X}>X</a>.
          </p>
          <nav className="bio-links" aria-label="Page links">
            <Link to="/">home</Link>
          </nav>
        </div>
      )}
    </section>
  )
}
