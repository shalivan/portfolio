import React from "react";
// import PropTypes from "prop-types";
import { graphql } from "gatsby";
import Layout from "../components/layout"
import Seo from "../components/seo"
import PostCardTypo from "../components/postCardTypo"

// eslint-disable-next-line
const WorkPage = ({ data }) => {
  const siteTitle = data.site.siteMetadata.title
  const social = data.site.siteMetadata.social
  const posts = data.allMarkdownRemark.edges

  return (
    <Layout title={siteTitle} social={social}>
      <Seo
        title={data.markdownRemark.frontmatter.title}
        description={data.markdownRemark.frontmatter.description || ''}
        image={data.markdownRemark.frontmatter.thumbnail.childImageSharp.fluid.src}

      />

      {data.site.siteMetadata.description && (
        <header className="page-head">
          <h2 className="page-head-title">
            {data.site.siteMetadata.description}
          </h2>
        </header>
      )}


{/* BODY OF PAGE */}
{/* Above cards */}
<h2 id="blockquote" className="category-title">Typography</h2>
<blockquote> Spotlighting commercial and private projects centered around <strong>typography</strong> and brand <strong>identity</strong> design.  </blockquote>
<hr />

      <div className="post-feed">
        {posts.map(({ node }) => (
          <PostCardTypo key={node.fields.slug} node={node} />
        ))}
      </div>

    </Layout>
  )
}
export default WorkPage
export const WorkPageQuery = graphql`
query IndexPage {
  site {
    siteMetadata {
      title
      author
      social{
        twitter
        facebook
      }
    }
  }
  markdownRemark(frontmatter: {templateKey: {eq: "typo-page"}}) {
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
  allMarkdownRemark(
    filter: {frontmatter: {templateKey: {eq: "typo-sub-page"}}}
    limit: 30
    sort: {frontmatter: {galleryPosition: ASC}}
  ) {
    edges {
      node {
        fields {
          slug
        }
        frontmatter {
          title
          card {
            category
            role
            studio
            year
          }
          thumbnail {
            publicURL
          }
        }
      }
    }
  }
}
`;
