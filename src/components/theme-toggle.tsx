import { MoonStar, SunMedium } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useTheme } from '@/components/theme-provider'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <Button
      variant="outline"
      size="sm"
      className="h-11 w-11 px-0"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={isDark}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {isDark ? (
        <SunMedium className="h-4 w-4 text-amber-600 dark:text-amber-400" />
      ) : (
        <MoonStar className="h-4 w-4 text-fuchsia-600 dark:text-fuchsia-400" />
      )}
    </Button>
  )
}
