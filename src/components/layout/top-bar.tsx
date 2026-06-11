import { Button } from '@/components/ui/button'
import { Menu, PlaySquare, Settings2 } from 'lucide-react'

type TopBarProps = {
  onMenuClick: () => void
  onFitClick: () => void
}

export function TopBar({ onMenuClick, onFitClick }: TopBarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 h-16 border-b border-border bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onMenuClick}
            aria-label="Open app panel"
          >
            <Menu className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          </Button>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-base">
              App Graph Builder
            </p>
            <p className="hidden text-xs text-muted-foreground sm:block">
              Assignment app shell
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <Button
            variant="outline"
            size="sm"
            className="hidden md:inline-flex"
            onClick={onFitClick}
          >
            <PlaySquare className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            Fit
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-11 min-w-11 px-2 sm:px-3"
          >
            <Settings2 className="h-4 w-4 text-amber-600 dark:text-amber-400" />
            <span className="hidden sm:inline">Settings</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
