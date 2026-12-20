
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'

const cardShadow = '0 1px 2px rgba(16, 24, 40, 0.04), 0 2px 8px rgba(16, 24, 40, 0.06)'

const focusRing = '#1d4ed8'

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#047857', dark: '#047857', light: '#d1fae5', contrastText: '#ffffff' },
    background: { default: '#f1f3f5', paper: '#ffffff' },
    text: { primary: '#1f2937', secondary: '#5b6472' },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'Roboto, "Helvetica Neue", Arial, sans-serif',
    button: { textTransform: 'none', fontWeight: 500 },
  },
  components: {
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { boxShadow: cardShadow, borderRadius: 16 } },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': { outline: `3px solid ${focusRing}`, outlineOffset: 2, zIndex: 1 },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          paddingBlock: 10,
          transition: 'background-color 200ms ease, box-shadow 200ms ease, border-color 200ms ease, transform 200ms ease',
          '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
        },
        contained: {
          boxShadow: 'none',
          '&:hover': { boxShadow: '0 4px 12px rgba(5, 150, 105, 0.28)', transform: 'translateY(-1px)' },
          '&:active': { boxShadow: 'none', transform: 'translateY(0)' },
          '@media (prefers-reduced-motion: reduce)': { '&:hover': { transform: 'none' } },
        },
        outlined: {
          '&:hover': { backgroundColor: 'rgba(5, 150, 105, 0.08)', borderColor: '#047857' },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          transition: 'background-color 200ms ease, color 200ms ease',
          '&:hover': { backgroundColor: 'rgba(5, 150, 105, 0.08)', color: '#047857' },
          '&.Mui-selected': { backgroundColor: '#d1fae5', color: '#065f46' },
          '&.Mui-selected:hover': { backgroundColor: '#a7f3d0' },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: { root: { transition: 'background-color 200ms ease' } },
    },
  },
})

export function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
  )
}
