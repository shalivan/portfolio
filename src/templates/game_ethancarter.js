import React from "react";
import PropTypes from "prop-types";
import { graphql } from "gatsby";
import { GatsbyImage, getImage } from "gatsby-plugin-image";
import Layout from "../components/layout"
import Seo from "../components/seo"
// eslint-disable-next-line


const GameECPage = (props) => {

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
              <figcaption>Key screenshot by <strong>Adam Bryła</strong></figcaption>
            </figure>
          )} 








{/* THUMB BEFORE BODY  */}




{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}{/* POST CONTENT  */}


{/*   #######################################  POST CONTENT */}

<div className="post-content article-copy game-ethancarter">
{post.frontmatter.coverLogo?.publicURL && (
  <img src={post.frontmatter.coverLogo.publicURL} className="game-article-logo" alt={post.frontmatter.title} />
)}
<p>
Our <strong>team of eight</strong> developed The Vanishing of Ethan Carter in-house. It was <strong>the first IP from The Astronauts</strong>. We originally built the game in Unreal Engine 3 and later ported it to Unreal Engine 4 for PC, Xbox, PlayStation, and Nintendo Switch. The game’s dreamlike atmosphere and visuals draw you into Red Creek Valley, a magical place inspired by the Polish countryside. The game earned a <strong>Metascore of 83</strong>, and <strong>87% of 6,500 Steam reviews</strong> were positive. It sold <strong>over a million copies</strong>, received several prestigious award nominations, and won the <strong>BAFTA for Game Innovation</strong>. I share more about the development process in the blog posts below.
</p>
<center>

<a href="https://store.steampowered.com/app/258520/The_Vanishing_of_Ethan_Carter" target="_blank" rel="noopener noreferrer" className="button primary">
              Steam 
              </a> /               <a href="https://store.epicgames.com/pl/p/the-vanishing-of-ethan-carter" target="_blank" rel="noopener noreferrer" className="button primary">
              Epic Games Store
              </a> 

              

</center>
<div className="game-image-pair game-image-wide">
  <figure className="post-content-image-game">
    <GatsbyImage
      image={getImage(post.frontmatter.thumbnail_scr005)}
      className="kg-image"
      alt={post.frontmatter.title} />
    <figcaption>Concept art by <strong>Bernard Kowalczuk</strong></figcaption>
  </figure>
  <figure className="post-content-image-game">
    <GatsbyImage
      image={getImage(post.frontmatter.thumbnail_concept01)}
      className="kg-image"
      alt={post.frontmatter.title} />
    <figcaption>Concept art by <strong>Bernard Kowalczuk</strong></figcaption>
  </figure>
</div>

<h2>Lore</h2>

<p>
You play the game as Paul Prospero, an occult-minded detective who receives a disturbing letter from Ethan Carter. Realizing the boy is in grave danger, Paul arrives at Ethan’s home of Red Creek Valley, where things turn out to be even worse than he imagined. Ethan has vanished in the wake of a brutal murder, which Paul quickly discerns might not be the only local murder worth looking into.
</p>

<figure className="post-content-image-game game-image-text">
  <GatsbyImage
    image={getImage(post.frontmatter.thumbnail_scr002)}
    className="kg-image"
    alt={post.frontmatter.title} />
  <figcaption>Screenshot by <strong>Andrzej Poznański</strong></figcaption>
</figure>
<figure className="post-content-image-game game-image-text">
  <GatsbyImage
    image={getImage(post.frontmatter.thumbnail_scr003)}
    className="kg-image"
    alt={post.frontmatter.title} />
  <figcaption>Screenshot by <strong>Kamil Wojciekiewicz</strong></figcaption>
</figure>

<h2>Written About Us</h2>



          <h5>
            <strong>9/10 – GameSpot</strong>
          </h5>
          <blockquote>
          “A story told with a level of cleverness and elegance rarely seen in games.”
          </blockquote>

          <h5>
            <strong>9/10 – Eurogamer</strong>
          </h5>
          <blockquote>
          “Leaves you with several amazing memories; moments that you will want to talk to your friends about for hours.”
          </blockquote>

          <h5>
            <strong>9/10 – USgamer</strong>
          </h5>
          <blockquote>
          “One of the best games of the year.”
          </blockquote>







<figure className="post-content-image-game game-image-wide game-map-attached">
  <GatsbyImage
    image={getImage(post.frontmatter.thumbnail_map)}
    className="kg-image"
    alt={post.frontmatter.title} />
</figure>

<section className="game-band-parchment">
  <h2>World Building</h2>
  <p>How we build world temp.</p>
</section>

