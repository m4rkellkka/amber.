import { useEffect, useState } from 'react'
import { Link as RouterLink, useNavigate, useParams } from 'react-router'
import { isAxiosError } from 'axios'
import { Alert, Box, Button, Container, Link, Paper, Skeleton, Typography } from '@mui/material'
import { fetchProduct } from '../api/catalog'
import { errorMessage } from '../api/client'
import { formatUsd } from '../api/format'
import type { Product } from '../api/types'
import { useCart } from '../cart/CartContext'
import { BeadRow } from '../components/BeadRow'
import { dropBead } from '../components/beadDrop'
import { CornerIvy, LeafBullet } from '../components/nature/decorations'
import { QuestionsSection } from '../components/QuestionsSection'
import { fonts, tokens } from '../theme/theme'
import { usePageTitle } from '../hooks/usePageTitle'
import { NotFoundPage } from './NotFoundPage'

interface LoadError {
  status?: number
  message: string
}

export function PackagePage() {
  const { slug = '' } = useParams()
  const navigate = useNavigate()
  const { choosePackage } = useCart()
  // Result is stored together with its slug, so a new slug shows the loading state right away.
  const [loaded, setLoaded] = useState<{ slug: string; product?: Product; error?: LoadError } | null>(null)
  const current = loaded?.slug === slug ? loaded : null
  const product = current?.product ?? null
  const error = current?.error ?? null
  const [dropping, setDropping] = useState(false)
  usePageTitle(product?.name ?? 'Package')

  useEffect(() => {
    let cancelled = false
    fetchProduct(slug)
      .then((p) => { if (!cancelled) setLoaded({ slug, product: p }) })
      .catch((e) => {
        const status = isAxiosError(e) ? e.response?.status : undefined
        if (!cancelled) setLoaded({ slug, error: { status, message: errorMessage(e) } })
      })
    return () => { cancelled = true }
  }, [slug])

  if (error?.status === 404 || (product && product.type !== 'PACKAGE')) return <NotFoundPage />

  const soldOut = product !== null && product.stock !== null && product.stock <= 0

  const order = async () => {
    if (!product || dropping) return
    // One bead leaves this package's string and lands in "Your order" in the header.
    const source = document.querySelector('[data-order-card] [data-bead-row] svg:last-of-type')
    choosePackage(product.id)
    setDropping(true)
    await dropBead(source, () => document.getElementById('cart-button'))
    void navigate('/cart')
  }

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 6 } }}>
      <Link component={RouterLink} to="/#packages" sx={{ color: tokens.link, fontSize: 15 }}>← All packages</Link>
      {error && <Alert severity="error" sx={{ mt: 3 }}>{error.message}</Alert>}

      <Box sx={{
        mt: 3, display: 'grid', gap: { xs: 4, md: 8 }, alignItems: 'start',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 320px' },
      }}>
        <Box>
          <Typography variant="h1" sx={{ mb: 2 }}>{product ? product.name : <Skeleton width="60%" />}</Typography>
          <Typography sx={{ fontSize: 20, mb: 3 }}>
            {product ? product.shortDescription : <Skeleton />}
          </Typography>
          {product?.description && (
            <Typography color="text.secondary" sx={{ maxWidth: 620, mb: 5 }}>{product.description}</Typography>
          )}

          <Typography variant="h4" component="h2" sx={{ mb: 2 }}>What you get</Typography>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1.5 }}>
            {(product?.features ?? Array.from({ length: 4 }, () => null)).map((f, i) => (
              <Box component="li" key={i} sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                <LeafBullet size={15} />
                <Typography>{f ?? <Skeleton width={260} />}</Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box data-order-card sx={{ position: { xs: 'relative', md: 'sticky' }, top: { md: 56 }, mt: { xs: 4, md: 5 } }}>
        {/* The price card hangs on a thread like a shop tag, swinging a little off straight. */}
        <Box aria-hidden="true" sx={{
          position: 'absolute', zIndex: 3, left: '50%', bottom: 'calc(100% - 17px)', width: 1.3, height: { xs: 52, md: 68 },
          bgcolor: '#7A5A34', transform: 'rotate(2deg)', transformOrigin: 'bottom center',
          '&::before': { content: '""', position: 'absolute', top: -4, left: -3.5, width: 8, height: 8, borderRadius: '50%', bgcolor: '#7A5A34' },
        }} />
        <Paper variant="outlined" sx={{ position: 'relative', p: 3, pt: 3.5, borderRadius: '18px 18px 22px 22px', bgcolor: tokens.cream, transform: 'rotate(-1.2deg)' }}>
          <Box aria-hidden="true" sx={{
            position: 'absolute', left: '50%', top: 12, width: 10, height: 10, ml: '-5px', borderRadius: '50%',
            bgcolor: tokens.paper, boxShadow: 'inset 0 1px 2px rgba(60, 40, 10, 0.3)',
          }} />
          <CornerIvy variant="page" scale={0.8} />
          <Typography sx={{ fontFamily: fonts.display, fontWeight: 600, fontSize: 40, lineHeight: 1 }}>
            {product ? formatUsd(product.price) : <Skeleton width={120} />}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            {product ? `Ready in ${product.deliveryDays} days` : <Skeleton width={100} />}
          </Typography>
          <Box sx={{ my: 2.5 }}>
            {product && <BeadRow stock={dropping && product.stock !== null ? product.stock - 1 : product.stock} size={18} />}
          </Box>
          <Button variant="contained" size="large" fullWidth disabled={!product || soldOut} onClick={() => void order()}>
            {soldOut ? 'Fully booked this month' : dropping ? 'Added to your order' : 'Order this package'}
          </Button>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
            You can add extras and describe your project on the next step.
          </Typography>
        </Paper>
        </Box>
      </Box>

      {product && (
        <Box sx={{ mt: { xs: 8, md: 10 }, maxWidth: 760 }}>
          <QuestionsSection productId={product.id} />
        </Box>
      )}
    </Container>
  )
}
