export type GraphNodeData = {
  id: string
  label: string
  status: 'online' | 'degraded' | 'offline'
  sliderValue: number
  description?: string
}

export type GraphNode = {
  id: string
  position: {
    x: number
    y: number
  }
  data: GraphNodeData
}

export type GraphEdge = {
  id: string
  source: string
  target: string
}

export type GraphResponse = {
  nodes: GraphNode[]
  edges: GraphEdge[]
}
