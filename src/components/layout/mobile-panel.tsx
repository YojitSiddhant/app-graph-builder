import type { ReactNode } from 'react'

import { Button } from '@/components/ui/button'
import { useApps } from '@/features/apps/hooks/use-apps'
import { X } from 'lucide-react'
import { useAppStore } from '@/store/app-store'
import type { AppSummary } from '@/types/apps'
import type { GraphNode } from '@/types/graph'

function PanelSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-sm">
      <h2 className="text-sm font-semibold tracking-tight text-card-foreground">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  )
}

type MobilePanelProps = {
  onClose: () => void
  selectedAppId: string | null
  onSelectApp: (appId: string) => void
  selectedNode: GraphNode | null
}

function AppsList({
  apps,
  selectedAppId,
  onSelectApp,
}: {
  apps: AppSummary[]
  selectedAppId: string | null
  onSelectApp: (appId: string) => void
}) {
  return (
    <div className="space-y-2">
      {apps.map((app) => {
        const selected = app.id === selectedAppId

        return (
          <Button
            key={app.id}
            variant={selected ? 'secondary' : 'outline'}
            className="h-auto w-full justify-start px-3 py-3 text-left"
            onClick={() => onSelectApp(app.id)}
            aria-pressed={selected}
            aria-label={`Select app ${app.name}`}
          >
            <div className="flex w-full items-center justify-between gap-3">
              <span className="text-sm font-medium text-foreground">
                {app.name}
              </span>
              <span className="text-xs text-muted-foreground">
                {selected ? 'Selected' : app.id}
              </span>
            </div>
          </Button>
        )
      })}
    </div>
  )
}

export function MobilePanel({
  onClose,
  selectedAppId,
  onSelectApp,
  selectedNode,
}: MobilePanelProps) {
  const appsQuery = useApps()
  const open = useAppStore((state) => state.isMobilePanelOpen)

  function renderAppsContent() {
    if (appsQuery.isLoading) {
      return (
        <div className="space-y-3" aria-busy="true" aria-live="polite">
          <div className="h-14 animate-pulse rounded-xl bg-muted" />
          <div className="h-14 animate-pulse rounded-xl bg-muted" />
          <div className="h-14 animate-pulse rounded-xl bg-muted" />
        </div>
      )
    }

    if (appsQuery.isError) {
      return (
        <div className="space-y-3">
          <div className="rounded-xl border border-rose-300 bg-rose-50 px-3 py-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-200">
            {appsQuery.error instanceof Error
              ? appsQuery.error.message
              : 'Unable to load apps.'}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void appsQuery.refetch()}
            aria-label="Retry loading apps"
          >
            Retry
          </Button>
        </div>
      )
    }

    if (!appsQuery.data) {
      return null
    }

    return (
      <div className="space-y-3">
        <AppsList
          apps={appsQuery.data}
          selectedAppId={selectedAppId}
          onSelectApp={onSelectApp}
        />
        <div className="rounded-xl border border-dashed border-border bg-background px-3 py-3 text-sm text-muted-foreground">
          {selectedAppId
            ? `Selected App ${appsQuery.data.find((app) => app.id === selectedAppId)?.name ?? selectedAppId}`
            : 'Select an app to preview its placeholder details.'}
        </div>
      </div>
    )
  }

  return (
    <div
      className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      <button
        type="button"
        className={`absolute inset-0 bg-zinc-950/40 transition-opacity dark:bg-black/60 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
        tabIndex={open ? 0 : -1}
        aria-label="Close panel overlay"
      />

      <aside
        className={`absolute left-0 top-0 flex h-[100svh] w-[min(100vw,22rem)] max-w-[100vw] flex-col border-r border-border bg-background shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-4">
          <div>
            <p className="text-sm font-semibold text-foreground">App Panel</p>
            <p className="text-xs text-muted-foreground">Apps and inspector</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close panel">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex flex-1 flex-col gap-3 overflow-hidden p-3">
          <PanelSection title="Apps">
            {renderAppsContent()}
          </PanelSection>

          <PanelSection title="Inspector">
            {selectedNode ? (
              <div className="rounded-xl border border-dashed border-border bg-background px-3 py-3 text-sm text-muted-foreground">
                Selected node details are shown in the popup.
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border bg-background px-3 py-3 text-sm text-muted-foreground">
                Select a node to inspect.
              </div>
            )}
          </PanelSection>
        </div>
      </aside>
    </div>
  )
}
