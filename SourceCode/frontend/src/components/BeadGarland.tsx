import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link as RouterLink } from 'react-router'
import { Box, Tooltip, Typography } from '@mui/material'
import { keyframes } from '@mui/material/styles'
import { currentMonth } from '../api/format'
import type { Product } from '../api/types'
import { fonts, tokens } from '../theme/theme'
import { Bead } from './Bead'
import { LeafSprig } from './nature/decorations'

/** Beads start at the left knot and slide down the thread to their place. */
const slideIn = keyframes`
  from { offset-distance: 0px; opacity: 0; }
  12%  { opacity: 1; }
`

/** Width of the element, kept up to date. */
function useWidth() {
  const ref = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return { ref, width }
}

/** Handwritten note with an arrow pointing up at the beads. */
export function BeadNote() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, color: tokens.link }}>
      <Box component="svg" viewBox="0 0 40 28" aria-hidden="true" sx={{ width: 34, flexShrink: 0, mt: -0.5 }}>
        <path d="M36 22 C 26 24, 12 20, 6 6 M6 6 L 4 14 M6 6 L 13 9" fill="none" stroke="currentColor"
              strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </Box>
      <Typography sx={{ fontFamily: fonts.hand, fontSize: 21, lineHeight: 1.1, transform: 'rotate(-3deg)', mt: 0.5 }}>
        one bead = one project<br />I can take this month
      </Typography>
    </Box>
  )
}

interface Slot { product: Product; tone: number }

/** Thread geometry: a quadratic curve between two knots, and its length measured along the curve. */
function thread(width: number, bead: number) {
  const x0 = 10
  const x1 = width - 10
  const y0 = 16
  const sag = Math.min(width * 0.085, 84)
  const cy = y0 + sag * 2 // control point of a quadratic curve sits at twice the sag
  const d = `M${x0} ${y0} Q${width / 2} ${cy} ${x1} ${y0}`
  let length = 0
  let px = x0
  let py = y0
  for (let i = 1; i <= 200; i++) {
    const t = i / 200
    const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * (width / 2) + t * t * x1
    const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y0
    length += Math.hypot(x - px, y - py)
    px = x
    py = y
  }
  return { d, length, height: y0 + sag + bead / 2 + 6 }
}

/**
 * The month's open slots as amber beads strung on a sagging thread.
 * One bead = one project I can still take; each package's beads have their own amber tone.
 */
export function BeadGarland({ packages, loading }: { packages: Product[]; loading: boolean }) {
  const { ref, width } = useWidth()
  const slots = useMemo<Slot[]>(() => packages.flatMap((p, i) =>
    Array.from({ length: Math.max(p.stock ?? 0, 0) }, () => ({ product: p, tone: i }))), [packages])
  const open = slots.length

  const wanted = width < 600 ? 24 : 44
  const geo = width > 0 ? thread(width, wanted) : null
  // Shrink the beads if there are too many for the thread.
  const bead = geo ? Math.min(wanted, (geo.length * 0.86) / Math.max(open, 1)) : wanted
  const step = bead * 1.02
  const first = geo ? geo.length / 2 - (step * open) / 2 + step / 2 : 0

  const summary = packages
    .filter((p) => (p.stock ?? 0) > 0)
    .map((p) => `${p.stock} for ${p.name}`)
    .join(', ')

  return (
    <Box sx={{ position: 'relative' }}>
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.25, ml: { xs: 5, md: 6 }, mb: { xs: -0.5, md: -1.5 }, position: 'relative', zIndex: 1 }}>
        <Typography component="p" sx={{ fontFamily: fonts.hand, fontSize: { xs: 22, md: 26 }, lineHeight: 1, color: tokens.terracotta, transform: 'rotate(-2deg)' }}>
          {currentMonth()}
        </Typography>
        <Typography component="p" sx={{ fontFamily: fonts.hand, fontSize: { xs: 22, md: 26 }, lineHeight: 1, color: tokens.inkMuted }}>
          {loading ? '…' : open === 0 ? 'fully booked' : `${open} ${open === 1 ? 'slot' : 'slots'} open`}
        </Typography>
      </Box>

      <Box ref={ref} role="img"
           aria-label={loading ? 'Loading open slots' : `${open} open project slots in ${currentMonth()}${summary ? `: ${summary}` : ''}`}
           sx={{ position: 'relative', height: geo?.height ?? 120 }}>
        {geo && (
          <>
            <Box component="svg" aria-hidden="true" width={width} height={geo.height}
                 sx={{ position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' }}>
              <path d={geo.d} fill="none" stroke="#7A5A34" strokeWidth={1.3} strokeLinecap="round" />
              <path d={geo.d} fill="none" stroke="#C9A877" strokeWidth={0.5} strokeDasharray="1 3" opacity={0.8} />
              {/* knots where the thread is tied */}
              <circle cx={10} cy={16} r={3.2} fill="#7A5A34" />
              <circle cx={width - 10} cy={16} r={3.2} fill="#7A5A34" />
            </Box>
            <LeafSprig size={56} sx={{ position: 'absolute', left: -14, top: -34, transform: 'rotate(-12deg)' }} />
            <LeafSprig size={64} flip sx={{ position: 'absolute', right: -16, top: -40 }} />

            {slots.map((s, i) => (
              <Tooltip key={i} title={`${s.product.name} · open slot`} arrow placement="top" disableInteractive>
                <Box component={RouterLink} to={`/packages/${s.product.slug}`} tabIndex={-1} aria-hidden="true"
                     sx={{
                       position: 'absolute', left: 0, top: 0, display: 'block', lineHeight: 0,
                       offsetPath: `path('${geo.d}')`, offsetDistance: `${first + i * step}px`, offsetRotate: '0deg',
                       animation: `${slideIn} ${1.1 + i * 0.05}s cubic-bezier(.3,.7,.25,1) ${i * 0.07}s both`,
                       transition: 'transform .2s ease',
                       '&:hover': { transform: 'translateY(-3px) scale(1.12)' },
                     }}>
                  <Bead size={bead} variant={i} tone={s.tone} />
                </Box>
              </Tooltip>
            ))}
          </>
        )}
      </Box>
    </Box>
  )
}
