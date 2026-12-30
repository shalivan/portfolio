import React from "react"
import { profiles } from "../../siteConfig"
import { graphql, useStaticQuery, withPrefix } from "gatsby"

const softwareNames = {
  Soft_G: "Gaea",
  Soft_H: "Houdini",
  Soft_IM: "InstaMAT",
  Soft_S: "Substance",
  Soft_ST: "SpeedTree",
  Soft_U: "Unreal Engine 4",
  Soft_Z: "ZBrush",
}

export default function Bio() {
  const { software } = useStaticQuery(graphql`
    query BioSoftware {
      software: allFile(
        filter: { sourceInstanceName: { eq: "uploads" }, relativeDirectory: { eq: "pro" }, name: { regex: "/^Soft_/" }, extension: { in: ["png", "svg"] } }
        sort: { name: ASC }
      ) {
        nodes { name relativePath extension }
      }
    }
  `)

  const icons = new Map()
  for (const file of software.nodes) {
    if (file.extension === "svg" || !icons.has(file.name)) icons.set(file.name, file)
  }

  return (
    <section id="bio" className="bio-section" aria-label="Bio">
      <div className="bio-panel">
        <div className="bio-grid">
          <h2 className="category-title">BIO</h2>
          <div className="bio-copy bio-intro">
            <p>
              Researching the field of Worldbuilding, R&D & Visual Systems.<br />
              Art Director at The Astronauts (Poland), operating at the hands-on intersection of visual direction and technical execution.<br />
              Played a key role in the visual foundations and IP creation of projects including Afterfall, The Vanishing of Ethan Carter, and Witchfire.<br />
              Deep into procedural systems, real-time shading, and Houdini-driven pipelines.
            </p>
          </div>
          <hr />
          <div className="bio-copy bio-credits">
            <h2>Credits</h2>
            <h3>Credited as Art Director</h3>
            <ul>
              <li><strong>Witchfire</strong> (2024): Art Director</li>
              <li><strong>The Vanishing of Ethan Carter</strong> (2015): Astronaut</li>
              <li><strong>Afterfall</strong> (2012): Art Director</li>
            </ul>

            <h3>Credited as Artist</h3>
            <ul>
              <li>NecroVisioN (2009): Artist</li>
              <li>Kholat (2015): Artist</li>
            </ul>

            <h3>Acknowledgments</h3>
            <ul>
              <li>Superhot (2016)</li>
              <li>Seven: The Days Long Gone (2017)</li>
              <li>MouseCraft (2014)</li>
            </ul>

          </div>
          <div className="bio-copy bio-awards">
            <h2>Awards</h2>
            <ul>
              <li>
                <a
                  href="https://awards.bafta.org/award/2015/games/game-innovation"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  BAFTA for <strong>“Game Innovation”</strong>
                </a>{" "}
                (2015)
              </li>
              <li>VMAG for <strong>“Indie 2014”</strong> (2014)</li>
              <li>EDGE Award for <strong>“Best Visual Design”</strong></li>
              <li>Digital Dragons for <strong>“Best Visual Art”</strong></li>
            </ul>

            <h2>Nominations</h2>
            <h3>The Vanishing of Ethan Carter (2014)</h3>
            <p><strong>2015</strong></p>
            <ul>
              <li><strong>British Academy Games Awards (BAFTA)</strong>
                <ul>
                  <li>Debut Game</li>
                  <li>Game Innovation</li>
                  <li>Original Property</li>
                </ul>
              </li>
              <li><strong>Game Developers Choice Awards (GDCA)</strong>
                <ul>
                  <li>Innovation Award <em>(Finalist)</em></li>
                  <li>Best Debut <em>(Finalist)</em></li>
                  <li>Best Narrative <em>(Finalist)</em></li>
                  <li>Best Visual Art <em>(Honorable Mention)</em></li>
                </ul>
              </li>
            </ul>
            <h3>Witchfire (Early Access: 2023–2026)</h3>
            <p><strong>2024</strong></p>
            <ul>
              <li><strong>Digital Dragons Awards</strong>
                <ul>
                  <li>Best Polish Game</li>
                  <li>Best Polish Game Design</li>
                  <li>Best Polish Game Visual Art</li>
                  <li>Best Polish Narrative</li>
                </ul>
              </li>
            </ul>
          </div>
          <div className="bio-copy bio-tools">
            <h2>Software</h2>
            <div className="bio-software">
              {Array.from(icons.values()).map(({ name, relativePath }) => (
                <img key={name} src={withPrefix("/img/" + relativePath)}
                  alt={softwareNames[name] || name.slice(5).replace(/_/g, " ")} loading="lazy" />
              ))}
            </div>

          </div>
          <hr />
          <div className="bio-copy bio-contact">
            <h2>Contact</h2>
            <nav className="bio-links" aria-label="Contact">
              {Object.entries(profiles).map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer">{name}</a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
