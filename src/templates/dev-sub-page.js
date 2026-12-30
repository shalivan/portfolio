import React from "react"
import { graphql } from "gatsby"
import GalleryHeader from "../components/galleryHeader"
import Layout from "../components/layout"
import Seo from "../components/seo"

const BlogPostTemplate = (props) => {
  const post = props.data.markdownRemark
  const siteTitle = props.data.site.siteMetadata.title
  const social = props.data.site.siteMetadata.social
  return (
    <Layout location={props.location} title={siteTitle} social={social}>
      <Seo
        title={post.frontmatter.title}
        description={post.frontmatter.description || post.excerpt}
        image={post.frontmatter.thumbnail.childImageSharp.gatsbyImageData.images.fallback.src}

      />
      <article
        className={`post-content ${post.frontmatter.thumbnail || `no-image`}`}
      >
        <GalleryHeader post={post} />
        <div
          className="post-content-body"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </article>
    </Layout>
  );

}

export default BlogPostTemplate

export const pageQuery = graphql`
  query BlogPostBySlug($slug: String!) {
    site {
      siteMetadata {
        title
        social{
          twitter
          facebook
        }
      }
    }
    markdownRemark(fields: { slug: { eq: $slug } }) {
      
      id
      html
      frontmatter {
        title
        date(formatString: "MMMM DD, YYYY")
        description
        thumbnail {
          childImageSharp {
            gatsbyImageData(layout: FULL_WIDTH)
          
          }
        }
    
      }
    }
  }
`
