import React from "react";
import PropTypes from "prop-types";
import { graphql, withPrefix } from "gatsby";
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
<p>We first revealed Witchfire, our studio’s second game and an entirely <strong>new IP</strong>, with a bait-and-switch trailer at <strong>The Game Awards 2017</strong>. The game blends dark fantasy with visceral, fast-paced gunplay.</p>
<p>Developed by a core team of just 12, Witchfire entered Early Access in 2023. Our return to <strong>The Game Awards 2026</strong> marked another milestone, with a cinematic trailer that offered a deeper glimpse into its mysterious world and announced the full release for February 2027.</p>
  <div className="game-stores">
             <a href="https://store.steampowered.com/app/3156770/Witchfire/" target="_blank" rel="noopener noreferrer" >
              <img src={withPrefix("/img/pro/Store_S.svg")} alt="Steam" />
             </a>
             <a href="https://store.epicgames.com/en-US/p/witchfire-db273e" target="_blank" rel="noopener noreferrer" >
              <img src={withPrefix("/img/pro/Store_E.svg")} alt="Epic Games Store" />
             </a>
  </div>
  <figure className="post-content-image-game game-image-wide">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr002)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>Raw in-engine footage by <strong>Adam Bryła</strong></figcaption>
  </figure>
<h2>Lore </h2>
  <p>Armed with strange weapons and forbidden pagan magic, you hunt a powerful witch who holds the key to your salvation.</p>
  <figure className="post-content-image-game game-image-text">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr003)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>Screenshot by <strong>Michał Raczyński</strong></figcaption>
  </figure>
<h2>Visual language</h2>
<p>Rooted in the traditions of classical painting, we pursued a form of <strong>painterly realism</strong> that would ground the player in a tangible, believable world and lend the same sense of authenticity to its supernatural elements.</p>
<p>Major influences shaped our visual language.</p>
<ul>
  <li>The Romantic notion of the sublime — the capacity of a landscape to <strong>evoke beauty, awe and unease</strong> in equal measure. The Hudson River School exemplifies this idea, as I briefly discussed in <a href="https://www.theastronauts.com/2019/03/art-direction-wallpapers/" target="_blank" rel="noopener noreferrer"><em>2019 – Art Direction in Witchfire</em></a> on The Astronauts’ blog. As development progressed, our understanding of the sublime deepened and we found more concrete ways to evoke it in the game.</li>
  <li>From Baroque painting, we borrowed the theatrical use of chiaroscuro, employing light and shadow to direct the eye and <strong>heighten the emotional intensity of a space.</strong></li>
</ul>

<h2>Space</h2>
<p>Resolve the gameplay loop into a spatial and temporal structure that gives the game its rhythm and shapes the emotional arc of the journey.</p>
<h3 className="witchfire-subtitle">Combat</h3>
<div className="game-band-split witchfire-spaces">
  <p>To establish a clear visual hierarchy, we treat our environments as <strong>theatrical backdrops</strong>. Their dark, restrained tones let the <strong>spectacle of combat</strong> take centre stage. Even the lighting shifts as the danger intensifies.</p>
  <figure className="post-content-image-game game-band-image">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_keyart_sketch)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>Screenshot by <strong>Misha Kovyatkin</strong></figcaption>
</figure>
</div>
<p>Once the dust of battle settles, the surroundings come back into focus.</p>
<h3 className="witchfire-subtitle">Exploration</h3>
<div className="game-band-split witchfire-spaces">
  <p>We wanted these slower-paced moments to carry an emotional weight of their own, <strong>sustaining the illusion of a world</strong> that extends beyond the immediate demands of combat. In each location, we interwove hidden paths that spark curiosity with grand vistas.</p>
  <figure className="post-content-image-game game-band-image">
    <GatsbyImage image={getImage(post.frontmatter.spaces_landscape)}
      className="kg-image" alt="Witchfire landscape" />
  </figure>
</div>

<h2>Environment</h2>
<p>We grounded our world in the landscapes and climate of Europe and the material culture of the Middle Ages, exploring how that world might have evolved along an alternative historical timeline.</p>
<p>Photogrammetry helped us capture the subtleties of the natural world while providing a consistent frame of reference against which we could measure and refine our more fantastical creations, lending them the same sense of physical authenticity.</p>
<p>Despite the small size of our team, we chose to handcraft every area, giving each a distinct identity and a strong sense of place.</p>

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
          spaces_landscape { childImageSharp { gatsbyImageData } }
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




