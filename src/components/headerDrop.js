import React from "react"
import { NavigationRipples } from "./navigationRipple"

// The rounded tip leads the motion. One shoulder stretches behind it while
// the other pulls in, then both ease back to the same width.
function shoulders(drag) {
  const stretch = Math.abs(drag) * 10
  const left = 36 + stretch + drag * 30
  const right = 36 + stretch - drag * 30
  return { left, right }
}

function contour(drag) {
  const { left, right } = shoulders(drag)
  return `M${-left} 0 H${right} C${right * 0.48} 0 12 16 0 16 S${-left * 0.48} 0 ${-left} 0Z`
}

function smoothstep(value) {
  const t = Math.max(0, Math.min(1, value))
  return t * t * (3 - 2 * t)
}

const duration = 760

function profileX(i, left, right) {
  const distance = Math.abs(i / 32)
  const t = Math.min(1, distance)
  const u = 1 - t
  const span = i < 0 ? left : right
  const shoulder = 36 * u * u * t + span * (1.44 * u * t * t + t ** 3)
  return Math.sign(i) * (shoulder + 40 * (distance - t))
}

// Keep the outgoing crests in the coordinate system of the original click.
function ripple(origin, progress) {
  const points = []
  const split = smoothstep(progress / 0.16)
  const transfer = split * (1 - smoothstep((progress - 0.2) / 0.55))
  const front = 0.48 + 2 * progress
  const halfWidth = 0.48 + 0.24 * split
  const rebound = Math.sin(Math.PI * smoothstep((progress - 0.52) / 0.48))
  const width = 1 - 0.12 * rebound
  let restArea = 0, area = 0
  let prevX = 0, prevRest = 0, prevY = 0

  for (let i = -96; i <= 96; i++) {
    const distance = Math.abs(i / 32)
    const x = profileX(i, origin.left, origin.right)
    const rest = smoothstep(1 - distance)
    const wave = smoothstep(1 - Math.abs(distance - front) / halfWidth)
    const y = rest * (1 - transfer) + wave * transfer
    // Integrate both profiles with the same trapezoids, including any drag.
    const dx = x - prevX
    restArea += dx * (prevRest + rest)
    area += dx * (prevY + y)
    points.push([origin.x + x * width * origin.scaleX, rest * (1 - split) + wave * transfer])
    prevX = x
    prevRest = rest
    prevY = y
  }
  const height = 16 * restArea / (width * area)
  return { points, scaleY: height * origin.size, width, tipHeight: height * (split - transfer) }
}

function pointerTip(x, drag, scaleX, scaleY) {
  const { left, right } = shoulders(drag)
  const points = []
  for (let i = -32; i <= 32; i++) {
    points.push([x + profileX(i, left, right) * scaleX, smoothstep(1 - Math.abs(i / 32))])
  }
  return { points, scaleY }
}

// Sum heights along one SVG outline. Merging slope changes keeps the profiles
// exact at every vertex, even when the pointer is far from the original click.
function combinedPath(profiles, center) {
  const bends = []
  for (const { points, scaleY } of profiles) {
    let slope = 0
    for (let i = 0; i < points.length; i++) {
      const [x, y] = points[i]
      const next = points[i + 1]
      const nextSlope = next ? scaleY * (next[1] - y) / (next[0] - x) : 0
      if (nextSlope !== slope) bends.push([x, nextSlope - slope])
      slope = nextSlope
    }
  }
  bends.sort((a, b) => a[0] - b[0])
  let prevX = 0, slope = 0, height = 0
  const outline = bends.map(([x, change]) => {
    height += slope * (x - prevX)
    slope += change
    prevX = x
    return `${(x - center).toFixed(2)},${height.toFixed(2)}`
  })
  return outline.length ? "M" + outline.join(" ") + "Z" : ""
}

function follow(value, target, dt, delay) {
  const difference = target - value
  if (Math.abs(difference) < 0.001) return target
  return value + difference * (1 - Math.exp(-dt / delay))
}

