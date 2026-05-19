'use client'

import { motion } from 'framer-motion'
import { useStarField } from '@/hooks/useStarField'
import type { Location } from '@/types'

const SIZE = 320

interface StarDisplayProps {
  date: string
  location: Location
}

export function StarDisplay({ date, location }: StarDisplayProps) {
  const { stars, constellations, moonPhase } = useStarField(
    date, location.lat, location.lon, SIZE, SIZE,
  )

  const dateObj   = new Date(date + 'T12:00:00')
  const formatted = dateObj.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })

  // Moon rendering: fraction of disc lit
  const moonFraction = moonPhase < 0.5 ? moonPhase * 2 : (1 - moonPhase) * 2
  const moonWaxing   = moonPhase < 0.5

  const META = [
    { icon: '📅', label: formatted },
    { icon: '🌙', label: `Lua ${Math.round(moonFraction * 100)}% iluminada` },
    { icon: '📍', label: `${location.lat.toFixed(2)}°, ${location.lon.toFixed(2)}°` },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
      className="flex flex-col items-center gap-6"
    >
      {/* Outer glow rings + circle */}
      <div className="relative" style={{ width: SIZE + 40, height: SIZE + 40 }}>
        {/* Animated glow rings */}
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className={`absolute rounded-full border border-violet-500/20 glow-ring-${i + 1}`}
            style={{ inset: -(i + 1) * 8 }}
          />
        ))}

        {/* Star map circle */}
        <div
          className="absolute star-circle-border rounded-full overflow-hidden"
          style={{ inset: 20 }}
        >
          <svg width={SIZE} height={SIZE} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa estelar">
            <defs>
              <radialGradient id="skyGrad" cx="50%" cy="45%" r="60%">
                <stop offset="0%"   stopColor="#0d0a2e" />
                <stop offset="55%"  stopColor="#060418" />
                <stop offset="100%" stopColor="#000008" />
              </radialGradient>
              <radialGradient id="nebula1" cx="28%" cy="38%" r="45%">
                <stop offset="0%"   stopColor="rgba(99,56,220,0.13)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
              </radialGradient>
              <radialGradient id="nebula2" cx="72%" cy="62%" r="38%">
                <stop offset="0%"   stopColor="rgba(56,189,248,0.09)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
              </radialGradient>
              <radialGradient id="nebula3" cx="50%" cy="80%" r="30%">
                <stop offset="0%"   stopColor="rgba(219,39,119,0.06)" />
                <stop offset="100%" stopColor="rgba(0,0,0,0)" />
              </radialGradient>
              <filter id="starGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="1.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="moonGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Sky gradient */}
            <rect width={SIZE} height={SIZE} fill="url(#skyGrad)" />
            {/* Nebulae */}
            <rect width={SIZE} height={SIZE} fill="url(#nebula1)" />
            <rect width={SIZE} height={SIZE} fill="url(#nebula2)" />
            <rect width={SIZE} height={SIZE} fill="url(#nebula3)" />

            {/* Milky way band */}
            <ellipse
              cx={SIZE / 2} cy={SIZE / 2}
              rx={SIZE * 0.46} ry={SIZE * 0.09}
              fill="none"
              stroke="rgba(180,160,255,0.045)"
              strokeWidth={30}
              transform={`rotate(-28 ${SIZE / 2} ${SIZE / 2})`}
            />

            {/* Constellation lines */}
            {constellations.map((c, ci) => (
              <g key={ci} opacity={0.22}>
                {c.nodes.slice(0, -1).map((n, ni) => (
                  <line
                    key={ni}
                    x1={n.x} y1={n.y}
                    x2={c.nodes[ni + 1].x} y2={c.nodes[ni + 1].y}
                    stroke="rgba(196,181,253,0.55)"
                    strokeWidth={0.7}
                    strokeDasharray="3 4"
                  />
                ))}
                {/* Constellation node dots */}
                {c.nodes.map((n, ni) => (
                  <circle key={`node-${ni}`} cx={n.x} cy={n.y} r={1.4} fill="rgba(196,181,253,0.5)" />
                ))}
              </g>
            ))}

            {/* Stars */}
            {stars.map((st, i) => (
              <circle
                key={i}
                cx={st.x} cy={st.y} r={st.r}
                fill={`rgba(${st.hue},${st.op})`}
                filter={st.r > 1.3 ? 'url(#starGlow)' : undefined}
                style={st.twinkle ? {
                  animation: `twinkle ${1.4 + st.delay * 0.5}s ease-in-out infinite`,
                  animationDelay: `${st.delay}s`,
                } : undefined}
              />
            ))}

            {/* Moon */}
            <g transform={`translate(${SIZE * 0.79}, ${SIZE * 0.17})`} filter="url(#moonGlow)">
              {/* Moon disc */}
              <circle r={13} fill="#f0e6c0" opacity={0.92} />
              {/* Shadow to simulate phase */}
              <ellipse
                cx={moonWaxing ? 6 : -6}
                rx={moonWaxing ? 13 * (1 - moonFraction) : 13 * moonFraction}
                ry={13}
                fill="#060418"
                opacity={0.85}
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Metadata chips */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="flex flex-wrap gap-2 justify-center"
      >
        {META.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-1.5 bg-violet-500/10 border border-violet-500/25 rounded-full px-3.5 py-1.5 text-xs text-violet-200/80 font-sans backdrop-blur-sm"
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </span>
        ))}
      </motion.div>

      {/* Flavour note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="glass-card rounded-2xl px-6 py-4 text-center max-w-xs"
      >
        <p className="text-[13px] text-violet-200/65 leading-relaxed font-sans">
          🌌 Este mapa representa o céu exato desta noite especial, calculado para sua localização no planeta Terra.
        </p>
      </motion.div>
    </motion.div>
  )
}
