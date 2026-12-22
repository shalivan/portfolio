export const radius = 48
const blend = 48
const circle = `M0 -${radius}a${radius} ${radius} 0 1 1 0 ${2 * radius}a${radius} ${radius} 0 1 1 0 -${2 * radius}Z`

// Trace the zero contour of the smooth union of a circle and the bottom edge.
// In the blend zone, sqrt(circleDistance) + sqrt(edgeDistance) = sqrt(blend).
// Solve for x at each height instead of shading every pixel in the viewport.
export function returnShape(height, ripple = false) {
  if (height >= radius + blend) return circle
  // Two travelling waves on the existing contour. Taper to zero at detachment.
  const amplitude = ripple ? 1.6 * Math.max(0, 1 - (height / (radius + blend)) ** 2) : 0
  const top = Math.min(-radius, height - blend)
  const left = []
  const right = []
  for (let i = 0; i <= 128; i++) {
    const t = (1 - Math.cos(Math.PI * i / 128)) / 2
    const y = top + (height - top) * t
    const edgeDistance = Math.max(0, height - y)
    const offset = Math.max(0, Math.sqrt(blend) - Math.sqrt(edgeDistance)) ** 2
    const x = Math.sqrt(Math.max(0, (radius + offset) ** 2 - y ** 2))
    const wave = amplitude * Math.min(1, x / 18)
    const drift = wave && wave * Math.sin(y * 0.095 + height * 0.055)
    const swell = wave && wave * 0.45 * Math.sin(y * 0.17 - height * 0.04)
    right.push(`${(x + drift + swell).toFixed(2)},${y.toFixed(2)}`)
    left.push(`${(-x + drift - swell).toFixed(2)},${y.toFixed(2)}`)
  }
  return "M" + right.concat(left.reverse()).join(" ") + "Z"
}
