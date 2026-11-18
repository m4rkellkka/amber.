import { Link as RouterLink } from 'react-router'
import { Alert, Box, Button, Skeleton, Typography } from '@mui/material'
import { currentMonth, formatUsd } from '../api/format'
import type { Product } from '../api/types'
import { fonts, softSerif, tokens } from '../theme/theme'
import { BeadRow } from './BeadRow'
import { SectionTitle } from './RecentWork'

interface Props {
  packages: Product[]
  loading: boolean
  error: string | null
  onRetry: () => void
}

const columns = { md: '1.4fr 2.2fr 0.7fr 1.1fr 0.6fr' }

/** The packages list: each row opens the package page. */
export function PackagesTable({ packages, loading, error, onRetry }: Props) {
  return (
    <Box component="section" id="packages" sx={{ scrollMarginTop: 24 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 1, mb: 2.5 }}>
        <SectionTitle note="pick one, add extras later" tilt={-2}>Packages</SectionTitle>
        <Typography variant="body2" color="text.secondary">Prices in USD · beads = open slots in {currentMonth()}</Typography>
      </Box>

      {error && (
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={onRetry}>Retry</Button>}>
          {error}
        </Alert>
      )}

      <Box sx={{ borderTop: `3px double ${tokens.ink}` }}>
        {loading && Array.from({ length: 5 }, (_, i) => (
          <Box key={i} sx={{ py: 2.5, borderBottom: 1, borderColor: 'divider' }}><Skeleton height={28} /></Box>
        ))}
        {!loading && packages.map((p, index) => (
          <Box key={p.id} component={RouterLink} to={`/packages/${p.slug}`}
               sx={{
                 display: 'grid', alignItems: 'center', gap: { xs: 0.5, md: 2 },
                 gridTemplateColumns: { xs: '1fr auto', ...columns },
                 py: 2.5, px: { md: 1 }, borderBottom: 1, borderColor: 'divider',
                 color: 'inherit', textDecoration: 'none', transition: 'background-color .15s',
                 '&:hover': { bgcolor: 'rgba(255, 251, 245, 0.6)' },
                 '&:hover .pkg-name': { color: tokens.terracotta },
                 '&:focus-visible': { outline: `2px solid ${tokens.amber}`, outlineOffset: 2 },
               }}>
            <Typography className="pkg-name" sx={{ ...softSerif, fontWeight: 560, fontSize: 21, letterSpacing: '-0.01em', transition: 'color .15s' }}>
              {p.name}
            </Typography>
            <Typography variant="body2" color="text.secondary"
                        sx={{ gridColumn: { xs: '1 / -1', md: 'auto' }, gridRow: { xs: 2, md: 'auto' } }}>
              {p.shortDescription}
            </Typography>
            <Typography variant="body2" color="text.secondary"
                        sx={{ gridColumn: { xs: 2, md: 'auto' }, gridRow: { xs: 3, md: 'auto' }, textAlign: { xs: 'right', md: 'left' } }}>
              {p.deliveryDays} days
            </Typography>
            <Box sx={{ gridColumn: { xs: 1, md: 'auto' }, gridRow: { xs: 3, md: 'auto' }, mt: { xs: 0.5, md: 0 }, position: 'relative' }}>
              <BeadRow stock={p.stock} size={15} tone={index} />
              {p.stock === 1 && (
                <Typography component="span" sx={{
                  position: 'absolute', left: 4, top: '100%', mt: -0.25, whiteSpace: 'nowrap',
                  fontFamily: fonts.hand, fontSize: 19, lineHeight: 1, color: tokens.terracotta, transform: 'rotate(-4deg)',
                }}>
                  last one this month!
                </Typography>
              )}
            </Box>
            <Typography sx={{
              ...softSerif, fontWeight: 600, fontSize: 22, textAlign: 'right', fontVariantNumeric: 'oldstyle-nums',
              gridColumn: { xs: 2, md: 'auto' }, gridRow: { xs: 1, md: 'auto' },
            }}>
              {formatUsd(p.price)}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}
