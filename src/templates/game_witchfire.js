import React from "react";
import PropTypes from "prop-types";
import { graphql } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import Layout from "../components/layout"
import Seo from "../components/seo"
// eslint-disable-next-line


const GameWFPage = (props) => {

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
              <figcaption>Key art sketches by <strong>Snapfingers</strong></figcaption>
            </figure>
          )} 








{/* THUMB BEFORE BODY  */}




{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}


{/*   #######################################  POST CONTENT */}

<div className="post-content article-copy game-witchfire">
{post.frontmatter.coverLogo?.publicURL && (
  <img src={post.frontmatter.coverLogo.publicURL} className="game-article-logo" alt={post.frontmatter.title} />
)}
<p>At <strong>The Game Awards 2017</strong>, we revealed Witchfire, our <strong>new IP</strong> and the second game from <strong>The Astronauts</strong>. We wanted to combine a mystical atmosphere with dynamic, fun gameplay. Our team of 12 launched Witchfire in Early Access in 2023. The game is now available on Steam and the Epic Games Store.
</p>
  <center>
             <a href="https://store.steampowered.com/app/3156770/Witchfire/" target="_blank" rel="noopener noreferrer" className="button primary">
              Steam
              </a> 
                 &nbsp;&nbsp;&nbsp;  / &nbsp;&nbsp;&nbsp; 
              <a href="https://store.epicgames.com/en-US/p/witchfire-db273e" target="_blank" rel="noopener noreferrer" className="button primary">
              Epic Games Store
              </a> 

  </center>
  <figure className="post-content-image-game game-image-wide">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr002)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>Raw in-engine footage by <strong>Adam Bryła</strong></figcaption>
  </figure>
<h2>Lore </h2>
  <p>Armed with strange weapons and forbidden pagan magic, you hunt a powerful witch who holds the key to your salvation. Witchfire is a dark fantasy first-person shooter.</p>
  <figure className="post-content-image-game game-image-text">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr003)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>Screenshot by <strong>Michał Raczyński</strong></figcaption>
  </figure>
<h2>Articles </h2>
  <div className="project-notes">
  I wrote this article for The Astronauts’ blog during the development of Witchfire.
  <ul>
    <li><a href="https://www.theastronauts.com/2019/03/art-direction-wallpapers/" target="_blank" rel="noopener noreferrer"> <strong>Art Direction Note</strong> – I discuss the influences and choices that shaped our art direction.</a></li>
  </ul>
</div>

<figure className="post-content-image-game game-image-text">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_keyart_sketch)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>Screenshot by <strong>Misha Kovyatkin</strong></figcaption>
</figure>



<h2>Awards </h2>
<p>
Witchfire received award nominations while in Early Access.
</p>
<div className="project-notes">
  Nominee
  <ul>
    <li><strong>Best Game Design</strong> at Digital Dragons</li>
    <li><strong>Best Game Art</strong> at Digital Dragons</li>
  </ul>
</div>

      {/* <hr />
      <figure className="post-content-image-game">
                <GatsbyImage
                      image={getImage(post.frontmatter.thumbnail_scr001)}
                      className="kg-image"
                      alt={post.frontmatter.title} />
                  <figcaption>InEngine Footage by Adam Bryła </figcaption>
      </figure>
      */}

      {/*
      <figure className="post-content-image-game">
                <GatsbyImage
                      image={getImage(post.frontmatter.thumbnail_poster)}
                      className="kg-image"
                      alt={post.frontmatter.title} />
                  <figcaption>Witchfire posters by various artists.</figcaption>
      </figure>
      */}


<figure className="post-content-image-game game-image-wide">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr001)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>Raw in-engine footage by <strong>Adam Bryła</strong></figcaption>
</figure>



<h2>Written About Us</h2>



          <h5>
            <strong>IGN - Jarrett Green</strong>
          </h5>
          <blockquote>
          “I am firmly caught in the spell of this black magic banger.”
          </blockquote>




<h2>Media </h2>
  <div className="project-notes">
  <ul>
    <li><a href="https://www.youtube.com/-zqjNkdXT94" target="_blank" rel="noopener noreferrer"> Reveal trailer from The Game Awards 2019.</a></li>
    <li><a href="https://youtu.be/QsRX_hGy33A" target="_blank" rel="noopener noreferrer"> Witchfire - The Wailing Tower Update Teaser.</a></li>
    <li><a href="https://youtu.be/UM8JVyKtzuI" target="_blank" rel="noopener noreferrer"> Witchfire - NVIDIA CES 2023.</a></li>
  </ul>
</div>

<figure className="post-content-image-game game-image-wide game-image-closing">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_atmo2)}
                className="kg-image"
                alt={post.frontmatter.title} />
</figure>



 {/* 

TWEEETY NA WYPADEK JAK BY BYŁO API 
https://x.com/TheAstroCrew/status/1823105934702288918

*/}
  





         {/* <iframe width="720"  className="player" height="405" src="https://www.youtube.com/embed/-zqjNkdXT94" title="Witchfire Teaser" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
 */}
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

GameWFPage.propTypes = {
    data: PropTypes.object.isRequired,
};

export default GameWFPage;

export const GameWFPageQuery = graphql`
  query GameWFPage {
    site {
        siteMetadata {
          title
          social{
            twitter
            facebook
          }
        }
      }
    markdownRemark(frontmatter: {templateKey: {eq: "game_witchfire"}}) {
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
          thumbnail_atmo2 {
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
          thumbnail_keyart_sketch {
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




