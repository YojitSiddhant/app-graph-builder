import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import type { GraphNode } from '@/types/graph'

type NodeControlsProps = {
  node: GraphNode
  onChange: (updates: Partial<GraphNode['data']>) => void
}

function clampSliderValue(value: number) {
  return Math.min(100, Math.max(0, value))
}

export function NodeControls({ node, onChange }: NodeControlsProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-3">
          <label className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Load
          </label>
          <span className="text-xs font-medium text-muted-foreground">
            {node.data.sliderValue}%
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={node.data.sliderValue}
          onChange={(event) =>
            onChange({ sliderValue: clampSliderValue(Number(event.target.value)) })
          }
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-foreground dark:bg-zinc-700"
        />
        <Input
          type="number"
          min={0}
          max={100}
          value={node.data.sliderValue}
          className="h-11"
          onChange={(event) => {
            const nextValue = Number(event.target.value)
            onChange({
              sliderValue: clampSliderValue(Number.isNaN(nextValue) ? 0 : nextValue),
            })
          }}
        />
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Description
        </label>
        <Textarea
          value={node.data.description ?? ''}
          onChange={(event) => onChange({ description: event.target.value })}
          placeholder="Optional node description"
          className="min-h-[120px] resize-y"
        />
      </div>
    </div>
  )
}
