import React from "react"

export const rippleDuration = 680

// Draw a disc opening into a thin ring. Return the scale for the new center.
export function drawRing(ring, radius, t, side = false) {
  const outer = radius * (1 + (side ? 0.94 : 8 / 7) * (1 - (1 - t) ** 3))
  const thickness = side
    ? 0.9 + (radius - 0.9) * (1 - t) ** 6
    : radius * (0.3 + 6.7 * (1 - t) ** 4) / 7
  ring.setAttribute("r", outer - thickness / 2)
  ring.setAttribute("stroke-width", thickness)
  ring.setAttribute("opacity", 1 - t * t)
  const grow = Math.max(0, (t - 0.24) / 0.76)
  return 1 - (1 - grow) ** 2 * (1 - (side ? 2.2 : 2.8) * grow)
}

export const NavigationRipple = React.createContext(null)

// The ring outlives the outgoing page. Each new article attaches its arrow
// to the same animation, while vertical returns leave the center empty.
export function NavigationRipples({ children }) {
  const ring = React.useRef(null)
  const frame = React.useRef(0)
  const controls = React.useMemo(() => {
    const centers = {}
    let activeSide = null
    let scale = 1

    function attach(side, node) {
      centers[side] = node
      if (node) node.setAttribute("transform", `scale(${side === activeSide ? scale : 1})`)
    }

    function start(side, x, y, radius) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
      cancelAnimationFrame(frame.current)
      if (centers[activeSide]) centers[activeSide].removeAttribute("transform")
      activeSide = side
      const circle = ring.current
      // Pin the top button's burst to the article at click time. The browser
      // scrolls it with the content, even between animation frames.
      const onArticle = side === "top"
      const overlay = circle.ownerSVGElement
      overlay.classList.toggle("article-ripple", onArticle)
      // Start at the pressed size, including a partially completed press.
      const pressedRadius = centers[side]?.ownerSVGElement.getBoundingClientRect().width / 2 || radius
      circle.setAttribute("cx", x)
      circle.setAttribute("cy", onArticle ? y + window.scrollY : y)
      const startTime = performance.now()
      function draw(time) {
        const t = Math.min(1, Math.max(0, (time - startTime) / rippleDuration))
        scale = drawRing(circle, pressedRadius, t, side === "left" || side === "right")
        if (centers[side]) centers[side].setAttribute("transform", `scale(${scale})`)
        if (t < 1) frame.current = requestAnimationFrame(draw)
        else {
          if (onArticle) overlay.classList.remove("article-ripple")
          activeSide = null
        }
      }
      draw(startTime)
    }

    return {
      start,
      left: node => attach("left", node),
      right: node => attach("right", node),
    }
  }, [])

  React.useEffect(() => () => cancelAnimationFrame(frame.current), [])

  return (
    <NavigationRipple.Provider value={controls}>
      {children}
      <svg className="navigation-ripple" aria-hidden="true">
        <circle ref={ring} r="0" fill="none" stroke="currentColor" opacity="0" />
      </svg>
    </NavigationRipple.Provider>
  )
}