// Keep the drop mounted while Gatsby replaces the page and its header.
export function wrapRootElement({ element }) {
  return <NavigationRipples>{element}<HeaderDrop /></NavigationRipples>
}

function HeaderDrop() {
  const drop = React.useRef(null)
  const path = React.useRef(null)

  React.useEffect(() => {
    const shape = drop.current
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
    let x = 0, tail = 0, targetX = 0
    let size = 0, targetSize = 0
    let width = 1, targetWidth = 1
    let frame = 0, lastTime = 0
    let clicks = []

    function draw(time) {
      const dt = Math.max(0, time - lastTime)
      lastTime = time
      x = follow(x, targetX, dt, 35)
      tail = follow(tail, targetX, dt, 95)
      size = follow(size, targetSize, dt, 60)
      width = follow(width, targetWidth, dt, 65)
      const drag = Math.tanh((x - tail) / 48)
      const scaleX = width * Math.sqrt(size)
      const position = `translateX(${x - 36}px)`
      while (clicks.length && time - clicks[0].time >= duration) clicks.shift()
      if (clicks.length) {
        const waves = clicks.map(click => ripple(click, Math.max(0, time - click.time) / duration))
        const latest = waves[waves.length - 1]
        if (size && latest.tipHeight) {
          waves.push(pointerTip(x, drag, scaleX * latest.width, size * latest.tipHeight))
        }
        shape.style.transform = position
        path.current.setAttribute("d", combinedPath(waves, x))
      } else {
        shape.style.transform = `${position} scale(${scaleX}, ${size})`
        path.current.setAttribute("d", contour(drag))
      }
      const settled = x === targetX && tail === targetX && size === targetSize && width === targetWidth
      const hidden = !size && !targetSize
      frame = !clicks.length && (hidden || settled) ? 0 : requestAnimationFrame(draw)
    }

    function animate() {
      if (frame) return
      lastTime = performance.now()
      frame = requestAnimationFrame(draw)
    }

    function hide(event) {
      if (event.type === "scroll" && window.scrollY === 0) return
      if (reduced.matches || event.type === "blur" || event.type === "scroll") clicks = []
      if (!targetSize) return
      targetSize = 0
      animate()
    }

    function move(event) {
      if (event.pointerType !== "mouse" || reduced.matches || event.clientY > 200 ||
          event.target.closest("dialog")) return hide(event)
      const bottom = document.querySelector(".site-head")?.getBoundingClientRect().bottom || 0
      const reach = Math.min(200, bottom + 76)
      if (bottom <= 0 || event.clientY >= reach) return hide(event)
      targetX = event.clientX
      targetSize = 1 - event.clientY / reach
      targetWidth = event.target.closest(".site-head a, .site-head button") ? 1.65 : 0.92
      if (!size) {
        x = tail = targetX
        width = targetWidth
      }
      animate()
    }

    function click(event) {
      if (!event.detail || !targetSize || reduced.matches || !event.target.closest(".site-head a, .site-head button")) return
      clicks.push({
        time: performance.now(),
        x: event.clientX,
        size: size || targetSize,
        scaleX: width * Math.sqrt(size || targetSize),
        ...shoulders(Math.tanh((x - tail) / 48)),
      })
      animate()
    }

    window.addEventListener("click", click, true)
    window.addEventListener("pointermove", move)
    window.addEventListener("scroll", hide)
    window.addEventListener("blur", hide)
    document.documentElement.addEventListener("pointerleave", hide)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("click", click, true)
      window.removeEventListener("pointermove", move)
      window.removeEventListener("scroll", hide)
      window.removeEventListener("blur", hide)
      document.documentElement.removeEventListener("pointerleave", hide)
    }
  }, [])

  return (
    <svg ref={drop} className="header-drop" width="72" height="16" viewBox="-36 0 72 16" aria-hidden="true">
      <path ref={path} d={contour(0)} />
    </svg>
  )
}
