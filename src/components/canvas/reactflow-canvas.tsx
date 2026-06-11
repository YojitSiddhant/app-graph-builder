import {
  Background,
  BackgroundVariant,
  Handle,
  Position,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from '@xyflow/react'
import type {
  Edge,
  Node,
  NodeProps,
  NodeTypes,
  ReactFlowInstance,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react'

import { GraphControls } from '@/components/canvas/graph-controls'
import { useTheme } from '@/components/theme-provider'
import { useGraph } from '@/features/graph/hooks/use-graph'
import { Button } from '@/components/ui/button'
import { selectSelectedNodeId, useAppStore } from '@/store/app-store'
import type { GraphNode, GraphNodeData, GraphResponse } from '@/types/graph'

type ReactFlowCanvasProps = {
  appId: string | null
  appName: string | null
  onSelectedNodeChange?: (node: GraphNode | null) => void
}

export type ReactFlowCanvasHandle = {
  fitView: () => void
  updateSelectedNodeData: (updates: Partial<GraphNodeData>) => void
}

type ServiceNodeData = GraphNodeData
type ServiceNode = Node<ServiceNodeData, 'serviceNode'>
type RenderedServiceNode = ServiceNode & { selected: boolean }
type ServiceEdge = Edge

const statusStyles: Record<ServiceNodeData['status'], string> = {
  online:
    'bg-emerald-100 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-500/30',
  degraded:
    'bg-amber-100 text-amber-700 ring-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-500/30',
  offline:
    'bg-rose-100 text-rose-700 ring-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-500/30',
}

function ServiceNodeCard({ data, selected }: NodeProps<RenderedServiceNode>) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const cardClassName = selected
    ? 'border-foreground shadow-md'
    : isDark
      ? 'border-zinc-700'
      : 'border-slate-300'
  const titleClassName = isDark
    ? 'mt-1 text-sm font-semibold text-zinc-100'
    : 'mt-1 text-sm font-semibold text-slate-900'
  const labelClassName = isDark
    ? 'text-[11px] font-medium uppercase tracking-[0.22em] text-zinc-400'
    : 'text-[11px] font-medium uppercase tracking-[0.22em] text-slate-500'
  const metaClassName = isDark
    ? 'mt-3 space-y-1 text-xs text-zinc-400'
    : 'mt-3 space-y-1 text-xs text-slate-500'

  return (
    <div
      className={`min-w-[180px] rounded-2xl border px-4 py-3 shadow-sm transition-shadow ${
        isDark
          ? 'bg-zinc-900 text-zinc-100'
          : 'bg-white text-slate-900'
      } ${cardClassName}`}
    >
      <Handle type="target" position={Position.Top} />

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={labelClassName}>
            Service
          </p>
          <h3 className={titleClassName}>
            {data.label}
          </h3>
        </div>
        <span
          className={`rounded-full px-2 py-1 text-[11px] font-semibold capitalize ring-1 ring-inset ${statusStyles[data.status]}`}
        >
          {data.status}
        </span>
      </div>

      <div className={metaClassName}>
        <p>Node ID: {data.id}</p>
        <p>Load: {data.sliderValue}%</p>
      </div>

      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}

const nodeTypes: NodeTypes = {
  serviceNode: ServiceNodeCard,
}

function mapGraphToNodes(graph: GraphResponse): ServiceNode[] {
  return graph.nodes.map((node) => ({
    id: node.id,
    type: 'serviceNode',
    position: node.position,
    data: node.data,
  }))
}

function mapGraphToEdges(graph: GraphResponse): ServiceEdge[] {
  return graph.edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
  }))
}

