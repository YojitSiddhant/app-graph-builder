import {
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react'
import { X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useApps } from '@/features/apps/hooks/use-apps'
import { ServiceNodeInspector } from '@/components/inspector/service-node-inspector'
import { useAppStore } from '@/store/app-store'
import { cn } from '@/lib/utils'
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

type RightPanelProps = {
  selectedAppId: string | null
  onSelectApp: (appId: string) => void
  selectedNode: GraphNode | null
  onUpdateSelectedNode: (updates: Partial<GraphNode['data']>) => void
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

function SelectedNodePopup({
  selectedNode,
  onUpdateSelectedNode,
}: {
  selectedNode: GraphNode
  onUpdateSelectedNode: (updates: Partial<GraphNode['data']>) => void
}) {
  const popupRef = useRef<HTMLDivElement | null>(null)
  const dragOffsetRef = useRef({ x: 0, y: 0 })
  const hasInitializedPositionRef = useRef(false)
  const [popupPosition, setPopupPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [isCompactViewport, setIsCompactViewport] = useState(false)
  const setSelectedNode = useAppStore((state) => state.setSelectedNode)

  useEffect(() => {
    function handleResize() {
      setIsCompactViewport(window.innerWidth < 1024)
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (!selectedNode) {
      hasInitializedPositionRef.current = false
      return
    }

    if (isCompactViewport) {
      return
    }

    if (hasInitializedPositionRef.current) {
      return
    }

    const viewportWidth = window.innerWidth
    setPopupPosition({
      x: Math.max(24, viewportWidth - 760),
      y: 112,
    })
    hasInitializedPositionRef.current = true
  }, [isCompactViewport, selectedNode])

  useEffect(() => {
    function handlePointerMove(event: PointerEvent) {
      if (!isDragging) {
        return
      }

      const popupWidth = popupRef.current?.offsetWidth ?? 360
      const popupHeight = popupRef.current?.offsetHeight ?? 640
      const nextX = event.clientX - dragOffsetRef.current.x
      const nextY = event.clientY - dragOffsetRef.current.y

      setPopupPosition({
        x: Math.min(
          Math.max(16, nextX),
          Math.max(16, window.innerWidth - popupWidth - 16),
        ),
        y: Math.min(
          Math.max(80, nextY),
          Math.max(80, window.innerHeight - popupHeight - 16),
        ),
      })
    }

    function handlePointerUp() {
      setIsDragging(false)
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
    }
  }, [isDragging])

  function handlePointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    if (isCompactViewport) {
      return
    }

    const rect = popupRef.current?.getBoundingClientRect()
    if (!rect) {
      return
    }

    dragOffsetRef.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    }
    setIsDragging(true)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  return (
    <div
      ref={popupRef}
      className={cn(
        'fixed z-50 border border-slate-200 bg-white/95 p-3 text-slate-900 shadow-[0_28px_80px_rgba(15,23,42,0.18)] ring-1 ring-slate-200/60 backdrop-blur-xl',
        isDragging && 'select-none',
        isCompactViewport
          ? 'left-3 right-3 bottom-3 top-[calc(4rem+12px)] w-auto overflow-hidden rounded-[1.75rem]'
          : 'w-[min(360px,calc(100vw-32px))] rounded-[1.5rem]',
      )}
      style={{
        left: isCompactViewport ? 12 : popupPosition.x,
        top: isCompactViewport ? 'calc(4rem + 12px)' : popupPosition.y,
        bottom: isCompactViewport ? 12 : 'auto',
        backgroundColor: 'rgba(255, 255, 255, 0.96)',
        color: '#0f172a',
      }}
    >
      <div className="flex h-full min-h-0 flex-col overflow-hidden">
        <div
          className={cn(
            'mb-3 flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left',
            !isCompactViewport && 'cursor-grab active:cursor-grabbing',
          )}
        >
          <button
            type="button"
            onPointerDown={handlePointerDown}
            className="min-w-0 flex-1 text-left"
            aria-label={
              isCompactViewport
                ? 'Selected node details'
                : 'Drag selected node popup'
            }
          >
            <div className="space-y-1">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-slate-500">
                Service Node Popup
              </p>
              <p className="text-sm text-slate-600">
                {isCompactViewport
                  ? 'Scroll to edit details'
                  : 'Drag to move out of the way'}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            {!isCompactViewport ? (
              <span className="rounded-full border border-slate-200 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Drag
              </span>
            ) : null}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              onClick={() => setSelectedNode(null)}
              aria-label="Close selected node popup"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto pr-1 [-webkit-overflow-scrolling:touch]">
          <ServiceNodeInspector
            selectedNode={selectedNode}
            onUpdateNode={onUpdateSelectedNode}
            className="border-0 bg-transparent p-0 shadow-none"
          />
        </div>
      </div>
    </div>
  )
}

function RightPanelBody({
  selectedAppId,
  onSelectApp,
  selectedNode,
}: RightPanelProps) {
  const appsQuery = useApps()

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
    <div className="flex h-full flex-col gap-3 overflow-hidden p-3 lg:p-4">
      <PanelSection title="Apps">{renderAppsContent()}</PanelSection>
      <PanelSection title="Selected node">
        {selectedNode ? (
          <div className="rounded-xl border border-dashed border-border bg-background px-3 py-3 text-sm text-muted-foreground">
            Node details open as a popup above this panel.
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-background px-3 py-3 text-sm text-muted-foreground">
            Select a node to inspect.
          </div>
        )}
      </PanelSection>
    </div>
  )
}

export function RightPanel(props: RightPanelProps) {
  return (
    <>
      <aside className="hidden lg:fixed lg:inset-y-16 lg:right-0 lg:z-30 lg:block lg:w-[384px] lg:overflow-hidden lg:border-l lg:border-border lg:bg-background/90 lg:backdrop-blur-xl">
        <RightPanelBody {...props} />
      </aside>

      {props.selectedNode ? (
        <SelectedNodePopup
          selectedNode={props.selectedNode}
          onUpdateSelectedNode={props.onUpdateSelectedNode}
        />
      ) : null}
    </>
  )
}
