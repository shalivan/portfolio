import React from "react"
import { drawRing, rippleDuration } from "./navigationRipple"

// Gatsby replaces the header on navigation. Resume the ripple at the same
// point in time before the new header is painted.
const startedAt = { home: -Infinity, menu: -Infinity }
const useBeforePaint = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect

export default function MenuDot({ kind }) {
  const size = kind === "top" ? 28 : 14
  const ring = React.useRef(null)
  const center = React.useRef(null)

  useBeforePaint(() => {
    // The article's return button leaves a single ring on the article.
    if (kind === "top") return
    const control = ring.current.closest(".nav-dot")
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frame

    function draw(time) {
      const t = Math.max(0, (time - startedAt[kind]) / rippleDuration)
      if (t >= 1 || reduced.matches) {
        ring.current.setAttribute("opacity", 0)
        center.current.removeAttribute("transform")
        return
      }

      center.current.setAttribute("transform", `scale(${drawRing(ring.current, 7, t)})`)
      frame = requestAnimationFrame(draw)
    }

    function start(event) {
      if (reduced.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      cancelAnimationFrame(frame)
      startedAt[kind] = performance.now()
      draw(startedAt[kind])
    }

    draw(performance.now())
    control.addEventListener("click", start)
    return () => {
      cancelAnimationFrame(frame)
      control.removeEventListener("click", start)
    }
  }, [kind])

  return (
    <svg className="menu-dot" width={size} height={size} viewBox="-7 -7 14 14" aria-hidden="true">
      <circle ref={ring} r="0" fill="none" stroke="currentColor" opacity="0" />
      <g ref={center}>
        <circle r="7" fill="currentColor" />
        {kind === "top" && (
          <path d="M-3 0L0 -3 3 0M0 -3V3" stroke="var(--color-bg)" fill="none"
            strokeLinecap="round" strokeLinejoin="round" />
        )}
      </g>
    </svg>
  )
}
