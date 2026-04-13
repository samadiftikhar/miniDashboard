import { useMemo, useState } from 'react'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { SnackbarProvider } from 'notistack'
import { getTheme } from './theme/theme'
import AppRoutes from './routes/AppRoutes'

function App() {
  const [mode, setMode] = useState<'light' | 'dark'>('light')

  const theme = useMemo(() => getTheme(mode), [mode])
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <SnackbarProvider maxSnack={3}>
        <AppRoutes toggleTheme={() => setMode((prev) => (prev === 'light' ? 'dark' : 'light'))} />
      </SnackbarProvider>
    </ThemeProvider>
  )
}

export default App