{/* <hr />

<figure className="post-content-image-game">
          <GatsbyImage
                image={getImage(post.frontmatter.thumbnail_scr001)}
                className="kg-image"
                alt={post.frontmatter.title} />
            <figcaption>InEngine Footage by Adam Bryła </figcaption>
</figure>
*/}




<h2>Awards </h2>


<h4>Winner </h4>
<div className="project-notes">
  <ul>
    <li><strong>Game Innovation</strong> at the British Academy Video Games Awards</li>
    <li><strong>Indie 2014</strong> at VMAG</li>
    <li><strong>Best Visual Design</strong> at EDGE</li>
    <li><strong>Best Visual Art</strong> at Digital Dragons</li>
  </ul>
  <h4>Nominee</h4>
  <ul>
    <li>PC <strong>GOTY</strong> at GameSpot</li>
    <li><strong>Debut Game</strong> at the British Academy Video Games Awards</li>
    <li><strong>New Intellectual Property</strong> at the British Academy Video Games Awards</li>
    <li><strong>Best Visual Design</strong> at the Golden Joystick Awards</li>
    <li><strong>Outstanding Achievement in Game Direction</strong> at D.I.C.E.</li>
    <li><strong>Outstanding Achievement in Art Direction</strong> at D.I.C.E.</li>
    <li><strong>Adventure Game of the Year</strong> at D.I.C.E.</li>
    <li><strong>Best Independent Game</strong> at The Game Awards</li>
    <li><strong>Excellence in Visual Achievement</strong> at the SXSW Gaming Awards</li>
    <li><strong>Innovation Award</strong> at the Game Developers Choice Awards</li>
    <li><strong>Best Debut</strong> at the Game Developers Choice Awards</li>
    <li><strong>Best Narrative</strong> at the Game Developers Choice Awards</li>
    <li><strong>Best PC Game</strong> at IGN</li>
    <li><strong>Best Graphics – Technology</strong> at IGN</li>
    <li><strong>Best Story</strong> at IGN</li>
    <li><strong>Best Adventure</strong> at IGN</li>
    <li><strong>Best Game Design</strong> at Digital Dragons</li>
    <li><strong>Best Polish Game</strong> at Digital Dragons</li>
  </ul>
  <h4>Honorable Mentions</h4>
  <ul>
    <li><strong>Best Visual Art</strong> at the Game Developers Choice Awards</li>
    <li><strong>Excellence in Graphics</strong> at IGF</li>
    <li>Seumas McNally Grand Prize at IGF</li>
  </ul>
  <a href="https://store.steampowered.com/app/258520/The_Vanishing_of_Ethan_Carter" target="_blank" rel="noopener noreferrer" className="button primary">
  The Vanishing of Ethan Carter wins the BAFTA for Game Innovation
  </a>
</div>
 {/*<iframe width="720"  height="405"  src="https://www.youtube.com/embed/hFgVQuBDeHU" title="The Vanishing of Ethan Carter wins for Game Innovation wins Best Game | BAFTA Games Awards 2015" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

*/}



<h2>Articles </h2>

<div className="project-notes">
  <ul>
    <li><a href="https://culture.pl/en/article/polish-game-the-vanishing-of-ethan-carter-awarded-by-bafta" target="_blank" rel="noopener noreferrer"> <strong>Polish Game The Vanishing of Ethan Carter Awarded by BAFTA.</strong>  </a></li>
  </ul>
  Here are some articles I wrote during development.
  <ul>
    <li><a href="https://www.theastronauts.com/2013/05/making-of-ethan-carter-at-the-mountains-of-madness/" target="_blank" rel="noopener noreferrer"> <strong>At the Mountains of Madness.</strong> Behind-the-scenes notes. </a></li>
    <li><a href="https://www.theastronauts.com/2014/02/approached-3d-foliage-vanishing-ethan-carter/" target="_blank" rel="noopener noreferrer"> <strong>How We Approached 3D Foliage in The Vanishing of Ethan Carter.</strong></a></li>
    <li><a href="https://www.theastronauts.com/2013/02/the-creative-process-indie-vs-aaa/" target="_blank" rel="noopener noreferrer"> <strong>The Creative Process: INDIE VS AAA</strong> </a></li>
  </ul>
</div>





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

GameECPage.propTypes = {
    data: PropTypes.object.isRequired,
};

export default GameECPage;

export const GameECPageQuery = graphql`
  query GameECPage {
    site {
        siteMetadata {
          title
          social{
            twitter
            facebook
          }
        }
      }
    markdownRemark(frontmatter: {templateKey: {eq: "game_ethancarter"}}) {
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
          thumbnail_concept01 {
            childImageSharp {
              gatsbyImageData
            }
          }
          thumbnail_map {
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




