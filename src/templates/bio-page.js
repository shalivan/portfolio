import React from "react"
import { graphql } from "gatsby"
import Bio from "../components/bio"
import Layout from "../components/layout"
import Seo from "../components/seo"

export default function BioPage({ data }) {
  const { title, social } = data.site.siteMetadata
  const { frontmatter } = data.markdownRemark

  return (
    <Layout title={title} social={social}>
      <Seo
        title={frontmatter.title || "Bio"}
        description={frontmatter.description || ""}
        image={frontmatter.thumbnail.childImageSharp.fluid.src}
      />
      <Bio standalone />
    </Layout>
  )
}

export const query = graphql`
  query ArtistBioPage {
    site {
      siteMetadata {
        title
        social {
          twitter
          facebook
        }
      }
    }
    markdownRemark(frontmatter: { templateKey: { eq: "bio-page" } }) {
      frontmatter {
        title
        description
        thumbnail {
          childImageSharp {
            fluid(maxWidth: 1360) {
              ...GatsbyImageSharpFluid
            }
          }
        }
      }
    }
  }
`
