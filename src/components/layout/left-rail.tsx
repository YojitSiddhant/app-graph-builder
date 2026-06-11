import { Button } from '@/components/ui/button'
import {
  Home,
  Layers3,
  Workflow,
  Settings2,
} from 'lucide-react'

const items = [
  {
    label: 'Home',
    icon: Home,
    active: true,
    iconClassName: 'text-sky-600 dark:text-sky-400',
  },
  {
    label: 'Layers',
    icon: Layers3,
    iconClassName: 'text-violet-600 dark:text-violet-400',
  },
  {
    label: 'Workflow',
    icon: Workflow,
    iconClassName: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    label: 'Settings',
    icon: Settings2,
    iconClassName: 'text-amber-600 dark:text-amber-400',
  },
]

export function LeftRail() {
  return (
    <aside className="hidden lg:fixed lg:inset-y-16 lg:left-0 lg:z-30 lg:flex lg:w-[72px] lg:flex-col lg:border-r lg:border-border lg:bg-background/90 lg:backdrop-blur-xl">
      <nav className="flex flex-1 flex-col items-center gap-2 px-2 py-4">
        {items.map(({ label, icon: Icon, active, iconClassName }) => (
          <Button
            key={label}
            variant={active ? 'secondary' : 'ghost'}
            size="icon"
            className="rounded-xl"
            aria-label={label}
            title={label}
          >
            <Icon className={`h-4 w-4 ${iconClassName}`} />
          </Button>
        ))}
      </nav>
    </aside>
  )
}
