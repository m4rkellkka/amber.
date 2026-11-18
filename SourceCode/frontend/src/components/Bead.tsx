import { useId } from 'react'
import { Box } from '@mui/material'
import { tokens } from '../theme/theme'

/** Three slightly uneven outlines, so a row of beads looks hand-polished, not stamped. */
const blobs = [
  'M0 -8.6 C5 -8.8 8.7 -4.6 8.5 0.4 C8.3 5.2 4.6 8.7 -0.3 8.5 C-5.2 8.3 -8.6 4.8 -8.4 -0.2 C-8.2 -5.1 -4.9 -8.4 0 -8.6 Z',
  'M0.4 -8.3 C5.3 -8.1 8.6 -4.2 8.3 0.6 C8 5.5 4.2 8.8 -0.6 8.4 C-5.4 8 -8.7 4.3 -8.5 -0.5 C-8.2 -5.2 -4.6 -8.5 0.4 -8.3 Z',
  'M-0.2 -8.5 C4.8 -8.6 8.2 -5 8.6 -0.1 C8.9 4.9 5 8.4 0.1 8.6 C-4.9 8.7 -8.3 5.1 -8.6 0.2 C-8.8 -4.6 -5.1 -8.4 -0.2 -8.5 Z',
]

/**
 * Natural amber is never one color: classic, honey, cognac and cherry tones.
 * Each tone: glowing core, body, dark rim.
 */
const amberTones = [
  { core: '#FFD27A', body: '#F29A26', rim: '#A4520A' }, // classic
  { core: '#FFE29A', body: '#F5B03A', rim: '#B66A0E' }, // honey
  { core: '#FFC066', body: '#DD7A18', rim: '#8A3F08' }, // cognac
  { core: '#FFB25C', body: '#D0601A', rim: '#7A2E0A' }, // cherry
] as const

/** Tiny things caught in the resin: a seed, a bubble, a twig. Drawn only in some of the bigger beads. */
const inclusions = [
  null,
  <path key="seed" d="M-1.6 2.6 C-0.6 1.2 1.2 1.4 1.8 2.6 C1 3.6 -0.8 3.8 -1.6 2.6 Z" fill="#5A2A06" opacity={0.55} />,
  null,
  <circle key="bubble" cx={2.2} cy={2.4} r={1.1} fill="none" stroke="#FFF1CF" strokeWidth={0.5} opacity={0.7} />,
  null,
  <path key="twig" d="M-2.4 3.4 L1.6 1.2 M-0.6 2.4 L0.2 3.8" stroke="#4A2405" strokeWidth={0.45} strokeLinecap="round" opacity={0.5} />,
]

/**
 * The amber bead: the brand mark and the "one bead = one open slot" counter.
 * `variant` (e.g. the bead's index in a row) picks the outline, turn and inclusion, so neighbours differ;
 * `tone` picks the amber color (defaults to classic).
 */
export function Bead({ size = 16, empty = false, variant = 0, tone = 0 }: {
  size?: number
  empty?: boolean
  variant?: number
  tone?: number
}) {
  const id = useId()
  const blob = blobs[variant % blobs.length]
  const turn = ((variant * 47) % 360) - 180
  const t = amberTones[tone % amberTones.length]
  const inclusion = size >= 18 ? inclusions[(variant * 5 + tone) % inclusions.length] : null
  return (
    <Box component="svg" viewBox="-10 -10 20 20" aria-hidden="true" focusable="false"
         sx={{ display: 'inline-block', flexShrink: 0, width: size, height: size, overflow: 'visible', verticalAlign: 'middle' }}>
      {empty ? (
        <path d={blob} transform={`rotate(${turn})`} fill="none" stroke={tokens.stone} strokeWidth={1.2} strokeDasharray="2.2 1.6" />
      ) : (
        <>
          <defs>
            {/* light enters top-left and glows out of the lower-right: amber is translucent */}
            <radialGradient id={`${id}g`} cx="0.58" cy="0.62" r="0.62">
              <stop offset="0" stopColor={t.core} />
              <stop offset="0.55" stopColor={t.body} />
              <stop offset="1" stopColor={t.rim} />
            </radialGradient>
          </defs>
          <g transform={`rotate(${turn})`}>
            <path d={blob} fill={`url(#${id}g)`} stroke={t.rim} strokeWidth={0.5} strokeOpacity={0.6} />
          </g>
          {inclusion}
          {/* glossy highlight and a soft reflected light on the opposite side */}
          <ellipse cx={-3.2} cy={-4} rx={2.8} ry={1.5} transform="rotate(-38 -3.2 -4)" fill="#FFF6E4" opacity={0.85} />
          <path d="M3.5 5.8 C5.6 4.6 6.8 2.8 7 0.8" fill="none" stroke="#FFE7B8" strokeWidth={0.8} strokeLinecap="round" opacity={0.5} />
        </>
      )}
    </Box>
  )
}
