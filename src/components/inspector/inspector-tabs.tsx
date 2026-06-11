import { Button } from '@/components/ui/button'
import {
  selectActiveInspectorTab,
  useAppStore,
} from '@/store/app-store'

const tabs = [
  { id: 'config' as const, label: 'Config' },
  { id: 'runtime' as const, label: 'Runtime' },
]

export function InspectorTabs() {
  const activeTab = useAppStore(selectActiveInspectorTab)
  const setInspectorTab = useAppStore((state) => state.setInspectorTab)

  return (
    <div className="flex w-full flex-wrap gap-2 rounded-xl border border-border bg-background p-1 sm:inline-flex sm:w-auto">
      {tabs.map((tab) => {
        const active = tab.id === activeTab

        return (
          <Button
            key={tab.id}
            variant={active ? 'default' : 'ghost'}
            size="sm"
            className="h-10 flex-1 rounded-lg px-3 text-xs sm:h-8 sm:flex-none sm:px-3"
            onClick={() => setInspectorTab(tab.id)}
            aria-pressed={active}
            aria-label={`Show ${tab.label} inspector tab`}
          >
            {tab.label}
          </Button>
        )
      })}
    </div>
  )
}
