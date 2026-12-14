import type { CSSProperties } from 'react'
import './Snowfall.css'

// Fixed, deterministic parameters keep the effect stable across route changes.
const flakes = Array.from({ length: 48 }, (_, i) => {
  const duration = 12 + ((i * 7) % 11)
  return {
    '--snow-left': `${(i * 37 % 97) + 1}%`,
    '--snow-size': `${2 + (i * 3 % 4)}px`,
    '--snow-duration': `${duration}s`,
    '--snow-delay': `${-((i * 11) % duration)}s`,
    '--snow-drift': `${(i % 2 ? 1 : -1) * (12 + (i * 13 % 35))}px`,
    '--snow-opacity': 0.3 + (i % 5) * 0.1,
  } as CSSProperties
})

/** Decorative, non-interactive snowfall shared by all member-portal routes. */
export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((style, i) => <span className="snowfall-flake" style={style} key={i} />)}
    </div>
  )
}
