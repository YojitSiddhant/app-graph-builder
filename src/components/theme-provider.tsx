/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export type ThemeMode = 'light' | 'dark'

const THEME_STORAGE_KEY = 'app-graph-builder-theme'

type ThemeContextValue = {
  theme: ThemeMode
  resolvedTheme: ThemeMode
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function initializeTheme() {
  if (typeof document === 'undefined') {
    return
  }

  document.documentElement.classList.remove('dark')
  document.documentElement.style.colorScheme = 'light'
}

function readTheme(): ThemeMode {
  return 'light'
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => readTheme())

  useEffect(() => {
    initializeTheme()
    window.sessionStorage.setItem(THEME_STORAGE_KEY, 'light')
  }, [theme])

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: 'light',
      resolvedTheme: 'light',
      setTheme: () => setThemeState('light'),
      toggleTheme: () => setThemeState('light'),
    }),
    [],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }

  return context
}
