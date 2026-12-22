import React from "react";
// import PropTypes from "prop-types";
import { graphql } from "gatsby";
import Layout from "../components/layout"
import Seo from "../components/seo"
import PostCardHome from "../components/postCardHome"
import Bio from "../components/bio"

// eslint-disable-next-line
const IndexPage = ({ data }) => {
    const siteTitle = data.site.siteMetadata.title
    const social = data.site.siteMetadata.social
    const posts = data.allMarkdownRemark.edges

    return (
        <Layout home title={siteTitle} social={social}>
            <Seo
                title={data.markdownRemark.frontmatter.title}
                description={data.markdownRemark.frontmatter.description ||  ''}
                image={data.markdownRemark.frontmatter.thumbnail.childImageSharp.fluid.src}

            />           
            <div className="home-feed">
                {posts.map(({ node }) => (
                    <PostCardHome key={node.fields.slug} node={node} />
                ))}
            </div>
            <Bio />
        </Layout>
    )
}
export default IndexPage
export const IndexPageQuery = graphql`
  query IndexPage {
    site {
        siteMetadata {
          title
          social{
            twitter
            facebook
          }    
        }
      }
      markdownRemark(frontmatter: {templateKey: {eq: "index-page"}}) {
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
        filter: {frontmatter: {pagetype: {eq: "main"}}}
        limit: 30
        sort: {frontmatter: {number: ASC}}
      ) {
        edges {
          node {
            fields {
              slug
            }
            frontmatter {
              date(formatString: "MMMM DD,YYYY")
              title
              description
              coverLogo {
                publicURL
              }
              logoWidth
              card {
                category
                index
                role
                studio
                year
              }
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
      }
  }
`;
