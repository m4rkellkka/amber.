import { useState } from 'react'
import { Box, Button, Container, Link, Typography } from '@mui/material'
import { AskDialog } from '../components/AskDialog'
import { AddonChips } from '../components/AddonChips'
import { BeadGarland, BeadNote } from '../components/BeadGarland'
import { PackagesTable } from '../components/PackagesTable'
import { RecentWork } from '../components/RecentWork'
import { useCatalog } from '../hooks/useCatalog'
import { usePageTitle } from '../hooks/usePageTitle'
import { tokens } from '../theme/theme'

/** Hand-drawn amber underline under a phrase, as in the design. */
function Underlined({ children }: { children: string }) {
  return (
    <Box component="span" sx={{ position: 'relative', fontStyle: 'italic', whiteSpace: { xs: 'normal', sm: 'nowrap' } }}>
      {children}
      {/* A brush stroke: thick in the middle, thin at the ends, with a second lighter pass. */}
      <Box component="svg" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"
           sx={{ position: 'absolute', left: '-2%', bottom: '-0.1em', width: '104%', height: '0.26em', overflow: 'visible', zIndex: -1 }}>
        <path d="M3 10 C 60 5.5, 150 3, 296 6.5 C 298 7.5, 297 8.6, 295 8.6 C 160 6.6, 70 9.4, 4 12.4 C 1.5 12.6, 1 10.6, 3 10 Z" fill={tokens.amber} />
        <path d="M30 9.2 C 110 6.4, 200 5.6, 270 7" fill="none" stroke={tokens.amberHover} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
      </Box>
    </Box>
  )
}

/** Soft wavy edge of a full-width band; `flip` puts it at the bottom. */
function BandEdge({ flip = false }: { flip?: boolean }) {
  return (
    <Box component="svg" viewBox="0 0 1440 36" preserveAspectRatio="none" aria-hidden="true"
         sx={{
           position: 'absolute', left: 0, width: '100%', height: { xs: 16, md: 28 }, display: 'block',
           ...(flip ? { top: '100%', transform: 'scaleY(-1)' } : { bottom: '100%' }),
         }}>
      <path d="M0 36 L0 20 C 220 4, 420 30, 700 16 S 1180 2, 1440 18 L1440 36 Z" fill={tokens.sageWash} />
    </Box>
  )
}

export function HomePage() {
  const { packages, addons, loading, error, reload } = useCatalog()
  const [askOpen, setAskOpen] = useState(false)
  usePageTitle(null)

  return (
    <>
      <Container maxWidth="lg" sx={{ pt: { xs: 5, md: 7 } }}>
        <BeadGarland packages={packages} loading={loading} />

        <Box sx={{
          mt: { xs: 3, md: 2 }, display: 'grid', gap: { xs: 3, md: 6 }, alignItems: 'start',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 230px' },
        }}>
          <Box>
            <Typography variant="h1" sx={{ mb: { xs: 3, md: 4 }, maxWidth: 920, position: 'relative', zIndex: 0 }}>
              I build websites and chatbots for <Underlined>small businesses</Underlined> in Istanbul.
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: { xs: 3, md: 6 } }}>
              <Typography color="text.secondary" sx={{ maxWidth: 470, fontSize: { md: '1.125rem' } }}>
                A lot of my work is for hotels and cafés: they come for a website and often stay for a bot
                that answers guests at night. Pick a package below and follow your order step by step in your account.
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap', pb: 0.5 }}>
                <Button variant="contained" size="large" href="#packages">Choose a package</Button>
                <Link component="button" type="button" underline="always" onClick={() => setAskOpen(true)}
                      disabled={packages.length === 0}
                      sx={{ color: tokens.link, fontWeight: 500, fontSize: 16, textUnderlineOffset: 4 }}>
                  Ask me something first
                </Link>
              </Box>
            </Box>
          </Box>
          {/* tucked up under the right end of the bead string, arrow pointing at the beads */}
          <Box sx={{ display: { xs: 'none', md: 'block' }, mt: -4, ml: -9 }}><BeadNote /></Box>
        </Box>

        <Box sx={{ mt: { xs: 10, md: 16 } }}><RecentWork /></Box>
      </Container>

      {/* Packages sit on a band of pale green paper, so the page changes ground once. */}
      <Box sx={{ position: 'relative', bgcolor: tokens.sageWash, mt: { xs: 10, md: 14 }, pt: { xs: 5, md: 7 }, pb: { xs: 6, md: 9 } }}>
        <BandEdge />
        <Container maxWidth="lg">
          <PackagesTable packages={packages} loading={loading} error={error} onRetry={reload} />
          <Box sx={{ mt: { xs: 5, md: 7 } }}><AddonChips addons={addons} /></Box>
        </Container>
        <BandEdge flip />
      </Box>
      <AskDialog open={askOpen} onClose={() => setAskOpen(false)} packages={packages} />
    </>
  )
}
