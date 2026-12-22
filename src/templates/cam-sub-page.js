import React from "react"
import { graphql } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image";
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
  image={post.frontmatter.thumbnails?.[0]?.image?.childImageSharp?.gatsbyImageData?.images.fallback.src}
/>
{/* #######################################  headerb  post-content-cam << ustawienia szerokosci  w #screen.css  */}




<article
        className={`post-content-cam ${post.frontmatter.thumbnail || `no-image`}`}
      >

  <header className="post-content-header">
  <h1 className="post-content-title">{post.frontmatter.title}</h1>
  </header>

        {post.frontmatter.description && (
          <p className="post-content-excerpt">{post.frontmatter.description}</p>











          
        )}
{/*   #######################################  thumbnail removed */}
{/*        {post.frontmatter.thumbnail && (
          <div className="post-content-image">
            <GatsbyImage
              image={getImage(post.frontmatter.thumbnail)}
              className="kg-image"
              alt={post.frontmatter.title} />
          </div>
        )} 
*/}




{post.frontmatter.thumbnails && post.frontmatter.thumbnails.map((thumbnail, index) => (
  <div key={index} className="post-content-image">
    <GatsbyImage
      image={getImage(thumbnail.image)}
      className="kg-image"
      alt={post.frontmatter.title}
    />
  </div>
))}





{/*   #######################################  body html from md */}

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
      thumbnails {
        image {
          childImageSharp {
            gatsbyImageData(layout: FULL_WIDTH)
          }
        }
      }
    }
  }
}
`
