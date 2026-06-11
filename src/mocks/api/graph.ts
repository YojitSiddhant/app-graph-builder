import type { GraphResponse } from '@/types/graph'

export const SIMULATE_API_ERROR = false
const MIN_LATENCY_MS = 500
const MAX_LATENCY_MS = 900

const graphs: Record<string, GraphResponse> = {
  'app-1': {
    nodes: [
      {
        id: 'payments-api',
        position: { x: 80, y: 60 },
        data: {
          id: 'payments-api',
          label: 'Payments API',
          status: 'online',
          sliderValue: 82,
        },
      },
      {
        id: 'billing-worker',
        position: { x: 300, y: 190 },
        data: {
          id: 'billing-worker',
          label: 'Billing Worker',
          status: 'degraded',
          sliderValue: 47,
        },
      },
      {
        id: 'ledger-db',
        position: { x: 520, y: 70 },
        data: {
          id: 'ledger-db',
          label: 'Ledger DB',
          status: 'online',
          sliderValue: 91,
        },
      },
    ],
    edges: [
      { id: 'payments-api-billing-worker', source: 'payments-api', target: 'billing-worker' },
      { id: 'billing-worker-ledger-db', source: 'billing-worker', target: 'ledger-db' },
    ],
  },
  'app-2': {
    nodes: [
      {
        id: 'events-collector',
        position: { x: 100, y: 90 },
        data: {
          id: 'events-collector',
          label: 'Events Collector',
          status: 'online',
          sliderValue: 76,
        },
      },
      {
        id: 'metrics-pipeline',
        position: { x: 320, y: 60 },
        data: {
          id: 'metrics-pipeline',
          label: 'Metrics Pipeline',
          status: 'online',
          sliderValue: 64,
        },
      },
      {
        id: 'warehouse',
        position: { x: 520, y: 220 },
        data: {
          id: 'warehouse',
          label: 'Warehouse',
          status: 'degraded',
          sliderValue: 38,
        },
      },
    ],
    edges: [
      { id: 'events-collector-metrics-pipeline', source: 'events-collector', target: 'metrics-pipeline' },
      { id: 'metrics-pipeline-warehouse', source: 'metrics-pipeline', target: 'warehouse' },
    ],
  },
  'app-3': {
    nodes: [
      {
        id: 'message-api',
        position: { x: 90, y: 180 },
        data: {
          id: 'message-api',
          label: 'Message API',
          status: 'online',
          sliderValue: 88,
        },
      },
      {
        id: 'queue-broker',
        position: { x: 300, y: 70 },
        data: {
          id: 'queue-broker',
          label: 'Queue Broker',
          status: 'online',
          sliderValue: 72,
        },
      },
      {
        id: 'delivery-service',
        position: { x: 520, y: 160 },
        data: {
          id: 'delivery-service',
          label: 'Delivery Service',
          status: 'offline',
          sliderValue: 15,
        },
      },
    ],
    edges: [
      { id: 'message-api-queue-broker', source: 'message-api', target: 'queue-broker' },
      { id: 'queue-broker-delivery-service', source: 'queue-broker', target: 'delivery-service' },
    ],
  },
}

function delay() {
  const latency =
    Math.floor(Math.random() * (MAX_LATENCY_MS - MIN_LATENCY_MS + 1)) +
    MIN_LATENCY_MS

  return new Promise((resolve) => {
    setTimeout(resolve, latency)
  })
}

export async function fetchGraph(appId: string) {
  await delay()

  if (SIMULATE_API_ERROR) {
    throw new Error(`Failed to load graph for ${appId}`)
  }

  const graph = graphs[appId]

  if (!graph) {
    throw new Error(`Graph not found for app ${appId}`)
  }

  return graph
}
