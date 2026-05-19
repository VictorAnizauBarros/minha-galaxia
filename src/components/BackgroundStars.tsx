'use client'

import { useMemo } from 'react'

interface BgStar {
  x: number
  y: number
  size: number
  delay: number
  dur: number
}

export function BackgroundStars({ count = 90 }: { count?: number }) {
  const stars = useMemo<BgStar[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x:    (i * 137.508) % 100,
        y:    (i * 97.7)    % 100,
        size: (i % 3) * 0.7 + 0.4,
        delay: (i * 0.13)  % 4,
        dur:  2 + (i % 3),
      })),
    [count],
  )

  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    >
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={`${s.x}%`}
          cy={`${s.y}%`}
          r={s.size}
          fill="white"
          opacity={0.45}
          style={{
            animation: `twinkle ${s.dur}s ease-in-out infinite`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </svg>
  )
}