function CanvasStateCard({
  title,
  description,
  onRetry,
}: {
  title: string
  description: string
  onRetry?: () => void
}) {
  return (
    <div className="max-w-md rounded-2xl border border-border bg-background/90 px-6 py-5 text-center shadow-lg backdrop-blur-sm">
      <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
        Canvas Area
      </p>
      <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      {onRetry ? (
        <div className="mt-4">
          <Button variant="outline" size="sm" onClick={onRetry} aria-label="Retry loading graph">
            Retry
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export const ReactFlowCanvas = forwardRef<ReactFlowCanvasHandle, ReactFlowCanvasProps>(
  function ReactFlowCanvas({ appId, appName, onSelectedNodeChange }, ref) {
    const graphQuery = useGraph(appId)
    const { theme } = useTheme()
    const isDark = theme === 'dark'
    const selectedNodeId = useAppStore(selectSelectedNodeId)
    const setSelectedNode = useAppStore((state) => state.setSelectedNode)
    const reactFlowInstanceRef =
      useRef<ReactFlowInstance<RenderedServiceNode, ServiceEdge> | null>(null)
    const didFitViewRef = useRef(false)

    const [nodes, setNodes, onNodesChange] = useNodesState<RenderedServiceNode>([])
    const [edges, setEdges, onEdgesChange] = useEdgesState<ServiceEdge>([])

    const fitViewToGraph = useCallback(() => {
      if (didFitViewRef.current || nodes.length === 0 || !reactFlowInstanceRef.current) {
        return
      }

      reactFlowInstanceRef.current.fitView({ padding: 0.2, duration: 300 })
      didFitViewRef.current = true
    }, [nodes.length])

    const updateSelectedNodeData = useCallback(
      (updates: Partial<GraphNodeData>) => {
        if (!selectedNodeId) {
          return
        }

        setNodes((currentNodes) =>
          currentNodes.map((node) =>
            node.id === selectedNodeId
              ? {
                  ...node,
                  data: {
                    ...node.data,
                    ...updates,
                    sliderValue:
                      updates.sliderValue === undefined
                        ? node.data.sliderValue
                        : Math.min(100, Math.max(0, updates.sliderValue)),
                  },
                }
              : node,
          ),
        )
      },
      [selectedNodeId, setNodes],
    )

    useImperativeHandle(ref, () => ({
      fitView: () => {
        fitViewToGraph()
      },
      updateSelectedNodeData,
    }), [fitViewToGraph, updateSelectedNodeData])

    useEffect(() => {
      setNodes([])
      setEdges([])
      didFitViewRef.current = false
      setSelectedNode(null)
    }, [appId, setEdges, setNodes, setSelectedNode])

    useEffect(() => {
      if (!graphQuery.data) {
        return
      }

      setNodes(
        mapGraphToNodes(graphQuery.data).map((node) => ({
          ...node,
          selected: false,
        })),
      )
      setEdges(mapGraphToEdges(graphQuery.data))
      didFitViewRef.current = false
    }, [graphQuery.data, setEdges, setNodes])

    useEffect(() => {
      setNodes((currentNodes) =>
        currentNodes.map((node) => ({
          ...node,
          selected: node.id === selectedNodeId,
        })),
      )
    }, [selectedNodeId, setNodes])

    useEffect(() => {
      const selectedNode = nodes.find((node) => node.id === selectedNodeId) ?? null
      onSelectedNodeChange?.(
        selectedNode
          ? {
              id: selectedNode.id,
              position: selectedNode.position,
              data: selectedNode.data,
            }
          : null,
      )
    }, [nodes, onSelectedNodeChange, selectedNodeId])

    useEffect(() => {
      function handleKeyDown(event: KeyboardEvent) {
        if (!selectedNodeId) {
          return
        }

        if (event.key !== 'Delete' && event.key !== 'Backspace') {
          return
        }

        const target = event.target as HTMLElement | null
        if (
          target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.tagName === 'SELECT' ||
            target.isContentEditable)
        ) {
          return
        }

        event.preventDefault()
        setNodes((currentNodes) =>
          currentNodes.filter((node) => node.id !== selectedNodeId),
        )
        setEdges((currentEdges) =>
          currentEdges.filter(
            (edge) =>
              edge.source !== selectedNodeId && edge.target !== selectedNodeId,
          ),
        )
        setSelectedNode(null)
      }

      window.addEventListener('keydown', handleKeyDown)

      return () => window.removeEventListener('keydown', handleKeyDown)
    }, [selectedNodeId, setEdges, setNodes, setSelectedNode])

    useEffect(() => {
      fitViewToGraph()
    }, [fitViewToGraph])

    const hasGraph = nodes.length > 0

    return (
      <div className="relative flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-3xl border border-border bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.35)_1px,transparent_0)] bg-[length:24px_24px] shadow-sm dark:bg-[radial-gradient(circle_at_1px_1px,rgba(63,63,70,0.55)_1px,transparent_0)]">
        <div className="absolute left-4 top-4 z-10 rounded-full border border-border bg-background/90 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
          {appName ? `${appName} graph` : 'Graph canvas'}
        </div>

        {graphQuery.isLoading ? (
          <div className="flex h-full min-h-[inherit] items-center justify-center p-6">
            <CanvasStateCard
              title="Loading graph data..."
              description="Fetching the selected app graph from the mock API."
            />
          </div>
        ) : graphQuery.isError ? (
          <div className="flex h-full min-h-[inherit] items-center justify-center p-6">
            <CanvasStateCard
              title="Unable to load graph"
              description={
                graphQuery.error instanceof Error
                  ? graphQuery.error.message
                  : 'Unknown graph loading error.'
              }
              onRetry={() => void graphQuery.refetch()}
            />
          </div>
        ) : !appId ? (
          <div className="flex h-full min-h-[inherit] items-center justify-center p-6">
            <CanvasStateCard
              title="Select an app"
              description="Choose an app to load its service graph."
            />
          </div>
        ) : !hasGraph ? (
          <div className="flex h-full min-h-[inherit] items-center justify-center p-6">
            <CanvasStateCard
              title="Empty graph"
              description="This app currently has no nodes or edges."
            />
          </div>
        ) : (
          <ReactFlow
            className={`h-full w-full ${isDark ? 'dark' : ''}`}
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            nodeTypes={nodeTypes}
            onInit={(instance) => {
              reactFlowInstanceRef.current = instance
              fitViewToGraph()
            }}
            onNodeClick={(_, node) => setSelectedNode(node.id)}
            onPaneClick={() => setSelectedNode(null)}
            nodesDraggable
            nodesConnectable={false}
            elementsSelectable
            panOnDrag
            panOnScroll
            zoomOnScroll
            zoomOnPinch
            proOptions={{ hideAttribution: true }}
          >
            <Background
              variant={BackgroundVariant.Dots}
              gap={24}
              size={1}
              color={isDark ? 'rgba(113, 113, 122, 0.28)' : 'rgba(148, 163, 184, 0.32)'}
            />
            <GraphControls />
          </ReactFlow>
        )}
      </div>
    )
  },
)

ReactFlowCanvas.displayName = 'ReactFlowCanvas'
