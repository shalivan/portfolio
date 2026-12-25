import React from "react"
import { Link } from "gatsby"
import ArticleNavigation from "./articleReturn"
import ArticleViewer from "./articleViewer"
import MenuDot from "./menuDot"
import { useLocation } from '@reach/router';
import { profiles } from "../../siteConfig"
import "../utils/normalize.css"
import "../utils/css/screen.css"

function ThemeToggle() {
  const [dark, setDark] = React.useState(true)

  React.useEffect(() => {
    setDark(document.documentElement.classList.contains("dark-mode"))
  }, [])

  function toggleTheme() {
    const enabled = document.documentElement.classList.toggle("dark-mode")
    setDark(enabled)
    try {
      localStorage.setItem("portfolio-theme", enabled ? "dark" : "light")
    } catch {
      // The switch still works when browser storage is disabled.
    }
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label="Dark mode"
      aria-pressed={dark}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
          </>
        ) : (
          <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
        )}
      </svg>
    </button>
  )
}

const Layout = props => {
  const data = useLocation()
  const gallery = /\/(games|dev|pro|cam|typo|projects)\/?$/.test(data.pathname)
  const article = data.pathname.match(/\/(games|cam|dev|pro|typo|projects)\/[^/]+\/?$/)
  const isSection = name => new RegExp(`/${name}(?:/|$)`).test(data.pathname)
  const { title, children } = props
  // const path = props&&props.location&&props.location

 // >?Addcategory
  // contct example 
              //  <li className={`nav-home  ${data.pathname.includes('/contact') ? 'nav-current' : ""} `} role="menuitem">
              //  <Link to={`/contact`}>projects</Link>
              //  </li>

  // formating  example 
               // <li className={`nav-home  ${data.pathname.includes('/elements') ? 'nav-current' : ""} `} role="menuitem">
                //  <Link to={`/elements`}>typo</Link>
               // </li>

  const [toggleNav, setToggleNav] = React.useState(false)
  const menuButton = React.useRef(null)

  React.useEffect(() => {
    if (!toggleNav) return
    function dismiss(event) {
      if (event.key === "Escape") {
        setToggleNav(false)
        menuButton.current.focus()
      }
    }
    const desktop = window.matchMedia("(min-width: 851px)")
    const close = () => setToggleNav(false)
    window.addEventListener("keydown", dismiss)
    desktop.addEventListener("change", close)
    return () => {
      window.removeEventListener("keydown", dismiss)
      desktop.removeEventListener("change", close)
    }
  }, [toggleNav])

  return (
    <div className={`site-wrapper ${toggleNav ? `site-head-open` : ``}`}>
      <header className="site-head">
        <div className="site-head-container">
          <button
            ref={menuButton}
            type="button"
            className="menu-toggle nav-dot"
            aria-label={toggleNav ? "Close menu" : "Open menu"}
            aria-expanded={toggleNav}
            aria-controls="navigation profile-navigation"
            onClick={() => setToggleNav(open => !open)}
          >
            <MenuDot kind="menu" />
          </button>
          <nav id="navigation" className="site-head-left">
            <ul className="nav" role="menu">
            <li className={`nav-home  ${data.pathname === '/' ? 'nav-current' : ""} `} role="menuitem">
                <Link to="/" className="home-mark nav-dot" aria-label="Home" onClick={() => setToggleNav(false)}>
                  <MenuDot kind="home" />
                  <span>home</span>
                </Link>
              </li>
              
              <li className={`nav-home  ${isSection('dev') ? 'nav-current' : ""} `} role="menuitem">
                <Link to={`/dev`}>games</Link>
              </li>


              <li className={`nav-home  ${isSection('pro') ? 'nav-current' : ""} `} role="menuitem">
                <Link to={`/pro`}>digital</Link>
              </li>
              
              <li className={`nav-home  ${isSection('cam') ? 'nav-current' : ""} `} role="menuitem">
                <Link to={`/cam`}>photo</Link>
              </li>


              <li className={`nav-home  ${isSection('typo') ? 'nav-current' : ""} `} role="menuitem">
                <Link to={`/typo`}>typo</Link>
              </li>
              <li className={isSection('projects') ? "nav-home nav-current" : "nav-home"} role="menuitem">
                <Link to="/projects/">projects</Link>
              </li>
            </ul>
          </nav>
          <div className="site-head-center">
            <Link className="site-head-logo" to={`/`}>
              {title}
            </Link>
          </div>
          <div className="site-head-right">
            <div id="profile-navigation" className="social-links">
              <Link to="/bio" activeClassName="bio-active" partiallyActive onClick={() => setToggleNav(false)}>bio</Link>
              <span className="nav-divider" aria-hidden="true" />
              {Object.entries(profiles).map(([name, url]) => (
                <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              ))}
              <span className="nav-divider" aria-hidden="true" />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>
      <main id="site-main" className="site-main">
        <div id="swup" className="transition-fade">
          {children}
        </div>
      </main>
      {(props.home || gallery) && !toggleNav && <ArticleNavigation topOnly />}
      {article && !toggleNav && (
        <ArticleViewer key={data.pathname}>
          <ArticleNavigation category={article[1]} pathname={data.pathname} fromGallery={data.state?.fromGallery} />
        </ArticleViewer>
      )}
    </div>
  )
}

export default Layout
