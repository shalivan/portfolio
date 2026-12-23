import React from "react"
import { graphql, Link, navigate, useStaticQuery, withPrefix } from "gatsby"
import { galleryOrder } from "../utils/galleryOrder"
import { radius } from "../utils/returnShape"
import EdgeIcon, { sideRadius } from "./edgeIcon"
import { NavigationRipple } from "./navigationRipple"

const openDepth = 108

function burst(ripple, side) {
  const x = side === "left" ? openDepth : document.documentElement.clientWidth - openDepth
  ripple.start(side, x, window.innerHeight / 2, sideRadius)
}

function useArticles(category) {
  const { allMarkdownRemark } = useStaticQuery(graphql`
    query ArticleNeighbors {
      allMarkdownRemark(
        filter: { frontmatter: { templateKey: { regex: "/^(game_|(pro|cam|dev|typo|projects)-sub-page$)/" } } }
        sort: { frontmatter: { date: DESC } }
      ) {
        edges {
          node {
            fields { slug }
            frontmatter { title number galleryPosition }
          }
        }
      }
    }
  `)
  let posts = allMarkdownRemark.edges.filter(({ node }) => node.fields.slug.split("/")[2] === category)
  if (category === "games") {
    posts.sort((a, b) => a.node.frontmatter.number - b.node.frontmatter.number)
  } else {
    posts = galleryOrder(posts)
  }
  return posts.map(({ node }) => ({
    path: "/" + node.fields.slug.split("/").slice(2).join("/"),
    title: node.frontmatter.title,
  }))
}

export function SideLink({ article, side, active, pressed, fromGallery, onPhoto, onClose, topButton }) {
  const ripple = React.useContext(NavigationRipple)
  const container = React.useRef(null)
  const icon = React.useRef(null)
  const initiallyOpen = React.useRef(active).current
  const depth = React.useRef(initiallyOpen ? openDepth : -2 * radius)
  const [focused, setFocused] = React.useState(false)
  const shown = active || focused
  const direction = side === "left" ? "Previous" : "Next"
  const isExit = !article && !onPhoto
  const label = isExit ? "Close article and return to gallery" : direction + (onPhoto ? " photo" : " article")
  const Control = article ? Link : "button"
  function onArticleClick(event) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    burst(ripple, side)
  }
  const action = article
    ? { to: article.path, replace: true, state: { fromGallery }, onClick: onArticleClick }
    : { type: "button", onClick: onPhoto || onClose }

  React.useEffect(() => {
    const target = shown ? openDepth : -2 * radius
    const start = depth.current
    if (start === target) return
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    // Reposition while collapsed, even if the pointer just re-entered the edge.
    const duration = reduced || topButton?.current?.hidden ? 0 : (shown ? 220 : 600)
    const startTime = performance.now()
    let frame
    function draw(time) {
      const t = duration ? Math.min(1, Math.max(0, (time - startTime) / duration)) : 1
      const eased = shown ? 1 - (1 - t) ** 3 : t * t
      depth.current = start + (target - start) * eased
      container.current.style.setProperty("--depth", `${depth.current}px`)
      icon.current.draw(depth.current)
      if (t < 1) frame = requestAnimationFrame(draw)
    }
    if (!duration) return draw(startTime)
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [shown, topButton])

  return (
    <div ref={container} data-visible={shown} data-active={active} data-pressed={active && pressed}
      style={initiallyOpen ? { "--depth": `${openDepth}px` } : undefined}
      className={side === "left" ? "article-side article-left" : "article-side article-right"}>
      <Control
        {...action}
        aria-label={article?.title ? `${label}: ${article.title}` : label}
        onFocus={event => setFocused(event.target.matches(":focus-visible"))}
        onBlur={() => setFocused(false)}
      >
        <EdgeIcon ref={icon} side isExit={isExit} initiallyOpen={initiallyOpen}
          centerRef={onPhoto ? undefined : ripple[side]} />
      </Control>
    </div>
  )
}

