import React from "react";
import PropTypes from "prop-types";
import { graphql, withPrefix } from "gatsby";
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
            <figure className="post-content-image-game">
              <GatsbyImage
                image={getImage(post.frontmatter.featuredimage)}
                className="kg-image"
                alt={post.frontmatter.title} />
              <figcaption>Keyart by <strong>Adam Bryła</strong></figcaption>
            </figure>
          )} 








{/* THUMB BEFORE BODY  */}




{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}


{/*   #######################################  POST CONTENT */}

<div className="post-content article-copy game-awakening">
<section className="game-band-hero-image">
  <img
    src={withPrefix("/img/dev/awake/HighresScreenshot00014.png")}
    className="game-band-hero-bg"
    alt=""
    aria-hidden="true" />
  <div className="game-band-hero-content">
    {post.frontmatter.coverLogo?.publicURL && (
      <img src={post.frontmatter.coverLogo.publicURL} className="game-article-logo" alt={post.frontmatter.title} />
    )}
    <p>
    "THE AWAKENING" is an unpublished conceptual experience that blends the aesthetics of live concerts, theater, and dreams. On this surreal first-person journey, you travel through immersive audiovisual landscapes. Your subconscious choices shape the environment and the music around you, guiding you through a world of light and sound.
    </p>
  </div>
</section>

<section className="game-band-sand">
  <div className="game-band-split">
    <div className="game-band-split-text">
      <h2>bla bla bla</h2>
      <p>bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla.</p>
    </div>
    <div className="game-band-split-images">
      <figure className="post-content-image-game game-image-text">
        <GatsbyImage
          image={getImage(post.frontmatter.thumbnail_sand_01)}
          className="kg-image"
          alt={post.frontmatter.title} />
      </figure>
      <figure className="post-content-image-game game-image-text">
        <GatsbyImage
          image={getImage(post.frontmatter.thumbnail_sand_02)}
          className="kg-image"
          alt={post.frontmatter.title} />
      </figure>
    </div>
  </div>
</section>

<figure className="post-content-image-game game-image-wide game-band-image">
  <GatsbyImage
    image={getImage(post.frontmatter.thumbnail_after_sand)}
    className="kg-image"
    alt={post.frontmatter.title} />
</figure>

<div className="game-items-row">
  <img src={withPrefix("/img/dev/awake/awake_item_clc2.png")} alt="Clock asset" loading="lazy" />
  <img src={withPrefix("/img/dev/awake/awake_item_gram.png")} alt="Gramophone asset" loading="lazy" />
  <img src={withPrefix("/img/dev/awake/awake_item_tv.png")} alt="TV asset" loading="lazy" />
  <img src={withPrefix("/img/dev/awake/awake_item_clc1.png")} alt="Clock asset" loading="lazy" />
</div>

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


<div className="game-image-pair game-image-wide">
  <figure className="post-content-image-game">
    <GatsbyImage
      image={getImage(post.frontmatter.thumbnail_scr001)}
      className="kg-image"
      alt={post.frontmatter.title} />
    <figcaption></figcaption>
  </figure>
  <figure className="post-content-image-game">
    <GatsbyImage
      image={getImage(post.frontmatter.thumbnail_scr002)}
      className="kg-image"
      alt={post.frontmatter.title} />
    <figcaption></figcaption>
  </figure>
</div>




<figure className="post-content-image-game">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr003)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption></figcaption>
</figure>

<figure className="post-content-image-game game-image-wide game-band-image">
  <GatsbyImage
    image={getImage(post.frontmatter.thumbnail_blue_01)}
    className="kg-image"
    alt={post.frontmatter.title} />
</figure>

<section className="game-band-blue">
  <h2>Return</h2>
  <p>bla bla bla</p>
</section>

<figure className="post-content-image-game game-image-wide game-band-image game-image-closing">
  <GatsbyImage
    image={getImage(post.frontmatter.thumbnail_blue_02)}
    className="kg-image"
    alt={post.frontmatter.title} />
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
          coverLogo {
            publicURL
          }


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
          thumbnail_station {
            childImageSharp {
              gatsbyImageData(layout: FULL_WIDTH)
            }
          }
          thumbnail_sand_01 {
            childImageSharp {
              gatsbyImageData(layout: FULL_WIDTH)
            }
          }
          thumbnail_sand_02 {
            childImageSharp {
              gatsbyImageData(layout: FULL_WIDTH)
            }
          }
          thumbnail_after_sand {
            childImageSharp {
              gatsbyImageData(layout: FULL_WIDTH)
            }
          }
          thumbnail_blue_01 {
            childImageSharp {
              gatsbyImageData(layout: FULL_WIDTH)
            }
          }
          thumbnail_blue_02 {
            childImageSharp {
              gatsbyImageData(layout: FULL_WIDTH)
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




