const WIDTH = 1200
const HEIGHT = 460
const CENTER_X = WIDTH / 2
const CENTER_Y = 210
const RINGS = 18

/** Rings of dots around the heading, stronger the further out they are so text stays clear. */
const DOTS = Array.from({ length: RINGS }, (_, ring) => {
  const radius = 190 + ring * 26
  const count = Math.round(radius / 7)
  return Array.from({ length: count }, (__, index) => {
    const angle = (2 * Math.PI * index) / count + ring * 0.37
    return {
      x: CENTER_X + Math.cos(angle) * radius * 1.25,
      y: CENTER_Y + Math.sin(angle) * radius * 0.8,
      r: 0.8 + ring * 0.05,
      opacity: 0.08 + (ring / RINGS) * 0.42,
    }
  })
}).flat().filter(({ x, y }) => x > 0 && x < WIDTH && y > 0 && y < HEIGHT)

/** The Embed brand backdrop: a still field of blue dots moving out from the center. */
export default function DotBackground() {
  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMin slice"
      fill="currentColor"
      className="pointer-events-none absolute inset-0 h-full w-full text-kumo-brand"
    >
      {DOTS.map(({ x, y, r, opacity }) => (
        <circle key={`${x},${y}`} cx={x} cy={y} r={r} opacity={opacity} />
      ))}
    </svg>
  )
}