export function edgeAt(x, y, current) {
  const width = document.documentElement.clientWidth
  const edge = width * 0.12
  // Keep the emerging circle reachable even on narrow screens.
  const nearArrow = Math.abs(y - window.innerHeight / 2) < 70
  if (x <= edge || (current === "left" && nearArrow && x < 166)) return "left"
  if (width - x <= edge || (current === "right" && nearArrow && width - x < 166)) return "right"
  return null
}

// Gatsby renders the incoming article before unmounting the outgoing one.
// Share its hover for that handoff only, keeping fullscreen photos independent.
let articleHover = null

export function useEdgeHover(rememberArticle = false) {
  const [side, setSide] = React.useState(rememberArticle ? articleHover : null)
  const [pressed, setPressed] = React.useState(false)
  React.useEffect(() => {
    if (!rememberArticle) return
    articleHover = side
    return () => { articleHover = null }
  }, [rememberArticle, side])
  React.useEffect(() => {
    function move(event) {
      if (event.pointerType !== "mouse" || event.buttons) return
      setSide(current => edgeAt(event.clientX, event.clientY, current))
    }
    // The full edge is clickable, so respond even when the press misses the SVG.
    function press(event) {
      if (event.pointerType !== "mouse" || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      if (event.target.closest(".site-head, .article-top, .article-return, video, audio, input, textarea, select")) return
      const edge = edgeAt(event.clientX, event.clientY, side)
      if (!edge) return
      setSide(edge)
      setPressed(true)
    }
    function release(event) {
      setPressed(false)
      move(event)
    }
    function clear() {
      setPressed(false)
      setSide(null)
    }
    window.addEventListener("pointerdown", press)
    window.addEventListener("pointerup", release)
    window.addEventListener("pointercancel", clear)
    window.addEventListener("pointermove", move)
    document.documentElement.addEventListener("pointerleave", clear)
    window.addEventListener("blur", clear)
    return () => {
      window.removeEventListener("pointerdown", press)
      window.removeEventListener("pointerup", release)
      window.removeEventListener("pointercancel", clear)
      window.removeEventListener("pointermove", move)
      document.documentElement.removeEventListener("pointerleave", clear)
      window.removeEventListener("blur", clear)
    }
  }, [side])
  return { side, pressed }
}

export default function ArticleSides({ category, pathname, fromGallery, onClose, topButton }) {
  const ripple = React.useContext(NavigationRipple)
  const articles = useArticles(category)
  const index = articles.findIndex(item =>
    withPrefix(item.path).replace(/\/$/, "") === decodeURI(pathname).replace(/\/$/, "")
  )
  const { side, pressed } = useEdgeHover(true)
  const previous = articles[index - 1]?.path
  const next = index >= 0 ? articles[index + 1]?.path : undefined

  React.useEffect(() => {
    if (index < 0) return
    // Clicks can arrive before the first animation frame or without a move.
    function open(event) {
      if (event.defaultPrevented || !event.detail || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      if (event.pointerType ? event.pointerType !== "mouse" : !window.matchMedia("(hover: hover)").matches) return
      const edge = edgeAt(event.clientX, event.clientY, side)
      if (!edge || (edge === "left" && topButton.current?.hidden) || !window.getSelection()?.isCollapsed) return
      // Capture edge clicks before the photo viewer, including Markdown image links.
      if (event.target.closest("[data-article-photo]")) {
        event.preventDefault()
        event.stopPropagation()
      } else if (event.target.closest("a, button, input, textarea, select, video, audio, [contenteditable]")) {
        return
      }
      const path = edge === "left" ? previous : next
      if (!path) return onClose()
      burst(ripple, edge)
      navigate(path, { replace: true, state: { fromGallery } })
    }
    window.addEventListener("click", open, true)
    return () => window.removeEventListener("click", open, true)
  }, [index, previous, next, fromGallery, side, onClose, ripple, topButton])

  if (index < 0) return null
  return (
    <>
      <SideLink side="left" article={articles[index - 1]} active={side === "left"} pressed={pressed}
        fromGallery={fromGallery} onClose={onClose} topButton={topButton} />
      <SideLink side="right" article={articles[index + 1]} active={side === "right"} pressed={pressed} fromGallery={fromGallery} onClose={onClose} />
    </>
  )
}
