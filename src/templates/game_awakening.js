import React from "react";
import PropTypes from "prop-types";
import { graphql } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import Layout from "../components/layout"
import Seo from "../components/seo"
// eslint-disable-next-line


const GameAPage = (props) => {

// JAK NIE ZADZIAŁA TO MOZANA USTAWI MANUALNIEL   const siteTitle = "Your Static Title Here";
// <h1 className="post-content-title">{post.frontmatter.title}</h1>
  const siteTitle = props.data.site.siteMetadata.title

    const { markdownRemark: post, site } = props.data;

    return (
        <Layout location={props.location} title={siteTitle } social={site.siteMetadata.social}>
        <Seo
          title={post.frontmatter.title}
          description={post.frontmatter.seoDescription || post.frontmatter.description}
          image={post.frontmatter.thumbnail?.childImageSharp?.gatsbyImageData?.images.fallback.src}
        />        







<article
        className={`post-content-game ${post.frontmatter.thumbnail || `no-image`}`}
      >

 <header className="post-content-header">
 <h1 className="post-content-title">{post.frontmatter.title}</h1>    {/*<h1 className="post-content-title">Witchfire</h1>*/}
 </header>

        {post.frontmatter.description && (
          <p className="post-content-excerpt">{post.frontmatter.description}</p>
        )
      }

          {post.frontmatter.thumbnail && (
            <div className="post-content-image-game">
              <GatsbyImage
                image={getImage(post.frontmatter.featuredimage)}
                className="kg-image"
                alt={post.frontmatter.title} />
            </div>
          )} 








{/* THUMB BEFORE BODY  */}




{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}


{/*   #######################################  POST CONTENT */}

<div className="post-content article-copy game-awakening">
<p>
"The Awakening" is an unpublished conceptual experience that blends the aesthetics of live concerts, theater, and dreams. On this surreal first-person journey, you travel through immersive audiovisual landscapes. Your subconscious choices shape the environment and the music around you, guiding you through a world of light and sound.
</p>
<center>



</center>



<figure className="post-content-image-game game-image-text">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption></figcaption>
</figure>

<figure className="post-content-image-game game-image-text">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_a_scr001)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption></figcaption>
</figure>



<h2>Lore</h2>

<p>You wake up in an empty, windy desert. The only thing you can see is a flickering glint far in the distance. You could choose to ignore it, suspecting it’s a mirage, but no matter which way you go, you’ll find yourself drawn to yet another shimmering spot. Is it real or just another illusion?</p>

<p>As you draw closer, the shape starts to come into focus. It’s a train station. With each step, familiar sounds grow louder, echoing in the empty air. Yet when you finally reach the station and step inside, you realize it’s completely deserted.</p>


<figure className="post-content-image-game">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr002)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption></figcaption>
</figure>




<figure className="post-content-image-game">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr003)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption></figcaption>
</figure>

<h4>Return</h4>



<figure className="post-content-image-game">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr004)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption></figcaption>
</figure>



<h2>Assets</h2>


<figure className="post-content-image-game">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr005)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption></figcaption>
</figure>

<figure className="post-content-image-game">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr006)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption></figcaption>
</figure>

























</div>
        </article>


      </Layout>
    );
};

GameAPage.propTypes = {
    data: PropTypes.object.isRequired,
};

export default GameAPage;

export const GameAPageQuery = graphql`
  query GameAPage {
    site {
        siteMetadata {
          title
          social{
            twitter
            facebook
          }
        }
      }
    markdownRemark(frontmatter: {templateKey: {eq: "game_awakening"}}) {
        frontmatter {
          title
          description
          seoDescription


          thumbnail {
            childImageSharp {
              gatsbyImageData(layout: FULL_WIDTH)
            }
          }


          thumbnail_a_scr001 {
            childImageSharp {
              gatsbyImageData(layout: FULL_WIDTH)
            }
          }
          thumbnail_scr001 {
            childImageSharp {
              gatsbyImageData
            }
          }
          thumbnail_scr002 {
            childImageSharp {
              gatsbyImageData
            }
          }
          
          thumbnail_scr003 {
            childImageSharp {
              gatsbyImageData
            }
          }
          featuredimage {
            childImageSharp {
              gatsbyImageData
            }
          }

          thumbnail_scr004 {
            childImageSharp {
              gatsbyImageData
            }
          }

          thumbnail_scr005 {
            childImageSharp {
              gatsbyImageData
            }
          }


          
          thumbnail_scr006 {
            childImageSharp {
              gatsbyImageData
            }
          }


          
          thumbnail_scr007 {
            childImageSharp {
              gatsbyImageData
            }
          }

          



        }
        html
      }
  }
`;




