import { createTheme } from '@mui/material/styles'

/** Design tokens of the "amber" direction: warm paper, amber accent, dark brown ink, garden greens. */
export const tokens = {
  amber: '#EF8A1E',
  amberDark: '#C9690C',
  amberHover: '#F39A36',
  ink: '#1E1710',
  inkMuted: '#5E5143',
  link: '#4F6B3A',
  cream: '#FFFBF5',
  sand: '#F3EBDC',
  line: '#E7DCCB',
  stone: '#CBBBA8',
  paper: '#F7F0E3',
  moss: '#4F6B3A',
  leaf: '#6F8F4E',
  sage: '#A9B98F',
  sageWash: '#E6EBD8',
  forest: '#26331F',
  terracotta: '#A9532F',
  mustardWash: '#F1D9A0',
} as const

export const fonts = {
  display: '"Fraunces", Georgia, "Times New Roman", serif',
  body: '"Instrument Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
  hand: '"Caveat", "Comic Sans MS", cursive',
} as const

/** Soft warm shadow for cards that sit on the paper background. */
export const cardShadow = '0 1px 2px rgba(60, 40, 10, 0.05), 0 8px 24px rgba(60, 40, 10, 0.06)'

/** Faint paper grain: a tiny SVG noise tile, tinted brown. */
const grain = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'>" +
  "<filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/>" +
  "<feColorMatrix values='0 0 0 0 0.36 0 0 0 0 0.25 0 0 0 0 0.12 0 0 0 0.9 0'/></filter>" +
  "<rect width='100%' height='100%' filter='url(#n)' opacity='0.12'/></svg>",
)}")`

/** Fraunces with soft, rounded terminals: warm, bookish headings instead of a UI grotesk. */
export const softSerif = { fontFamily: fonts.display, fontVariationSettings: '"SOFT" 60, "WONK" 0' } as const

const headings = {
  ...softSerif,
  fontWeight: 560,
  letterSpacing: '-0.012em',
  lineHeight: 1.1,
}

/** Tinted message boxes instead of the stock red/green/orange alerts. */
const alertTint = (bg: string, edge: string) => ({ backgroundColor: bg, color: tokens.ink, borderLeft: `3px solid ${edge}` })

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: tokens.amber, dark: tokens.amberDark, contrastText: tokens.ink },
    secondary: { main: tokens.forest, contrastText: tokens.cream },
    success: { main: tokens.moss },
    text: { primary: tokens.ink, secondary: tokens.inkMuted },
    background: { default: tokens.paper, paper: tokens.cream },
    divider: tokens.line,
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: fonts.body,
    // Big jumps between levels: the page title should clearly outrank section titles.
    h1: {
      ...headings, fontWeight: 500, lineHeight: 1.02, letterSpacing: '-0.024em',
      fontVariationSettings: '"SOFT" 100, "WONK" 1, "opsz" 144',
      fontSize: 'clamp(2.6rem, 6.4vw, 4.75rem)',
    },
    h2: { ...headings, fontSize: 'clamp(2rem, 4vw, 2.75rem)', lineHeight: 1.06, letterSpacing: '-0.018em' },
    h3: { ...headings, fontSize: '1.625rem' },
    h4: { ...headings, fontSize: '1.25rem', fontWeight: 620 },
    body1: { fontSize: '1.0625rem', lineHeight: 1.65 },
    body2: { fontSize: '0.9375rem', lineHeight: 1.55 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: tokens.paper,
          backgroundImage: grain,
        },
        '::selection': { backgroundColor: tokens.sageWash },
        // Single leaves of the vines sway on their own (see components/nature/Vine.tsx).
        '@keyframes amber-leaf-sway': {
          from: { transform: 'rotate(-5deg)' },
          to: { transform: 'rotate(5deg)' },
        },
        '@media (prefers-reduced-motion: no-preference)': {
          '.amber-leaf': {
            transformOrigin: '0 0',
            animation: 'amber-leaf-sway var(--sway, 6s) ease-in-out var(--sway-delay, 0s) infinite alternate',
          },
        },
        // People who turn off motion in system settings get a still page.
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            animationIterationCount: '1 !important',
            transitionDuration: '0.01ms !important',
            scrollBehavior: 'auto !important',
          },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 20,
          transition: 'transform .15s ease, box-shadow .15s ease, background-color .15s ease',
          variants: [
            {
              // A pebble, not a flat slab: a darker lip at the bottom and a little lift on hover.
              props: { variant: 'contained' },
              style: {
                boxShadow: 'inset 0 -2px 0 rgba(60, 30, 0, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.28)',
                '&:hover': { transform: 'translateY(-1px)', boxShadow: 'inset 0 -2px 0 rgba(60, 30, 0, 0.18), 0 4px 10px rgba(60, 40, 10, 0.12)' },
                '&:active': { transform: 'translateY(0)' },
              },
            },
            {
              props: { variant: 'contained', color: 'primary' },
              style: { '&:hover': { backgroundColor: tokens.amberHover } },
            },
            { props: { size: 'large' }, style: { paddingBlock: 10, paddingInline: 26, fontSize: 16 } },
          ],
        },
      },
    },
    MuiLink: {
      defaultProps: { underline: 'hover' },
    },
    MuiAlert: {
      defaultProps: { icon: false },
      styleOverrides: {
        root: {
          borderRadius: 6,
          variants: [
            { props: { severity: 'error' }, style: alertTint('#F6E0D3', tokens.terracotta) },
            { props: { severity: 'warning' }, style: alertTint('#F5E6C2', tokens.amberDark) },
            { props: { severity: 'success' }, style: alertTint(tokens.sageWash, tokens.moss) },
            { props: { severity: 'info' }, style: alertTint(tokens.sand, tokens.stone) },
          ],
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backgroundColor: tokens.cream,
          '& .MuiOutlinedInput-notchedOutline': { borderColor: tokens.stone },
          '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: tokens.inkMuted },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: tokens.moss, borderWidth: 1.5 },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: { root: { '&.Mui-focused': { color: tokens.moss } } },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { backgroundColor: tokens.cream, backgroundImage: grain, borderRadius: 20, boxShadow: '0 24px 60px rgba(40, 28, 10, 0.22)' },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: { backgroundColor: tokens.cream, borderRadius: 14, border: `1px solid ${tokens.line}`, boxShadow: cardShadow },
      },
    },
    MuiSkeleton: {
      styleOverrides: { root: { backgroundColor: 'rgba(110, 80, 40, 0.08)' } },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { backgroundColor: tokens.forest, color: tokens.cream, fontSize: 13, borderRadius: 8, padding: '6px 10px' },
        arrow: { color: tokens.forest },
      },
    },
    MuiPaper: {
      styleOverrides: {
        outlined: { borderColor: 'rgba(110, 80, 40, 0.10)', boxShadow: cardShadow },
      },
    },
  },
})
