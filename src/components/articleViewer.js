import React from "react"
import { edgeAt, SideLink, useEdgeHover } from "./articleSides"

// Use the same responsive sources as the article, including lazy photos that
// haven't entered the viewport yet. Only mount the selected picture.
function Photo({ image }) {
  const picture = image.closest("picture")
  const sources = picture ? Array.from(picture.querySelectorAll("source")) : []
  return (
    <picture>
      {sources.map((source, i) => (
        <source key={i} type={source.type} media={source.media || undefined}
          srcSet={source.srcset || source.dataset.srcset} sizes="100vw" />
      ))}
      <img className={image.classList.contains("typo-logo") ? "typo-logo" : undefined}
        alt={image.alt} draggable={false} sizes="100vw"
        srcSet={image.srcset || image.dataset.srcset} src={image.dataset.src || image.src} />
    </picture>
  )
}

function Viewer({ photos, start, close }) {
  const dialog = React.useRef(null)
  const touchY = React.useRef(null)
  const [index, setIndex] = React.useState(start)
  const { side, pressed } = useEdgeHover()
  const multiple = photos.length > 1
  const step = React.useCallback(delta => {
    setIndex(i => (i + delta + photos.length) % photos.length)
  }, [photos.length])

  React.useEffect(() => {
    const element = dialog.current
    element.showModal()
    function wheel(event) {
      if (event.ctrlKey) return
      event.preventDefault()
      if (event.deltaY > 0) close(event)
    }
    function key(event) {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault()
        step(event.key === "ArrowLeft" ? -1 : 1)
      }
    }
    element.addEventListener("keydown", key)
    element.addEventListener("wheel", wheel, { passive: false })
    return () => {
      element.removeEventListener("keydown", key)
      element.removeEventListener("wheel", wheel)
      element.close()
    }
  }, [close, step])

  function click(event) {
    const edge = multiple && event.detail && edgeAt(event.clientX, event.clientY, side)
    if (edge) step(edge === "left" ? -1 : 1)
    else close()
  }

  function swipe(event) {
    if (touchY.current !== null && touchY.current - event.changedTouches[0].clientY > 40) close()
    touchY.current = null
  }

  return (
    <dialog className="photo-viewer" ref={dialog} aria-label="Article photos"
      onCancel={close} onTouchEnd={swipe}
      onTouchStart={event => { touchY.current = event.touches.length === 1 ? event.touches[0].clientY : null }}>
      <button type="button" className="photo-canvas" onClick={click}
        aria-label={`Photo ${index + 1} of ${photos.length}. Close fullscreen`}>
        <Photo image={photos[index]} />
      </button>
      {multiple && (
        <>
          <SideLink side="left" active={side === "left"} pressed={pressed} onPhoto={() => step(-1)} />
          <SideLink side="right" active={side === "right"} pressed={pressed} onPhoto={() => step(1)} />
        </>
      )}
    </dialog>
  )
}

export default function ArticleViewer({ children }) {
  const [viewer, setViewer] = React.useState(null)
  const [endingScroll, setEndingScroll] = React.useState(false)
  const close = React.useCallback(event => {
    if (event?.type === "wheel") setEndingScroll(true)
    setViewer(null)
  }, [])

  // A trackpad can keep sending wheel events after the dialog disappears.
  // Don't let the same swipe scroll the page or trigger the gallery return.
  React.useEffect(() => {
    if (!endingScroll) return
    const finish = () => setEndingScroll(false)
    let timer = setTimeout(finish, 120)
    function absorb(event) {
      if (event.ctrlKey || event.deltaY <= 0) return finish()
      event.preventDefault()
      clearTimeout(timer)
      timer = setTimeout(finish, 120)
    }
    window.addEventListener("wheel", absorb, { capture: true, passive: false })
    return () => {
      clearTimeout(timer)
      window.removeEventListener("wheel", absorb, true)
    }
  }, [endingScroll])

  React.useEffect(() => {
    const article = document.querySelector("#site-main article")
    if (!article) return
    // Bind to stable wrappers, excluding Gatsby placeholders and navigation icons.
    const targets = Array.from(article.querySelectorAll(
      ".gatsby-image-wrapper, .gatsby-resp-image-link, .post-content-image:has(> img.typo-logo)"
    ))
    function open(event) {
      if (event.type === "keydown" && event.key !== "Enter" && event.key !== " ") return
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
      const photos = targets.map(target => target.matches("img") ? target :
        target.querySelector("img[data-main-image], img.gatsby-resp-image-image, img.typo-logo"))
      const start = targets.indexOf(event.currentTarget)
      if (!photos[start]) return
      event.preventDefault()
      event.stopPropagation()
      setViewer({ photos: photos.filter(Boolean), start: photos.slice(0, start).filter(Boolean).length })
    }
    targets.forEach((target, i) => {
      target.tabIndex = 0
      target.setAttribute("data-article-photo", "")
      target.setAttribute("role", "button")
      target.setAttribute("aria-label", `View photo ${i + 1} fullscreen`)
      target.addEventListener("click", open)
      target.addEventListener("keydown", open)
    })
    return () => targets.forEach(target => {
      target.removeEventListener("click", open)
      target.removeEventListener("keydown", open)
      target.removeAttribute("data-article-photo")
      target.removeAttribute("role")
      target.removeAttribute("tabindex")
      target.removeAttribute("aria-label")
    })
  }, [])

  return viewer ? <Viewer {...viewer} close={close} /> : children
}
