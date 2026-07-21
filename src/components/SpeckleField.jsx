import { useMemo } from 'react'

/**
 * A scattered dot field, deterministic per mount, standing in for the
 * stochastic speckle pattern sprayed onto real DIC specimens so the
 * correlation algorithm has texture to track between frames. Kept
 * faint — a soft, ambient detail rather than a graphic statement.
 */
export default function SpeckleField({ count = 220, className = '' }) {
  const dots = useMemo(() => {
    let seed = 1337
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280
      return seed / 233280
    }
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: rand() * 100,
      y: rand() * 100,
      r: 0.3 + rand() * 1.3,
      o: 0.08 + rand() * 0.3,
    }))
  }, [count])

  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {dots.map((d) => (
        <circle key={d.id} cx={d.x} cy={d.y} r={d.r} fill="currentColor" opacity={d.o} />
      ))}
    </svg>
  )
}