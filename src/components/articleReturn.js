import React from "react"
import { navigate } from "gatsby"
import ArticleSides from "./articleSides"
import { NavigationRipple } from "./navigationRipple"
import EdgeIcon from "./edgeIcon"
import MenuDot from "./menuDot"
import { radius } from "../utils/returnShape"

// Keep the indicator outside the animated page content so it stays viewport-fixed.
export default function ArticleNavigation({ category, pathname, fromGallery, topOnly = false }) {
  const ripple = React.useContext(NavigationRipple)
  const topButton = React.useRef(null)
  const button = React.useRef(null)
  const icon = React.useRef(null)
  const leaving = React.useRef(false)

  function scrollToTop() {
    const top = topButton.current
    const rect = top.querySelector("svg").getBoundingClientRect()
    // Capture the pressed size before hiding the interactive button.
    ripple.start("top", rect.left + rect.width / 2, rect.top + rect.height / 2, rect.width / 2)
    top.hidden = true
    top.dataset.visible = "false"
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" })
  }

  const goBack = React.useCallback(() => {
    if (leaving.current) return
    leaving.current = true
    if (fromGallery) {
      navigate(-1)
    } else {
      navigate(category === "games" ? "/" : `/${category}/`, { replace: true })
    }
  }, [category, fromGallery])

  const returnFromBottom = React.useCallback(() => {
    if (leaving.current) return
    const bounds = button.current.getBoundingClientRect()
    const pressedRadius = button.current.querySelector("svg").getBoundingClientRect().width / 2
    ripple.start("bottom", bounds.left + radius, bounds.top + radius, pressedRadius)
    button.current.style.visibility = "hidden"
    goBack()
  }, [goBack, ripple])

  React.useEffect(() => {
    const control = button.current
    const top = topButton.current
    const header = top.closest(".site-wrapper").querySelector(".site-head")
    const page = document.documentElement
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let distance = 0
    let travel = 1
    let touchY = null
    let height = -2 * radius
    let frame = 0
    let lastTime = 0
    let previousY = window.scrollY

    function detachInput() {
      window.removeEventListener("wheel", wheel)
      window.removeEventListener("touchstart", startTouch)
      window.removeEventListener("touchmove", drag)
      touchY = null
    }

    // Measure the visible desktop or mobile menu dot only when layout changes.
    function positionTopButton() {
      const dot = Array.from(header.querySelectorAll(".menu-dot")).find(el => el.getClientRects().length)
      if (!dot) return
      const rect = dot.getBoundingClientRect()
      top.style.left = `${rect.left + rect.width / 2}px`
      top.style.top = `${window.scrollY + rect.top + rect.height / 2}px`
    }

    function finishReturn() {
      if (top.hidden) top.hidden = false
    }

    function update(event) {
      const y = window.scrollY
      // Only a real upward scroll reveals the dot. Ignore the smooth trip
      // to the top, resize callbacks and elastic overscroll at the bottom.
      // Keep the left control collapsed until we reach the header or reverse.
      if (y <= 0 || y > previousY) finishReturn()
      if (y <= page.clientHeight || (event?.type === "scroll" && y !== previousY)) {
        const visible = !top.hidden && y > page.clientHeight && y < previousY
        if (visible !== (top.dataset.visible === "true")) top.dataset.visible = String(visible)
      }
      previousY = Math.min(y, page.scrollHeight - page.clientHeight)
      if (!control) return
      if (window.scrollY + page.clientHeight < page.scrollHeight - 1) {
        if (!control.hidden) {
          detachInput()
          control.hidden = true
          distance = 0
          cancelAnimationFrame(frame)
          frame = 0
          height = -2 * radius
        }
        return
      }
      // Only intercept input at the bottom. Keep normal article scrolling native.
      if (control.hidden) {
        control.hidden = false
        window.addEventListener("wheel", wheel, { passive: false })
        window.addEventListener("touchstart", startTouch, { passive: true })
        window.addEventListener("touchmove", drag, { passive: false })
      }
      travel = Math.max(1, page.clientHeight / 2)
      distance = Math.min(distance, travel)
      animate()
    }

    function animate() {
      if (frame) return
      lastTime = performance.now()
      frame = requestAnimationFrame(paint)
    }

    function paint(time) {
      frame = 0
      const dt = Math.max(0, Math.min(time - lastTime, 50))
      lastTime = time
      const target = reduced.matches ? radius + 12 : distance
      // Smooth wheel steps while preserving the total distance scrolled.
      const step = (target - height) * (1 - Math.exp(-dt / 65))
      const limit = height < 2 * radius ? dt * 1.25 : Infinity
      height += Math.max(-limit, Math.min(step, limit))
      if (reduced.matches || Math.abs(target - height) < 0.5) height = target

      control.style.setProperty("--rise", `${height}px`)
      icon.current.draw(reduced.matches ? 2 * radius : height)

      if (height !== target) frame = requestAnimationFrame(paint)
      else if (distance === travel) returnFromBottom()
    }

    function move(delta, event) {
      if ((!distance && delta <= 0) || leaving.current || event.defaultPrevented) return
      if (event.cancelable) event.preventDefault()
      distance = Math.min(travel, Math.max(0, distance + delta))
      animate()
    }

    function wheel(event) {
      if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? page.clientHeight : 1
      move(event.deltaY * unit, event)
    }

    function startTouch(event) {
      touchY = event.touches.length === 1 ? event.touches[0].clientY : null
    }

    function drag(event) {
      if (touchY === null || event.touches.length !== 1) return
      const y = event.touches[0].clientY
      move(touchY - y, event)
      touchY = y
    }

    const observer = new ResizeObserver(update)
    observer.observe(document.body)
    const headerObserver = new ResizeObserver(positionTopButton)
    headerObserver.observe(header)
    positionTopButton()
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("scrollend", finishReturn)
    window.addEventListener("resize", update)
    window.addEventListener("resize", positionTopButton)
    return () => {
      cancelAnimationFrame(frame)
      detachInput()
      observer.disconnect()
      headerObserver.disconnect()
      window.removeEventListener("resize", positionTopButton)
      window.removeEventListener("scroll", update)
      window.removeEventListener("scrollend", finishReturn)
      window.removeEventListener("resize", update)
    }
  }, [returnFromBottom])

  return (
    <>
      <button ref={topButton} type="button" className="article-top nav-dot" data-visible="false"
        aria-label={topOnly ? "Back to top" : "Back to top of article"} onClick={scrollToTop}>
        <MenuDot kind="top" />
      </button>
      {!topOnly && (
        <>
          <button ref={button} type="button" className="article-return" hidden
            aria-label="Return to gallery" title="Scroll further or click to return" onClick={returnFromBottom}>
            <EdgeIcon ref={icon} />
          </button>
          <ArticleSides category={category} pathname={pathname} fromGallery={fromGallery} onClose={goBack} topButton={topButton} />
        </>
      )}
    </>
  )
}
