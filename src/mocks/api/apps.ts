import type { AppSummary } from '@/types/apps'

export const SIMULATE_API_ERROR = false
const MIN_LATENCY_MS = 500
const MAX_LATENCY_MS = 900

const apps: AppSummary[] = [
  { id: 'app-1', name: 'Payments' },
  { id: 'app-2', name: 'Analytics' },
  { id: 'app-3', name: 'Messaging' },
]

function delay() {
  const latency =
    Math.floor(Math.random() * (MAX_LATENCY_MS - MIN_LATENCY_MS + 1)) +
    MIN_LATENCY_MS

  return new Promise((resolve) => {
    setTimeout(resolve, latency)
  })
}

export async function fetchApps() {
  await delay()

  if (SIMULATE_API_ERROR) {
    throw new Error('Failed to load apps')
  }

  return apps
}
