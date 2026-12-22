import React from "react"
import { radius, returnShape } from "../utils/returnShape"

export const sideRadius = 34

// Draw in bottom-edge coordinates. The side controls rotate the whole SVG
// and reverse the glyph so the arrow points back toward its own edge.
const EdgeIcon = React.forwardRef(function EdgeIcon({ side = false, isExit = false, initiallyOpen = false, centerRef }, ref) {
  const shape = React.useRef(null)
  const arrow = React.useRef(null)
  const size = 2 * (side ? sideRadius : radius)
  const scale = size / (2 * radius)

  React.useImperativeHandle(ref, () => ({
    draw(distance) {
      // Keep the liquid contour attached to the viewport edge at either size.
      const height = distance / scale
      const reveal = Math.min(1, Math.max(0, height / radius))
      shape.current.setAttribute("d", returnShape(height, side))
      arrow.current.setAttribute("transform", `translate(0 ${-20 * (1 - reveal)}) scale(${0.65 + 0.35 * reveal})`)
      arrow.current.style.opacity = Math.min(1, Math.max(0, (height + 28) / 28))
    },
  }), [side, scale])

  return (
    <svg className={isExit ? "edge-exit" : undefined} width={size} height={size} viewBox="-48 -48 96 96" fill="none" aria-hidden="true">
      <g ref={centerRef}>
        <path ref={shape} className="return-shape" d={initiallyOpen ? returnShape(2 * radius) : undefined} />
        <g ref={arrow}>
          <g className="edge-glyph" transform={side ? "rotate(180)" : undefined}>
            <path d={isExit ? "M-12 -12L12 12M-12 12L12 -12" : "M-15 0L0 -15 15 0M0 -15V15"} stroke="currentColor" strokeWidth="3"
              strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      </g>
    </svg>
  )
})

export default EdgeIcon
