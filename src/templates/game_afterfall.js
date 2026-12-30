import React from "react";
import PropTypes from "prop-types";
import { graphql, withPrefix } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import Layout from "../components/layout"
import Seo from "../components/seo"
// eslint-disable-next-line


const GameAFPage = (props) => {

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
            <figure className="post-content-image-game">
              <GatsbyImage
                image={getImage(post.frontmatter.featuredimage)}
                className="kg-image"
                alt={post.frontmatter.title} />
              <figcaption>Keyart by <strong>Piotr Krężelewski</strong></figcaption>
            </figure>
          )} 








{/* THUMB BEFORE BODY  */}




{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}


{/*   #######################################  POST CONTENT */}

<div className="post-content article-copy game-afterfall">
{post.frontmatter.coverLogo?.publicURL && (
  <img src={post.frontmatter.coverLogo.publicURL} className="game-article-logo" alt={post.frontmatter.title} />
)}


<p>
Afterfall, formerly known as <strong>Bourgeoisie</strong>, began as a collaboration among friends. Originally conceived as an RPG set in post-apocalyptic Eastern Europe, it grew into a fan project.
 It was eventually sold to Nicolas Games S.A., where it became a shooter based on Afterfall lore.

</p>



<figure className="post-content-image-game game-image-text">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr001)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>Unreal Engine 3 screenshot.</figcaption>
</figure>




<h2>Lore </h2>

<p>In an alternate timeline, Nazi Germany developed the atom bomb just in time to stave off the Russian advance into Germany. This led to a three-way cold war between Germany, the United States, and the Soviet Union, all of which had developed atomic weapons. The three superpowers eventually started World War III, devastating the surface of the Earth.
</p>


<figure className="post-content-image-game game-image-text">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr002)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>Unreal Engine 3 screenshot.</figcaption>
</figure>



<figure className="post-content-image-game game-image-text">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_model004)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>Variations on the vault’s mutant inhabitants. Models by the Afterfall team.</figcaption>
</figure>



<figure className="post-content-image-game game-image-text">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_model003)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>Mutant boss. Models by the Afterfall team.</figcaption>
</figure>



<div className="afterfall-hussar" style={{ backgroundImage: "url(" + withPrefix("/img/dev/afterfall/afterfal_husarz_001.webp") + ")" }}>
  <img src={withPrefix("/img/dev/afterfall/BsNgY.jpg")} alt="Afterfall character model from three angles" loading="lazy" width="1500" height="754" />
</div>
<figure className="post-content-image-game game-image-wide game-map-attached">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_concept004)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>Concept art by the Afterfall team.</figcaption>
</figure>

<section className="game-band-white">
  <h2>Concept arts</h2>
  <p>bla bla bla</p>
</section>


<h2>Trailer </h2>


<div style={{ display: 'flex', justifyContent: 'center' }}>
  <iframe width="1200" src="https://www.youtube.com/embed/xUL5yPTW9Gk" title="Afterfall Insanity E3 2010 Teaser Trailer" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
</div>


<p>Reel showing my work on gameplay</p>

<iframe title="vimeo-player" src="https://player.vimeo.com/video/35271180?h=8d1d7dcc52" width="640" height="360" frameborder="0"    allowfullscreen></iframe>






         {/*  <div
          className="post-content-body"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />

*/}


</div>
        </article>


      </Layout>
    );
};

GameAFPage.propTypes = {
    data: PropTypes.object.isRequired,
};

export default GameAFPage;

export const GameAFPageQuery = graphql`
  query GameAFPage {
    site {
        siteMetadata {
          title
          social{
            twitter
            facebook
          }
        }
      }
    markdownRemark(frontmatter: {templateKey: {eq: "game_afterfall"}}) {
        frontmatter {
          title
          description
          seoDescription
          coverLogo {
            publicURL
          }


          thumbnail {
            childImageSharp {
              gatsbyImageData
            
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

          
          thumbnail_concept004 {
            childImageSharp {
              gatsbyImageData
            }
          }

          
          thumbnail_model001 {
            childImageSharp {
              gatsbyImageData
            }
          }

          thumbnail_model002 {
            childImageSharp {
              gatsbyImageData
            }
          }


          thumbnail_model003 {
            childImageSharp {
              gatsbyImageData
            }
          }
          thumbnail_model004 {
            childImageSharp {
              gatsbyImageData
            }
          }

          featuredimage {
            childImageSharp {
              gatsbyImageData
            }
          }


        thumbnail_poster {
          childImageSharp {
            gatsbyImageData
          }
        }



        }
        html
      }
  }
`;




