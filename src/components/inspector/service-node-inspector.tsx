import { InspectorTabs } from '@/components/inspector/inspector-tabs'
import { NodeControls } from '@/components/inspector/node-controls'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { selectSelectedNodeId, useAppStore } from '@/store/app-store'
import type { GraphNode } from '@/types/graph'

type ServiceNodeInspectorProps = {
  selectedNode: GraphNode | null
  onUpdateNode: (updates: Partial<GraphNode['data']>) => void
  className?: string
}

const statusMap: Record<GraphNode['data']['status'], string> = {
  online: 'Healthy',
  degraded: 'Degraded',
  offline: 'Down',
}

const statusStyles: Record<GraphNode['data']['status'], string> = {
  online:
    'bg-emerald-100 text-emerald-800 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30',
  degraded:
    'bg-amber-100 text-amber-800 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30',
  offline:
    'bg-rose-100 text-rose-800 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/30',
}

export function ServiceNodeInspector({
  selectedNode,
  onUpdateNode,
  className,
}: ServiceNodeInspectorProps) {
  const selectedNodeId = useAppStore(selectSelectedNodeId)

  if (!selectedNodeId || !selectedNode) {
    return (
      <div className="rounded-2xl border border-dashed border-border bg-background px-4 py-6 text-sm text-muted-foreground">
        Select a node to inspect
      </div>
    )
  }

  return (
    <section
      className={cn(
        'space-y-4 rounded-2xl border border-border bg-card p-4 text-card-foreground shadow-sm',
        className,
      )}
    >
      <div className="space-y-3">
        <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
          Service Node
        </p>
        <div className="space-y-2">
          <label className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Node Name
          </label>
          <Input
            type="text"
            value={selectedNode.data.label}
            onChange={(event) => onUpdateNode({ label: event.target.value })}
            placeholder="Service node name"
          />
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-card-foreground">Status</span>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[selectedNode.data.status]}`}
          >
            {statusMap[selectedNode.data.status]}
          </span>
        </div>
      </div>

      <InspectorTabs />

      <NodeControls node={selectedNode} onChange={onUpdateNode} />
    </section>
  )
}
