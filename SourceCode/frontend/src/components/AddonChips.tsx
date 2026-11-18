import { Box, Typography } from '@mui/material'
import { formatUsd } from '../api/format'
import type { Product } from '../api/types'
import { tokens } from '../theme/theme'

export function AddonChips({ addons, title = 'Add to any package' }: { addons: Product[]; title?: string }) {
  if (addons.length === 0) return null
  return (
    <Box component="section">
      <Typography variant="h4" sx={{ mb: 2.5, fontStyle: 'italic', fontWeight: 500 }}>{title}</Typography>
      <Box component="ul" sx={{
        display: { xs: 'flex', md: 'grid' }, flexWrap: 'wrap', gridTemplateColumns: 'repeat(3, max-content)',
        gap: { xs: 1.5, md: 2 }, columnGap: { md: 2.5 }, listStyle: 'none', p: 0, m: 0,
      }}>
        {addons.map((a, i) => (
          // Paper price tags: a punched hole on the left, a slightly different tilt each.
          <Box component="li" key={a.id} title={a.shortDescription}
               sx={{
                 position: 'relative', pl: 3.25, pr: 1.75, py: 0.9, fontSize: 15,
                 bgcolor: i % 3 === 1 ? '#F7E6BC' : tokens.cream,
                 borderRadius: '14px 8px 8px 14px / 50% 8px 8px 50%',
                 boxShadow: '0 1px 0 rgba(60, 40, 10, 0.08), 0 4px 10px rgba(60, 40, 10, 0.06)',
                 transform: `rotate(${[-1.6, 1.1, -0.6, 1.8, -1.2, 0.7][i % 6]}deg)`,
                 transition: 'transform .2s ease',
                 '&:hover': { transform: 'rotate(0deg) translateY(-2px)' },
                 '&::before': {
                   content: '""', position: 'absolute', left: 11, top: '50%', width: 7, height: 7, mt: '-3.5px',
                   borderRadius: '50%', bgcolor: tokens.sageWash, boxShadow: 'inset 0 1px 1px rgba(60, 40, 10, 0.25)',
                 },
               }}>
            {a.name} <Box component="span" sx={{ color: tokens.terracotta, fontWeight: 650, ml: 0.5 }}>{formatUsd(a.price)}</Box>
          </Box>
        ))}
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
        You can add these when you place an order.
      </Typography>
    </Box>
  )
}
