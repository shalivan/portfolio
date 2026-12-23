import React from "react"
import { graphql } from "gatsby"
import Layout from "../components/layout"
import Seo from "../components/seo"
import PostCardProject from "../components/postCardProject"
import { galleryOrder } from "../utils/galleryOrder"

export default function ProjectsPage({ data }) {
  const { title, social } = data.site.siteMetadata
  const page = data.markdownRemark.frontmatter
  return (
    <Layout title={title} social={social}>
      <Seo title={page.title} description={page.description} image={page.thumbnail.publicURL} />
      <h2 className="category-title">{page.title}</h2>
      <blockquote>{page.description}</blockquote>
      <hr />
      <div className="post-feed">
        {galleryOrder(data.allMarkdownRemark.edges).map(({ node }) => (
          <PostCardProject key={node.fields.slug} node={node} />
        ))}
      </div>
    </Layout>
  )
}

export const query = graphql`
  query ProjectsGallery {
    site {
      siteMetadata { title social { twitter facebook } }
    }
    markdownRemark(frontmatter: { templateKey: { eq: "projects-page" } }) {
      frontmatter { title description thumbnail { publicURL } }
    }
    allMarkdownRemark(
      filter: { frontmatter: { templateKey: { eq: "projects-sub-page" } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      edges {
        node {
          fields { slug }
          frontmatter {
            title
            galleryPosition
            card { category role studio year }
            thumbnailPosition
            thumbnail {
              childImageSharp { gatsbyImageData(width: 1920, layout: CONSTRAINED) }
            }
          }
        }
      }
    }
  }
`
