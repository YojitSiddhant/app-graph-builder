type CanvasPlaceholderProps = {
  appName: string | null
  nodeCount?: number
  edgeCount?: number
  isLoading?: boolean
  error?: string | null
}

export function CanvasPlaceholder({
  appName,
  nodeCount,
  edgeCount,
  isLoading = false,
  error = null,
}: CanvasPlaceholderProps) {
  return (
    <div className="relative flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden rounded-3xl border border-dashed border-border bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.35)_1px,transparent_0)] bg-[length:24px_24px] p-6 shadow-sm dark:bg-[radial-gradient(circle_at_1px_1px,rgba(63,63,70,0.55)_1px,transparent_0)]">
      <div className="max-w-md rounded-2xl border border-border bg-background/85 px-6 py-5 text-center shadow-lg backdrop-blur-sm">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
          Canvas Area
        </p>
        <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {appName ? `${appName} graph` : 'Canvas Area (Graph Editor Coming Next)'}
        </h2>
        {isLoading ? (
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Loading graph data...
          </p>
        ) : error ? (
          <p className="mt-2 text-sm leading-6 text-rose-600 dark:text-rose-400">{error}</p>
        ) : (
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {typeof nodeCount === 'number' && typeof edgeCount === 'number'
              ? `${nodeCount} nodes, ${edgeCount} edges`
              : 'This shell is ready for the graph editor to plug in later.'}
          </p>
        )}
      </div>
    </div>
  )
}
